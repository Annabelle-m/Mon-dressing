"""Usage des pièces : combien de fois chacune apparaît dans les tenues favorites ou refusées.

Une pièce peu portée est mise en avant à la génération ; une pièce souvent refusée sans jamais être aimée
devient « oubliée » : on peut alors la vendre ou la donner.
"""
from collections import Counter
from collections.abc import Iterable, Sequence
from enum import Enum

from pydantic import BaseModel

from app.features.outfits.schemas import GarmentIn

# Au plus ce nombre de favoris : la pièce est considérée comme peu portée.
UNDERUSED_MAX_FAVORITES = 1
# À partir de ce nombre de refus (et plus de refus que de favoris) : la pièce est oubliée.
FORGOTTEN_MIN_DISLIKES = 3
# Il faut quelques tenues favorites avant de comparer les pièces entre elles (sinon tout est « peu porté »).
MIN_FAVORITE_OUTFITS_FOR_BOOST = 3
BOOST_POINTS_PER_PIECE = 6.0
BOOST_MAX_POINTS = 12.0


class UsageStatus(str, Enum):
    REGULAR = "regular"
    UNDERUSED = "underused"
    FORGOTTEN = "forgotten"


class GarmentUsage(BaseModel):
    garment_id: str
    favorite_count: int
    dislike_count: int
    status: UsageStatus


def _status(favorites: int, dislikes: int) -> UsageStatus:
    if dislikes >= FORGOTTEN_MIN_DISLIKES and dislikes > favorites:
        return UsageStatus.FORGOTTEN
    if favorites <= UNDERUSED_MAX_FAVORITES:
        return UsageStatus.UNDERUSED
    return UsageStatus.REGULAR


def _counts(outfits: Iterable[Iterable[str]]) -> Counter[str]:
    return Counter(garment_id for outfit in outfits for garment_id in set(outfit))


def compute_usage(garments: Sequence[GarmentIn], liked: Iterable[Iterable[str]], disliked: Iterable[Iterable[str]]) -> list[GarmentUsage]:
    """Une ligne par pièce active (une pièce désactivée est volontairement hors de l'analyse)."""
    favorites, dislikes = _counts(liked), _counts(disliked)
    return [
        GarmentUsage(
            garment_id=g.id,
            favorite_count=favorites[g.id],
            dislike_count=dislikes[g.id],
            status=_status(favorites[g.id], dislikes[g.id]),
        )
        for g in garments
        if g.is_active
    ]


class UsageBoost:
    """Bonus de génération pour les pièces peu portées (jamais pour les pièces oubliées)."""

    def __init__(self, usage: Sequence[GarmentUsage], favorite_outfit_count: int):
        enough_data = favorite_outfit_count >= MIN_FAVORITE_OUTFITS_FOR_BOOST
        self.underused = frozenset(u.garment_id for u in usage if u.status == UsageStatus.UNDERUSED) if enough_data else frozenset()
        self.forgotten = frozenset(u.garment_id for u in usage if u.status == UsageStatus.FORGOTTEN)

    def points(self, garments: Iterable[GarmentIn]) -> float:
        count = sum(1 for g in garments if g.id in self.underused)
        return min(BOOST_MAX_POINTS, count * BOOST_POINTS_PER_PIECE)

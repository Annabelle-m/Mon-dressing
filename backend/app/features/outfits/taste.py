"""Apprentissage des goûts : tenues aimées (favoris) et tenues refusées.

Chaque tenue aimée ou refusée vote pour ses pièces, ses paires de pièces et ses couleurs.
Les votes sont lissés pour qu'un seul refus ne bannisse pas une pièce.
"""
from collections import Counter
from collections.abc import Iterable, Mapping, Sequence
from itertools import combinations

from app.features.outfits.schemas import GarmentIn

SMOOTHING = 2.0
WEIGHT_ITEM = 0.4
WEIGHT_PAIR = 0.4
WEIGHT_COLOR = 0.2
TASTE_POINTS = 20.0
SIMILARITY_THRESHOLD = 0.7
SIMILARITY_PENALTY = 40.0

Pair = tuple[str, str]


def _affinity(likes: int, dislikes: int) -> float:
    """Entre -1 (toujours refusé) et 1 (toujours aimé), tiré vers 0 quand il y a peu de votes."""
    return (likes - dislikes) / (likes + dislikes + SMOOTHING)


def _mean(values: Sequence[float]) -> float:
    return sum(values) / len(values) if values else 0.0


def _pairs(ids: Iterable[str]) -> list[Pair]:
    return list(combinations(sorted(set(ids)), 2))


def _jaccard(a: frozenset[str], b: frozenset[str]) -> float:
    return len(a & b) / len(a | b) if a | b else 0.0


class TasteProfile:
    def __init__(self, garments: Iterable[GarmentIn], liked: Iterable[Iterable[str]], disliked: Iterable[Iterable[str]]):
        colors = {g.id: set(g.colors) for g in garments}
        self._liked = [frozenset(o) for o in liked if o]
        self._disliked = [frozenset(o) for o in disliked if o]
        self._disliked_set = frozenset(self._disliked)
        self._item = self._votes(lambda ids: ids)
        self._pair = self._votes(_pairs)
        self._color = self._votes(lambda ids: {c for i in ids for c in colors.get(i, ())})

    def _votes(self, features) -> tuple[Counter, Counter]:
        likes: Counter = Counter(f for outfit in self._liked for f in features(outfit))
        dislikes: Counter = Counter(f for outfit in self._disliked for f in features(outfit))
        return likes, dislikes

    @property
    def is_empty(self) -> bool:
        return not (self._liked or self._disliked)

    def is_blocked(self, ids: frozenset[str]) -> bool:
        """Une tenue déjà refusée n'est jamais reproposée telle quelle."""
        return ids in self._disliked_set

    def _score(self, votes: tuple[Counter, Counter], features) -> float:
        likes, dislikes = votes
        return _mean([_affinity(likes[f], dislikes[f]) for f in features])

    def adjustment(self, garments: Sequence[GarmentIn]) -> float:
        """Points ajoutés (ou retirés) à la note d'une tenue selon les goûts appris."""
        if self.is_empty:
            return 0.0
        ids = frozenset(g.id for g in garments)
        colors = {c for g in garments for c in g.colors}
        taste = (
            WEIGHT_ITEM * self._score(self._item, ids)
            + WEIGHT_PAIR * self._score(self._pair, _pairs(ids))
            + WEIGHT_COLOR * self._score(self._color, colors)
        )
        return TASTE_POINTS * taste - self._similarity_penalty(ids)

    def _similarity_penalty(self, ids: frozenset[str]) -> float:
        """Pénalise une tenue presque identique à une tenue refusée."""
        return SIMILARITY_PENALTY if any(_jaccard(ids, d) >= SIMILARITY_THRESHOLD for d in self._disliked) else 0.0

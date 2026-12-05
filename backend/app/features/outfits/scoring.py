"""Scoring stylistique d'une tenue (fonctions pures, testables)."""
from collections.abc import Sequence

from app.core.constants import FORMALITY_MAX, FORMALITY_MIN, NEUTRAL_COLORS, OUTER_CATEGORIES, Category, Occasion, Season
from app.features.outfits.schemas import GarmentIn

WEIGHT_COLOR = 0.35
WEIGHT_FORMALITY = 0.30
WEIGHT_SEASON = 0.15
WEIGHT_OCCASION = 0.15
WEIGHT_EXTRAS = 0.05
SCORE_SCALE = 100

# Score couleur selon le nombre de couleurs vives distinctes (0, 1, 2, 3 et plus)
COLOR_SCORE_BY_ACCENT_COUNT = (1.0, 0.8, 0.4, 0.0)
# Une tenue est plus finie avec une couche extérieure et un accessoire.
EXTRA_CATEGORY_GROUPS = (frozenset(OUTER_CATEGORIES), frozenset({Category.ACCESSORIES}))


def color_score(garments: Sequence[GarmentIn]) -> float:
    accents = {c for g in garments for c in g.colors if c not in NEUTRAL_COLORS}
    index = min(len(accents), len(COLOR_SCORE_BY_ACCENT_COUNT) - 1)
    return COLOR_SCORE_BY_ACCENT_COUNT[index]


def formality_score(garments: Sequence[GarmentIn]) -> float:
    levels = [g.formality for g in garments]
    spread = max(levels) - min(levels)
    return 1 - spread / (FORMALITY_MAX - FORMALITY_MIN)


def _values(garment: GarmentIn, attribute: str):
    return garment.effective_seasons if attribute == "seasons" else (getattr(garment, attribute) or [])


def _match_ratio(garments: Sequence[GarmentIn], attribute: str, target: Season | Occasion | None) -> float:
    if target is None:
        return 1.0
    matches = sum(1 for g in garments if not (values := _values(g, attribute)) or target in values)
    return matches / len(garments)


def extras_score(garments: Sequence[GarmentIn]) -> float:
    present = {g.category for g in garments}
    return sum(1 for group in EXTRA_CATEGORY_GROUPS if present & group) / len(EXTRA_CATEGORY_GROUPS)


def score_outfit(
    garments: Sequence[GarmentIn], season: Season | None = None, occasion: Occasion | None = None
) -> float:
    """Retourne une note de 0 à 100."""
    total = (
        WEIGHT_COLOR * color_score(garments)
        + WEIGHT_FORMALITY * formality_score(garments)
        + WEIGHT_SEASON * _match_ratio(garments, "seasons", season)
        + WEIGHT_OCCASION * _match_ratio(garments, "occasions", occasion)
        + WEIGHT_EXTRAS * extras_score(garments)
    )
    return round(total * SCORE_SCALE, 1)

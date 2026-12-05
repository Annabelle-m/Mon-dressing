"""Note de « flatterie » d'une tenue pour une morphologie (fonctions pures, testables)."""
from collections.abc import Iterable, Sequence

from app.core.constants import BOTTOM_CATEGORIES, UPPER_CATEGORIES, Category
from app.features.outfits.schemas import GarmentIn
from app.features.morphology.schemas import BodyPart, BodyShape, Height, Morphology
from app.features.morphology.traits import Trait, traits_of
from app.features.morphology.weights import (
    BUILD_WEIGHTS, DOWNPLAY_WEIGHTS, HEIGHT_WEIGHTS, HIGHLIGHT_WEIGHTS, SHAPE_WEIGHTS, Weights,
)

POINTS_PER_WEIGHT = 2.0
MAX_ADJUSTMENT = 18.0
TONAL_BONUS = 3.0
DARK_BOTTOM_BONUS = 3.0
DARK_COLORS = frozenset({"noir", "marine", "marron", "bordeaux", "kaki", "gris", "denim"})
# Parties que l'on adoucit en habillant le bas de foncé / le haut de foncé.
HIPS_PARTS = frozenset({BodyPart.HIPS, BodyPart.THIGHS})


def _weight_tables(morphology: Morphology) -> list[Weights]:
    tables: list[Weights] = []
    if morphology.height:
        tables.append(HEIGHT_WEIGHTS[morphology.height])
    if morphology.build:
        tables.append(BUILD_WEIGHTS[morphology.build])
    if morphology.body_shape:
        tables.append(SHAPE_WEIGHTS[morphology.body_shape])
    tables += [HIGHLIGHT_WEIGHTS[part] for part in morphology.highlight]
    tables += [DOWNPLAY_WEIGHTS[part] for part in morphology.downplay]
    return tables


def _trait_score(garments: Iterable[GarmentIn], tables: list[Weights]) -> float:
    total = 0.0
    for garment in garments:
        for trait in traits_of(garment.subcategory):
            total += sum(table.get(trait, 0.0) for table in tables)
    return total


def _colors_of(garments: Iterable[GarmentIn], categories: tuple[Category, ...]) -> list[set[str]]:
    return [set(g.colors) for g in garments if g.category in categories and g.colors]


def _color_rules(garments: Sequence[GarmentIn], morphology: Morphology) -> float:
    """Règles de couleur : tonal qui allonge (petite), bas foncé qui affine (hanches, cuisses, poire)."""
    bonus = 0.0
    uppers, bottoms = _colors_of(garments, UPPER_CATEGORIES), _colors_of(garments, BOTTOM_CATEGORIES)
    if morphology.height == Height.PETITE and uppers and bottoms and uppers[0] & bottoms[0]:
        bonus += TONAL_BONUS
    softens_lower_body = morphology.body_shape == BodyShape.A or HIPS_PARTS & set(morphology.downplay)
    if softens_lower_body and bottoms and all(colors <= DARK_COLORS for colors in bottoms):
        bonus += DARK_BOTTOM_BONUS
    return bonus


def morphology_adjustment(garments: Sequence[GarmentIn], morphology: Morphology | None) -> float:
    """Points à ajouter (ou retirer) à la note d'une tenue : positif si elle flatte, négatif sinon."""
    if morphology is None or morphology.is_empty:
        return 0.0
    raw = _trait_score(garments, _weight_tables(morphology)) * POINTS_PER_WEIGHT + _color_rules(garments, morphology)
    return max(-MAX_ADJUSTMENT, min(MAX_ADJUSTMENT, raw))

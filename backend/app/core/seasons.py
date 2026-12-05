"""Règles de saison : saison courante et saisons par défaut d'une pièce."""
from datetime import date

from app.core.constants import Category, Season, Subcategory

ALL_SEASONS = frozenset(Season)
# Ancienne valeur encore présente dans d'anciennes données : elle devient printemps + automne.
LEGACY_SEASON_EXPANSION: dict[str, tuple[Season, ...]] = {"mid_season": (Season.SPRING, Season.AUTUMN)}


def expand_legacy_seasons(values: object) -> object:
    if not isinstance(values, list):
        return values
    expanded: list[object] = []
    for value in values:
        for item in LEGACY_SEASON_EXPANSION.get(value, (value,)) if isinstance(value, str) else (value,):
            if item not in expanded:
                expanded.append(item)
    return expanded
SPRING_MONTHS = frozenset({3, 4, 5})
SUMMER_MONTHS = frozenset({6, 7, 8})
AUTUMN_MONTHS = frozenset({9, 10, 11})

# Saisons où une pièce est portable quand l'utilisatrice ne les a pas renseignées.
DEFAULT_SEASONS_BY_SUBCATEGORY: dict[Subcategory, frozenset[Season]] = {
    Subcategory.TANK: frozenset({Season.SUMMER}),
    Subcategory.TSHIRT_SHORT: frozenset({Season.SUMMER, Season.SPRING, Season.AUTUMN}),
    Subcategory.TSHIRT_LONG: frozenset({Season.SPRING, Season.AUTUMN, Season.WINTER}),
    Subcategory.BLOUSE: frozenset({Season.SUMMER, Season.SPRING, Season.AUTUMN}),
    Subcategory.TOP: frozenset({Season.SUMMER, Season.SPRING, Season.AUTUMN}),
    Subcategory.POLO: frozenset({Season.SUMMER, Season.SPRING, Season.AUTUMN}),
    Subcategory.CROP_TOP: frozenset({Season.SUMMER}),
    Subcategory.SWEATER_LIGHT: frozenset({Season.SPRING, Season.AUTUMN}),
    Subcategory.SWEATER_WARM: frozenset({Season.WINTER}),
    Subcategory.TURTLENECK: frozenset({Season.SPRING, Season.AUTUMN, Season.WINTER}),
    Subcategory.CARDIGAN: frozenset({Season.SPRING, Season.AUTUMN, Season.WINTER}),
    Subcategory.DENIM_JACKET: frozenset({Season.SUMMER, Season.SPRING, Season.AUTUMN}),
    Subcategory.BLAZER: frozenset({Season.SPRING, Season.AUTUMN}),
    Subcategory.BOMBER: frozenset({Season.SPRING, Season.AUTUMN}),
    Subcategory.LEATHER_JACKET: frozenset({Season.SPRING, Season.AUTUMN}),
    Subcategory.TRENCH: frozenset({Season.SPRING, Season.AUTUMN}),
    Subcategory.PUFFER: frozenset({Season.WINTER}),
    Subcategory.PARKA: frozenset({Season.WINTER}),
    Subcategory.KNIT_DRESS: frozenset({Season.SPRING, Season.AUTUMN, Season.WINTER}),
    Subcategory.LEGGINGS: frozenset({Season.SPRING, Season.AUTUMN, Season.WINTER}),
    Subcategory.SCARF: frozenset({Season.WINTER}),
    Subcategory.GLOVES: frozenset({Season.WINTER}),
    Subcategory.BEANIE: frozenset({Season.WINTER}),
    Subcategory.HAT: frozenset({Season.SUMMER, Season.SPRING, Season.AUTUMN}),
    Subcategory.SANDALS: frozenset({Season.SUMMER}),
    Subcategory.BALLERINAS: frozenset({Season.SUMMER, Season.SPRING, Season.AUTUMN}),
    Subcategory.BOOTS: frozenset({Season.WINTER}),
    Subcategory.ANKLE_BOOTS: frozenset({Season.SPRING, Season.AUTUMN, Season.WINTER}),
    Subcategory.ESPADRILLES: frozenset({Season.SUMMER}),
    Subcategory.MULES: frozenset({Season.SUMMER, Season.SPRING, Season.AUTUMN}),
}
DEFAULT_SEASONS_BY_CATEGORY: dict[Category, frozenset[Season]] = {
    Category.SWEATER: frozenset({Season.SPRING, Season.AUTUMN, Season.WINTER}),
    Category.SWEATSHIRT: frozenset({Season.SPRING, Season.AUTUMN, Season.WINTER}),
    Category.JACKET: frozenset({Season.SPRING, Season.AUTUMN, Season.WINTER}),
    Category.COAT: frozenset({Season.WINTER}),
    Category.SHORTS: frozenset({Season.SUMMER}),
}


def current_season(today: date | None = None) -> Season:
    month = (today or date.today()).month
    if month in SPRING_MONTHS:
        return Season.SPRING
    if month in SUMMER_MONTHS:
        return Season.SUMMER
    return Season.AUTUMN if month in AUTUMN_MONTHS else Season.WINTER


def default_seasons(category: Category, subcategory: Subcategory | None) -> frozenset[Season]:
    if subcategory in DEFAULT_SEASONS_BY_SUBCATEGORY:
        return DEFAULT_SEASONS_BY_SUBCATEGORY[subcategory]
    return DEFAULT_SEASONS_BY_CATEGORY.get(category, ALL_SEASONS)

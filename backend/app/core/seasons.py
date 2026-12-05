"""Règles de saison : saison courante et saisons par défaut d'une pièce."""
from datetime import date

from app.core.constants import Category, Season, Subcategory

ALL_SEASONS = frozenset(Season)
SUMMER_MONTHS = frozenset({6, 7, 8, 9})
WINTER_MONTHS = frozenset({12, 1, 2, 3})

# Saisons où une pièce est portable quand l'utilisatrice ne les a pas renseignées.
DEFAULT_SEASONS_BY_SUBCATEGORY: dict[Subcategory, frozenset[Season]] = {
    Subcategory.TANK: frozenset({Season.SUMMER}),
    Subcategory.TSHIRT_SHORT: frozenset({Season.SUMMER, Season.MID_SEASON}),
    Subcategory.TSHIRT_LONG: frozenset({Season.MID_SEASON, Season.WINTER}),
    Subcategory.BLOUSE: frozenset({Season.SUMMER, Season.MID_SEASON}),
    Subcategory.TOP: frozenset({Season.SUMMER, Season.MID_SEASON}),
    Subcategory.POLO: frozenset({Season.SUMMER, Season.MID_SEASON}),
    Subcategory.CROP_TOP: frozenset({Season.SUMMER}),
    Subcategory.SWEATER_LIGHT: frozenset({Season.MID_SEASON}),
    Subcategory.SWEATER_WARM: frozenset({Season.WINTER}),
    Subcategory.TURTLENECK: frozenset({Season.MID_SEASON, Season.WINTER}),
    Subcategory.CARDIGAN: frozenset({Season.MID_SEASON, Season.WINTER}),
    Subcategory.DENIM_JACKET: frozenset({Season.SUMMER, Season.MID_SEASON}),
    Subcategory.BLAZER: frozenset({Season.MID_SEASON}),
    Subcategory.BOMBER: frozenset({Season.MID_SEASON}),
    Subcategory.LEATHER_JACKET: frozenset({Season.MID_SEASON}),
    Subcategory.TRENCH: frozenset({Season.MID_SEASON}),
    Subcategory.PUFFER: frozenset({Season.WINTER}),
    Subcategory.PARKA: frozenset({Season.WINTER}),
    Subcategory.KNIT_DRESS: frozenset({Season.MID_SEASON, Season.WINTER}),
    Subcategory.LEGGINGS: frozenset({Season.MID_SEASON, Season.WINTER}),
    Subcategory.SCARF: frozenset({Season.WINTER}),
    Subcategory.GLOVES: frozenset({Season.WINTER}),
    Subcategory.BEANIE: frozenset({Season.WINTER}),
    Subcategory.HAT: frozenset({Season.SUMMER, Season.MID_SEASON}),
    Subcategory.SANDALS: frozenset({Season.SUMMER}),
    Subcategory.BALLERINAS: frozenset({Season.SUMMER, Season.MID_SEASON}),
    Subcategory.BOOTS: frozenset({Season.WINTER}),
    Subcategory.ANKLE_BOOTS: frozenset({Season.MID_SEASON, Season.WINTER}),
    Subcategory.ESPADRILLES: frozenset({Season.SUMMER}),
    Subcategory.MULES: frozenset({Season.SUMMER, Season.MID_SEASON}),
}
DEFAULT_SEASONS_BY_CATEGORY: dict[Category, frozenset[Season]] = {
    Category.SWEATER: frozenset({Season.MID_SEASON, Season.WINTER}),
    Category.SWEATSHIRT: frozenset({Season.MID_SEASON, Season.WINTER}),
    Category.JACKET: frozenset({Season.MID_SEASON, Season.WINTER}),
    Category.COAT: frozenset({Season.WINTER}),
    Category.SHORTS: frozenset({Season.SUMMER}),
}


def current_season(today: date | None = None) -> Season:
    month = (today or date.today()).month
    if month in SUMMER_MONTHS:
        return Season.SUMMER
    return Season.WINTER if month in WINTER_MONTHS else Season.MID_SEASON


def default_seasons(category: Category, subcategory: Subcategory | None) -> frozenset[Season]:
    if subcategory in DEFAULT_SEASONS_BY_SUBCATEGORY:
        return DEFAULT_SEASONS_BY_SUBCATEGORY[subcategory]
    return DEFAULT_SEASONS_BY_CATEGORY.get(category, ALL_SEASONS)

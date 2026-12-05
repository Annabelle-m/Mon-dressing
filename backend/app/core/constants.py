"""Constantes partagées du backend (valeurs métier, limites, URLs)."""
from enum import Enum


class Category(str, Enum):
    TOPS = "tops"
    SWEATER = "sweater"
    SWEATSHIRT = "sweatshirt"
    JACKET = "jacket"
    PANTS = "pants"
    JEANS = "jeans"
    SHORTS = "shorts"
    SKIRT = "skirt"
    DRESS = "dress"
    COAT = "coat"
    ACCESSORIES = "accessories"
    SHOES = "shoes"


class Subcategory(str, Enum):
    TSHIRT_SHORT = "tshirt_short"
    TSHIRT_LONG = "tshirt_long"
    TANK = "tank"
    BELT = "belt"
    BEANIE = "beanie"
    CAP = "cap"
    GLASSES = "glasses"
    BAG = "bag"
    EARRINGS = "earrings"
    RING = "ring"
    NECKLACE = "necklace"
    BOOTS = "boots"
    ANKLE_BOOTS = "ankle_boots"
    SNEAKERS = "sneakers"
    BALLERINAS = "ballerinas"
    SANDALS = "sandals"
    HEELS = "heels"


SUBCATEGORIES_BY_CATEGORY: dict[Category, tuple[Subcategory, ...]] = {
    Category.TOPS: (Subcategory.TSHIRT_SHORT, Subcategory.TSHIRT_LONG, Subcategory.TANK),
    Category.ACCESSORIES: (
        Subcategory.BELT, Subcategory.BEANIE, Subcategory.CAP, Subcategory.GLASSES,
        Subcategory.BAG, Subcategory.EARRINGS, Subcategory.RING, Subcategory.NECKLACE,
    ),
    Category.SHOES: (
        Subcategory.BOOTS, Subcategory.ANKLE_BOOTS, Subcategory.SNEAKERS,
        Subcategory.BALLERINAS, Subcategory.SANDALS, Subcategory.HEELS,
    ),
}

UPPER_CATEGORIES = (Category.TOPS, Category.SWEATER, Category.SWEATSHIRT)
BOTTOM_CATEGORIES = (Category.PANTS, Category.JEANS, Category.SHORTS, Category.SKIRT)
OUTER_CATEGORIES = (Category.JACKET, Category.COAT)


class Season(str, Enum):
    SUMMER = "summer"
    MID_SEASON = "mid_season"
    WINTER = "winter"


class Occasion(str, Enum):
    WORK = "work"
    CITY = "city"
    EVENING = "evening"
    CASUAL = "casual"
    EVENT = "event"
    BEACH = "beach"


FORMALITY_MIN = 1
FORMALITY_MAX = 5
FORMALITY_DEFAULT = 3

COLOR_PALETTE = (
    "noir", "blanc", "creme", "beige", "gris", "marron", "camel", "marine",
    "denim", "kaki", "bleu", "vert", "rouge", "bordeaux", "rose", "jaune",
    "orange", "violet", "multicolore",
)
NEUTRAL_COLORS = frozenset(
    {"noir", "blanc", "creme", "beige", "gris", "marron", "camel", "marine", "denim", "kaki"}
)

ALLOWED_IMAGE_TYPES = frozenset({"image/jpeg", "image/png", "image/webp"})
MAX_IMAGE_BYTES = 5 * 1024 * 1024

GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models"
GEMINI_TIMEOUT_SECONDS = 45.0
GEMINI_TEMPERATURE = 0.4
AUTH_TIMEOUT_SECONDS = 10.0

MAX_GARMENTS_PER_REQUEST = 300
MAX_HISTORY_MESSAGES = 10
MAX_CHAT_MESSAGE_LENGTH = 500

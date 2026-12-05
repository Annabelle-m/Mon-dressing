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
    BLOUSE = "blouse"
    TOP = "top"
    SHIRT = "shirt"
    POLO = "polo"
    BODYSUIT = "bodysuit"
    CROP_TOP = "crop_top"
    SWEATER_LIGHT = "sweater_light"
    SWEATER_WARM = "sweater_warm"
    TURTLENECK = "turtleneck"
    CARDIGAN = "cardigan"
    SWEAT_HOODED = "sweat_hooded"
    SWEAT_NO_HOOD = "sweat_no_hood"
    SWEAT_SPORT = "sweat_sport"
    SWEAT_ZIP = "sweat_zip"
    BLAZER = "blazer"
    LEATHER_JACKET = "leather_jacket"
    DENIM_JACKET = "denim_jacket"
    BOMBER = "bomber"
    TAILORED_PANTS = "tailored_pants"
    WIDE_PANTS = "wide_pants"
    STRAIGHT_PANTS = "straight_pants"
    CARGO = "cargo"
    JOGGER = "jogger"
    LEGGINGS = "leggings"
    SKINNY_JEANS = "skinny_jeans"
    STRAIGHT_JEANS = "straight_jeans"
    WIDE_JEANS = "wide_jeans"
    MOM_JEANS = "mom_jeans"
    FLARE_JEANS = "flare_jeans"
    DENIM_SHORTS = "denim_shorts"
    CHIC_SHORTS = "chic_shorts"
    SPORT_SHORTS = "sport_shorts"
    BERMUDA = "bermuda"
    MINI_SKIRT = "mini_skirt"
    MIDI_SKIRT = "midi_skirt"
    LONG_SKIRT = "long_skirt"
    PLEATED_SKIRT = "pleated_skirt"
    MINI_DRESS = "mini_dress"
    MIDI_DRESS = "midi_dress"
    MAXI_DRESS = "maxi_dress"
    EVENING_DRESS = "evening_dress"
    SHIRT_DRESS = "shirt_dress"
    KNIT_DRESS = "knit_dress"
    LONG_COAT = "long_coat"
    TRENCH = "trench"
    PUFFER = "puffer"
    PARKA = "parka"
    BELT = "belt"
    BEANIE = "beanie"
    CAP = "cap"
    GLASSES = "glasses"
    BAG = "bag"
    EARRINGS = "earrings"
    RING = "ring"
    NECKLACE = "necklace"
    SCARF = "scarf"
    GLOVES = "gloves"
    HAT = "hat"
    WATCH = "watch"
    BRACELET = "bracelet"
    HAIR_ACCESSORY = "hair_accessory"
    BOOTS = "boots"
    ANKLE_BOOTS = "ankle_boots"
    SNEAKERS = "sneakers"
    BALLERINAS = "ballerinas"
    SANDALS = "sandals"
    HEELS = "heels"
    LOAFERS = "loafers"
    MULES = "mules"
    DERBIES = "derbies"
    ESPADRILLES = "espadrilles"


SUBCATEGORIES_BY_CATEGORY: dict[Category, tuple[Subcategory, ...]] = {
    Category.TOPS: (
        Subcategory.TSHIRT_SHORT, Subcategory.TSHIRT_LONG, Subcategory.TANK, Subcategory.BLOUSE, Subcategory.TOP, Subcategory.SHIRT, Subcategory.POLO, Subcategory.BODYSUIT, Subcategory.CROP_TOP,
    ),
    Category.SWEATER: (
        Subcategory.SWEATER_LIGHT, Subcategory.SWEATER_WARM, Subcategory.TURTLENECK, Subcategory.CARDIGAN,
    ),
    Category.SWEATSHIRT: (
        Subcategory.SWEAT_HOODED, Subcategory.SWEAT_NO_HOOD, Subcategory.SWEAT_SPORT, Subcategory.SWEAT_ZIP,
    ),
    Category.JACKET: (
        Subcategory.BLAZER, Subcategory.LEATHER_JACKET, Subcategory.DENIM_JACKET, Subcategory.BOMBER,
    ),
    Category.PANTS: (
        Subcategory.TAILORED_PANTS, Subcategory.WIDE_PANTS, Subcategory.STRAIGHT_PANTS, Subcategory.CARGO, Subcategory.JOGGER, Subcategory.LEGGINGS,
    ),
    Category.JEANS: (
        Subcategory.SKINNY_JEANS, Subcategory.STRAIGHT_JEANS, Subcategory.WIDE_JEANS, Subcategory.MOM_JEANS, Subcategory.FLARE_JEANS,
    ),
    Category.SHORTS: (
        Subcategory.DENIM_SHORTS, Subcategory.CHIC_SHORTS, Subcategory.SPORT_SHORTS, Subcategory.BERMUDA,
    ),
    Category.SKIRT: (
        Subcategory.MINI_SKIRT, Subcategory.MIDI_SKIRT, Subcategory.LONG_SKIRT, Subcategory.PLEATED_SKIRT,
    ),
    Category.DRESS: (
        Subcategory.MINI_DRESS, Subcategory.MIDI_DRESS, Subcategory.MAXI_DRESS, Subcategory.EVENING_DRESS, Subcategory.SHIRT_DRESS, Subcategory.KNIT_DRESS,
    ),
    Category.COAT: (
        Subcategory.LONG_COAT, Subcategory.TRENCH, Subcategory.PUFFER, Subcategory.PARKA,
    ),
    Category.ACCESSORIES: (
        Subcategory.BELT, Subcategory.BEANIE, Subcategory.CAP, Subcategory.GLASSES, Subcategory.BAG, Subcategory.EARRINGS, Subcategory.RING, Subcategory.NECKLACE, Subcategory.SCARF, Subcategory.GLOVES, Subcategory.HAT, Subcategory.WATCH, Subcategory.BRACELET, Subcategory.HAIR_ACCESSORY,
    ),
    Category.SHOES: (
        Subcategory.BOOTS, Subcategory.ANKLE_BOOTS, Subcategory.SNEAKERS, Subcategory.BALLERINAS, Subcategory.SANDALS, Subcategory.HEELS, Subcategory.LOAFERS, Subcategory.MULES, Subcategory.DERBIES, Subcategory.ESPADRILLES,
    ),
}

UPPER_CATEGORIES = (Category.TOPS, Category.SWEATER, Category.SWEATSHIRT)
BOTTOM_CATEGORIES = (Category.PANTS, Category.JEANS, Category.SHORTS, Category.SKIRT)
OUTER_CATEGORIES = (Category.JACKET, Category.COAT)


class Season(str, Enum):
    SPRING = "spring"
    SUMMER = "summer"
    AUTUMN = "autumn"
    WINTER = "winter"


class Occasion(str, Enum):
    WORK = "work"
    CITY = "city"
    EVENING = "evening"
    CASUAL = "casual"
    EVENT = "event"
    BEACH = "beach"


class Language(str, Enum):
    FR = "fr"
    EN = "en"
    ES = "es"
    DE = "de"
    JA = "ja"


# Nom de la langue, utilisé dans les consignes données à l'IA.
LANGUAGE_NAMES: dict[Language, str] = {
    Language.FR: "français", Language.EN: "anglais", Language.ES: "espagnol", Language.DE: "allemand", Language.JA: "japonais",
}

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

BRAND_MAX_LENGTH = 60
ALLOWED_IMAGE_TYPES = frozenset({"image/jpeg", "image/png", "image/webp"})
MAX_IMAGE_BYTES = 5 * 1024 * 1024

GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models"
# Modèle stable disponible avec le palier gratuit (gemini-2.5-flash est réservé aux anciens utilisateurs).
DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite"
GEMINI_TIMEOUT_SECONDS = 45.0
HTTP_TOO_MANY_REQUESTS = 429
GEMINI_TEMPERATURE = 0.4
AUTH_TIMEOUT_SECONDS = 10.0

MAX_GARMENTS_PER_REQUEST = 300
MAX_TASTE_OUTFITS = 200
MAX_HISTORY_MESSAGES = 10
MAX_CHAT_MESSAGE_LENGTH = 500

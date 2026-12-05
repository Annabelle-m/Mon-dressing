"""Constantes partagées du backend (valeurs métier, limites, URLs)."""
from enum import Enum


class Category(str, Enum):
    TOP = "top"
    BOTTOM = "bottom"
    DRESS = "dress"
    OUTERWEAR = "outerwear"
    SHOES = "shoes"
    BAG = "bag"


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

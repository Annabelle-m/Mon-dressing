"""Actions que la styliste peut déclencher depuis le chat (lecture tolérante de la réponse de l'IA)."""
from dataclasses import dataclass, field
from enum import Enum
from typing import Any

from app.core.constants import SUBCATEGORIES_BY_CATEGORY, Category, Occasion, Season, Subcategory

MAX_DRAFT_NAME_LENGTH = 80
MAX_DRAFT_COLORS = 3


class ChatActionKind(str, Enum):
    NONE = "none"
    OUTFITS = "outfits"
    ADD_GARMENT = "add_garment"


@dataclass(frozen=True)
class GarmentDraftData:
    name: str
    category: Category
    subcategory: Subcategory | None = None
    colors: list[str] = field(default_factory=list)


@dataclass(frozen=True)
class ChatAction:
    kind: ChatActionKind = ChatActionKind.NONE
    occasion: Occasion | None = None
    season: Season | None = None
    focus_id: str | None = None
    draft: GarmentDraftData | None = None


def _enum_or_none[E: Enum](enum_type: type[E], value: Any) -> E | None:
    try:
        return enum_type(value)
    except ValueError:
        return None


def _parse_draft(raw: Any) -> GarmentDraftData | None:
    if not isinstance(raw, dict):
        return None
    category = _enum_or_none(Category, raw.get("category"))
    name = str(raw.get("name") or "").strip()[:MAX_DRAFT_NAME_LENGTH]
    if category is None or not name:
        return None
    subcategory = _enum_or_none(Subcategory, raw.get("subcategory"))
    if subcategory not in SUBCATEGORIES_BY_CATEGORY.get(category, ()):
        subcategory = None
    colors = raw.get("colors")
    cleaned = [str(c).strip().lower() for c in colors if str(c).strip()] if isinstance(colors, list) else []
    return GarmentDraftData(name, category, subcategory, cleaned[:MAX_DRAFT_COLORS])


def parse_chat_action(raw: dict[str, Any], known_ids: set[str]) -> ChatAction:
    """Valide l'action demandée : une valeur inconnue est ignorée plutôt que de casser le chat."""
    kind = _enum_or_none(ChatActionKind, raw.get("action")) or ChatActionKind.NONE
    focus_id = raw.get("focus_id")
    return ChatAction(
        kind=kind,
        occasion=_enum_or_none(Occasion, raw.get("occasion")),
        season=_enum_or_none(Season, raw.get("season")),
        focus_id=focus_id if isinstance(focus_id, str) and focus_id in known_ids else None,
        draft=_parse_draft(raw.get("garment")) if kind == ChatActionKind.ADD_GARMENT else None,
    )

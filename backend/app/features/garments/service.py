from enum import Enum
from typing import Any, TypeVar

from fastapi import HTTPException, status

from app.core.constants import COLOR_PALETTE, FORMALITY_DEFAULT, FORMALITY_MAX, FORMALITY_MIN, SUBCATEGORIES_BY_CATEGORY, Category, Occasion, Season, Subcategory
from app.core.gemini import GeminiClient
from app.core.messages import Msg
from app.features.garments.brand import clean_brand
from app.features.garments.prompts import ANALYZE_GARMENT_PROMPT
from app.features.garments.schemas import GarmentAnalysis

E = TypeVar("E", bound=Enum)
DEFAULT_NAME = "Vêtement"


def _enum_list(values: Any, enum_cls: type[E]) -> list[E]:
    if not isinstance(values, list):
        return []
    allowed = {member.value for member in enum_cls}
    return [enum_cls(v) for v in values if v in allowed]


def _formality(value: Any) -> int:
    if not isinstance(value, int):
        return FORMALITY_DEFAULT
    return max(FORMALITY_MIN, min(FORMALITY_MAX, value))


def _subcategory(category: Category, value: Any) -> Subcategory | None:
    allowed = SUBCATEGORIES_BY_CATEGORY.get(category, ())
    return Subcategory(value) if value in {s.value for s in allowed} else None


def sanitize_analysis(raw: Any) -> GarmentAnalysis:
    """Filtre la réponse de l'IA pour ne garder que des valeurs connues."""
    if not isinstance(raw, dict) or raw.get("category") not in {c.value for c in Category}:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, Msg.GARMENT_NOT_RECOGNIZED)

    colors = [c for c in raw.get("colors", []) if c in COLOR_PALETTE] if isinstance(raw.get("colors"), list) else []
    category = Category(raw["category"])
    return GarmentAnalysis(
        name=str(raw.get("name") or DEFAULT_NAME),
        brand=clean_brand(raw.get("brand")),
        category=category,
        subcategory=_subcategory(category, raw.get("subcategory")),
        colors=colors,
        formality=_formality(raw.get("formality")),
        seasons=_enum_list(raw.get("seasons"), Season),
        occasions=_enum_list(raw.get("occasions"), Occasion),
    )


async def analyze_garment(gemini: GeminiClient, image: bytes, mime_type: str) -> GarmentAnalysis:
    raw = await gemini.generate_json(ANALYZE_GARMENT_PROMPT, image=image, mime_type=mime_type)
    return sanitize_analysis(raw)

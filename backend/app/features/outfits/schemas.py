from pydantic import BaseModel, Field, field_validator

from app.core.constants import (
    FORMALITY_DEFAULT, FORMALITY_MAX, FORMALITY_MIN, MAX_GARMENTS_PER_REQUEST, MAX_TASTE_OUTFITS, Category, Language, Occasion, Season, Subcategory,
)
from app.core.seasons import default_seasons, expand_legacy_seasons
from app.features.morphology.schemas import Morphology

DEFAULT_OUTFIT_COUNT = 3
MAX_OUTFIT_COUNT = 5


class GarmentIn(BaseModel):
    id: str
    name: str = ""
    is_active: bool = True
    category: Category
    subcategory: Subcategory | None = None
    colors: list[str] = Field(default_factory=list)
    formality: int = Field(default=FORMALITY_DEFAULT, ge=FORMALITY_MIN, le=FORMALITY_MAX)
    seasons: list[Season] = Field(default_factory=list)
    occasions: list[Occasion] = Field(default_factory=list)

    @field_validator("seasons", mode="before")
    @classmethod
    def _accept_legacy_seasons(cls, values: object) -> object:
        return expand_legacy_seasons(values)

    @property
    def effective_seasons(self) -> frozenset[Season]:
        """Saisons renseignées, sinon saisons habituelles de ce type de pièce."""
        return frozenset(self.seasons) or default_seasons(self.category, self.subcategory)


class GenerateRequest(BaseModel):
    garments: list[GarmentIn] = Field(max_length=MAX_GARMENTS_PER_REQUEST)
    occasion: Occasion | None = None
    season: Season | None = None
    count: int = Field(default=DEFAULT_OUTFIT_COUNT, ge=1, le=MAX_OUTFIT_COUNT)
    liked: list[list[str]] = Field(default_factory=list, max_length=MAX_TASTE_OUTFITS)
    disliked: list[list[str]] = Field(default_factory=list, max_length=MAX_TASTE_OUTFITS)
    morphology: Morphology | None = None
    language: Language = Language.FR
    focus_id: str | None = None


class OutfitOut(BaseModel):
    garment_ids: list[str]
    score: float
    title: str
    description: str

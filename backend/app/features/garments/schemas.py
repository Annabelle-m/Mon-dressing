from pydantic import BaseModel, Field

from app.core.constants import FORMALITY_DEFAULT, FORMALITY_MAX, FORMALITY_MIN, Category, Occasion, Season, Subcategory


class GarmentAnalysis(BaseModel):
    name: str
    brand: str = ""
    category: Category
    subcategory: Subcategory | None = None
    colors: list[str] = Field(default_factory=list)
    formality: int = Field(default=FORMALITY_DEFAULT, ge=FORMALITY_MIN, le=FORMALITY_MAX)
    seasons: list[Season] = Field(default_factory=list)
    occasions: list[Occasion] = Field(default_factory=list)

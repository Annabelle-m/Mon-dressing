from pydantic import BaseModel, Field

from app.core.constants import MAX_GARMENTS_PER_REQUEST, MAX_TASTE_OUTFITS
from app.features.outfits.schemas import GarmentIn
from app.features.usage.usage import GarmentUsage


class UsageRequest(BaseModel):
    garments: list[GarmentIn] = Field(max_length=MAX_GARMENTS_PER_REQUEST)
    liked: list[list[str]] = Field(default_factory=list, max_length=MAX_TASTE_OUTFITS)
    disliked: list[list[str]] = Field(default_factory=list, max_length=MAX_TASTE_OUTFITS)


class UsageResponse(BaseModel):
    usage: list[GarmentUsage]

from typing import Literal

from pydantic import BaseModel, Field

from app.core.constants import MAX_CHAT_MESSAGE_LENGTH, MAX_GARMENTS_PER_REQUEST, MAX_HISTORY_MESSAGES, Language
from app.features.morphology.schemas import Morphology
from app.features.outfits.schemas import GarmentIn


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(max_length=MAX_CHAT_MESSAGE_LENGTH * 4)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=MAX_CHAT_MESSAGE_LENGTH)
    garments: list[GarmentIn] = Field(max_length=MAX_GARMENTS_PER_REQUEST)
    history: list[ChatMessage] = Field(default_factory=list, max_length=MAX_HISTORY_MESSAGES)
    morphology: Morphology | None = None
    language: Language = Language.FR


class ChatResponse(BaseModel):
    reply: str
    garment_ids: list[str] = Field(default_factory=list)

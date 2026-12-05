from fastapi import APIRouter, Depends

from app.core.auth import get_current_user_id
from app.core.gemini import GeminiClient, get_gemini
from app.features.stylist.schemas import ChatRequest, ChatResponse
from app.features.stylist.service import chat

router = APIRouter(prefix="/stylist", tags=["stylist"])


@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(
    request: ChatRequest,
    _user_id: str = Depends(get_current_user_id),
    gemini: GeminiClient = Depends(get_gemini),
) -> ChatResponse:
    return await chat(gemini, request)

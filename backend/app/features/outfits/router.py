from fastapi import APIRouter, Depends

from app.core.auth import get_current_user_id
from app.core.gemini import GeminiClient, get_gemini
from app.features.outfits.schemas import GenerateRequest, OutfitOut
from app.features.outfits.service import generate_outfits

router = APIRouter(prefix="/outfits", tags=["outfits"])


@router.post("/generate", response_model=list[OutfitOut])
async def generate(
    request: GenerateRequest,
    _user_id: str = Depends(get_current_user_id),
    gemini: GeminiClient = Depends(get_gemini),
) -> list[OutfitOut]:
    return await generate_outfits(gemini, request)

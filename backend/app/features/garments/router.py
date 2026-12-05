from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status

from app.core.auth import get_current_user_id
from app.core.constants import ALLOWED_IMAGE_TYPES, MAX_IMAGE_BYTES
from app.core.gemini import GeminiClient, get_gemini
from app.core.messages import Msg
from app.features.garments.schemas import GarmentAnalysis
from app.features.garments.service import analyze_garment

router = APIRouter(prefix="/garments", tags=["garments"])


@router.post("/analyze", response_model=GarmentAnalysis)
async def analyze(
    file: UploadFile = File(...),
    _user_id: str = Depends(get_current_user_id),
    gemini: GeminiClient = Depends(get_gemini),
) -> GarmentAnalysis:
    if file.content_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(status.HTTP_415_UNSUPPORTED_MEDIA_TYPE, Msg.UNSUPPORTED_IMAGE)
    data = await file.read()
    if len(data) > MAX_IMAGE_BYTES:
        raise HTTPException(status.HTTP_413_REQUEST_ENTITY_TOO_LARGE, Msg.IMAGE_TOO_LARGE)
    return await analyze_garment(gemini, data, file.content_type)

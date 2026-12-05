from fastapi import APIRouter, Depends

from app.core.auth import get_current_user_id
from app.features.usage.schemas import UsageRequest, UsageResponse
from app.features.usage.usage import compute_usage

router = APIRouter(prefix="/usage", tags=["usage"])


@router.post("", response_model=UsageResponse)
def usage_endpoint(request: UsageRequest, _user_id: str = Depends(get_current_user_id)) -> UsageResponse:
    return UsageResponse(usage=compute_usage(request.garments, request.liked, request.disliked))

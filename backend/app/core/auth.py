"""Vérifie le jeton Supabase en interrogeant l'API Auth (aucun secret JWT à gérer)."""
import httpx
from fastapi import Depends, Header, HTTPException, status

from app.core.config import Settings, get_settings
from app.core.constants import AUTH_TIMEOUT_SECONDS
from app.core.messages import Msg

BEARER_PREFIX = "bearer "
AUTH_USER_PATH = "/auth/v1/user"


async def get_current_user_id(
    authorization: str | None = Header(default=None),
    settings: Settings = Depends(get_settings),
) -> str:
    if not authorization or not authorization.lower().startswith(BEARER_PREFIX):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, Msg.UNAUTHORIZED)

    headers = {"apikey": settings.supabase_anon_key, "Authorization": authorization}
    try:
        async with httpx.AsyncClient(timeout=AUTH_TIMEOUT_SECONDS) as client:
            response = await client.get(f"{settings.supabase_url}{AUTH_USER_PATH}", headers=headers)
    except httpx.HTTPError as exc:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, Msg.UNAUTHORIZED) from exc

    if response.status_code != status.HTTP_200_OK:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, Msg.UNAUTHORIZED)
    return response.json()["id"]

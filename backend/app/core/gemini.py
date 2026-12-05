"""Client minimal pour l'API Gemini (réponses JSON, image optionnelle)."""
import base64
import json
from typing import Any

import httpx
from fastapi import Depends, HTTPException, status

from app.core.config import Settings, get_settings
from app.core.constants import GEMINI_BASE_URL, GEMINI_TEMPERATURE, GEMINI_TIMEOUT_SECONDS, HTTP_TOO_MANY_REQUESTS
from app.core.messages import Msg
from app.core.quota import parse_retry_seconds, quota_detail

API_KEY_HEADER = "x-goog-api-key"
JSON_MIME_TYPE = "application/json"


def _safe_json(response: httpx.Response) -> Any:
    try:
        return response.json()
    except ValueError:
        return None


class GeminiClient:
    def __init__(self, settings: Settings) -> None:
        self._url = f"{GEMINI_BASE_URL}/{settings.gemini_model}:generateContent"
        self._api_key = settings.gemini_api_key

    async def generate_json(
        self, prompt: str, image: bytes | None = None, mime_type: str | None = None
    ) -> Any:
        if not self._api_key:
            raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, Msg.AI_NOT_CONFIGURED)
        parts: list[dict[str, Any]] = [{"text": prompt}]
        if image is not None and mime_type:
            encoded = base64.b64encode(image).decode()
            parts.append({"inline_data": {"mime_type": mime_type, "data": encoded}})

        payload = {
            "contents": [{"parts": parts}],
            "generationConfig": {
                "responseMimeType": JSON_MIME_TYPE,
                "temperature": GEMINI_TEMPERATURE,
            },
        }
        try:
            async with httpx.AsyncClient(timeout=GEMINI_TIMEOUT_SECONDS) as client:
                response = await client.post(
                    self._url, headers={API_KEY_HEADER: self._api_key}, json=payload
                )
                response.raise_for_status()
            text = response.json()["candidates"][0]["content"]["parts"][0]["text"]
            return json.loads(text)
        except httpx.HTTPStatusError as exc:
            if exc.response.status_code == HTTP_TOO_MANY_REQUESTS:
                retry = parse_retry_seconds(_safe_json(exc.response), exc.response.headers.get("retry-after"))
                raise HTTPException(HTTP_TOO_MANY_REQUESTS, quota_detail(retry)) from exc
            raise HTTPException(status.HTTP_502_BAD_GATEWAY, Msg.AI_UNAVAILABLE) from exc
        except httpx.HTTPError as exc:
            raise HTTPException(status.HTTP_502_BAD_GATEWAY, Msg.AI_UNAVAILABLE) from exc
        except (KeyError, IndexError, json.JSONDecodeError) as exc:
            raise HTTPException(status.HTTP_502_BAD_GATEWAY, Msg.AI_BAD_RESPONSE) from exc


def get_gemini(settings: Settings = Depends(get_settings)) -> GeminiClient:
    return GeminiClient(settings)

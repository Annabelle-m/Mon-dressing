"""Lecture d'une réponse « quota dépassé » (HTTP 429) de Gemini : combien de temps faut-il attendre ?"""
import math
import re
from typing import Any

QUOTA_ERROR_CODE = "ai_quota"
RETRY_INFO_TYPE_SUFFIX = "RetryInfo"
_SECONDS = re.compile(r"(\d+(?:\.\d+)?)\s*s\b")


def _seconds_in(text: Any) -> float | None:
    match = _SECONDS.search(text) if isinstance(text, str) else None
    return float(match.group(1)) if match else None


def parse_retry_seconds(body: Any, retry_after_header: str | None = None) -> int | None:
    """Délai d'attente annoncé par Gemini (en secondes), ou None s'il n'est pas indiqué."""
    error = body.get("error") if isinstance(body, dict) else None
    if isinstance(error, dict):
        for detail in error.get("details") or []:
            if isinstance(detail, dict) and str(detail.get("@type", "")).endswith(RETRY_INFO_TYPE_SUFFIX):
                seconds = _seconds_in(detail.get("retryDelay"))
                if seconds is not None:
                    return math.ceil(seconds)
        seconds = _seconds_in(error.get("message"))
        if seconds is not None:
            return math.ceil(seconds)
    if retry_after_header and retry_after_header.strip().isdigit():
        return int(retry_after_header)
    return None


def quota_detail(retry_seconds: int | None) -> dict[str, Any]:
    return {"code": QUOTA_ERROR_CODE, "retry_after_seconds": retry_seconds}

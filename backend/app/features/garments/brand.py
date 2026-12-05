from typing import Any

from app.core.constants import BRAND_MAX_LENGTH


def clean_brand(value: Any) -> str:
    """Marque lue par l'IA : texte nettoyé et borné, vide si absent ou invalide."""
    return value.strip()[:BRAND_MAX_LENGTH] if isinstance(value, str) else ""

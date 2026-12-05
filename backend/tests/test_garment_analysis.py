from app.core.constants import BRAND_MAX_LENGTH
from app.features.garments.brand import clean_brand


def test_brand_is_trimmed():
    assert clean_brand("  Zara ") == "Zara"


def test_brand_is_empty_when_missing_or_invalid():
    assert clean_brand(None) == ""
    assert clean_brand(42) == ""


def test_brand_is_capped():
    assert len(clean_brand("x" * (BRAND_MAX_LENGTH + 20))) == BRAND_MAX_LENGTH

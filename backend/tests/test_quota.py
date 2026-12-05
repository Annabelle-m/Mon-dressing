from app.core.constants import Season
from app.core.quota import QUOTA_ERROR_CODE, parse_retry_seconds, quota_detail
from app.features.outfits.schemas import GarmentIn


def test_retry_delay_from_retry_info():
    body = {"error": {"code": 429, "details": [{"@type": "type.googleapis.com/google.rpc.RetryInfo", "retryDelay": "34.2s"}]}}
    assert parse_retry_seconds(body) == 35


def test_retry_delay_from_message():
    assert parse_retry_seconds({"error": {"message": "Quota exceeded. Please retry in 12.5s."}}) == 13


def test_retry_delay_from_header_or_unknown():
    assert parse_retry_seconds({}, "20") == 20
    assert parse_retry_seconds(None) is None
    assert parse_retry_seconds({"error": {"message": "nope"}}) is None


def test_quota_detail_shape():
    assert quota_detail(30) == {"code": QUOTA_ERROR_CODE, "retry_after_seconds": 30}


def test_legacy_mid_season_is_accepted():
    garment = GarmentIn(id="a", category="tops", seasons=["summer", "mid_season"])
    assert set(garment.seasons) == {Season.SUMMER, Season.SPRING, Season.AUTUMN}

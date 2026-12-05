import random

from app.core.constants import Category, Season
from app.features.outfits.generator import build_candidates, select_top
from app.features.outfits.schemas import GarmentIn
from app.features.usage.usage import (
    BOOST_MAX_POINTS, FORGOTTEN_MIN_DISLIKES, UsageBoost, UsageStatus, compute_usage,
)


def piece(id_: str, category: Category = Category.TOPS, active: bool = True) -> GarmentIn:
    return GarmentIn(id=id_, category=category, colors=["beige"], is_active=active)


def status_of(usage, garment_id: str) -> UsageStatus:
    return next(u.status for u in usage if u.garment_id == garment_id)


def test_counts_favorites_and_dislikes_per_piece():
    garments = [piece("a"), piece("b", Category.PANTS)]
    usage = {u.garment_id: u for u in compute_usage(garments, [["a", "b"], ["a"]], [["b"]])}
    assert (usage["a"].favorite_count, usage["a"].dislike_count) == (2, 0)
    assert (usage["b"].favorite_count, usage["b"].dislike_count) == (1, 1)


def test_rarely_favorited_piece_is_underused_and_popular_one_is_regular():
    garments = [piece("loved"), piece("rare")]
    usage = compute_usage(garments, [["loved"], ["loved"], ["loved"]], [])
    assert status_of(usage, "loved") == UsageStatus.REGULAR
    assert status_of(usage, "rare") == UsageStatus.UNDERUSED


def test_piece_refused_several_times_and_never_loved_is_forgotten():
    garments = [piece("a"), piece("b")]
    disliked = [["a"]] * FORGOTTEN_MIN_DISLIKES + [["b"]]
    usage = compute_usage(garments, [], disliked)
    assert status_of(usage, "a") == UsageStatus.FORGOTTEN
    assert status_of(usage, "b") == UsageStatus.UNDERUSED


def test_a_loved_piece_is_not_forgotten_even_if_sometimes_refused():
    liked = [["a"]] * 5
    disliked = [["a"]] * FORGOTTEN_MIN_DISLIKES
    assert status_of(compute_usage([piece("a")], liked, disliked), "a") == UsageStatus.REGULAR


def test_inactive_pieces_are_left_out():
    assert compute_usage([piece("a", active=False)], [], []) == []


def test_boost_only_with_enough_favorite_outfits_and_never_for_forgotten():
    garments = [piece("a"), piece("b")]
    usage = compute_usage(garments, [], [["b"]] * FORGOTTEN_MIN_DISLIKES)
    assert UsageBoost(usage, favorite_outfit_count=0).points(garments) == 0.0
    boost = UsageBoost(usage, favorite_outfit_count=5)
    assert boost.points([garments[0]]) > 0
    assert boost.points([garments[1]]) == 0.0
    assert boost.points(garments * 10) == BOOST_MAX_POINTS


def test_generation_puts_underused_piece_forward():
    garments = [
        piece("fav_top"), piece("rare_top"),
        GarmentIn(id="pants", category=Category.PANTS, colors=["noir"]),
        GarmentIn(id="shoes", category=Category.SHOES, colors=["noir"]),
    ]
    liked = [["fav_top", "pants", "shoes"]] * 4
    boost = UsageBoost(compute_usage(garments, liked, []), len(liked))
    candidates = build_candidates(garments, Season.MID_SEASON, None, random.Random(3), boost=boost)
    best = max(candidates, key=lambda c: c.score)
    assert "rare_top" in {g.id for g in best.garments}

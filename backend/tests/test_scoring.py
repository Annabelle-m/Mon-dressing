import random
from datetime import date

from app.core.constants import Category, Occasion, Season, Subcategory
from app.core.seasons import current_season
from app.features.outfits.generator import build_candidates, can_build_outfit, group_by_category, select_top
from app.features.outfits.schemas import GarmentIn
from app.features.outfits.scoring import formality_score, score_outfit


def make(id_: str, category: Category, colors=("beige",), formality=3, **kw) -> GarmentIn:
    return GarmentIn(id=id_, category=category, colors=list(colors), formality=formality, **kw)


def test_neutral_coherent_outfit_scores_high():
    outfit = [make("a", Category.TOPS), make("b", Category.PANTS, ("noir",)), make("c", Category.SHOES, ("blanc",))]
    assert score_outfit(outfit) >= 90


def test_clashing_colors_and_formality_score_low():
    outfit = [
        make("a", Category.TOPS, ("rouge",), 5),
        make("b", Category.PANTS, ("vert",), 1),
        make("c", Category.SHOES, ("violet",), 1),
    ]
    assert score_outfit(outfit) < 40


def test_formality_spread():
    assert formality_score([make("a", Category.TOPS, formality=1), make("b", Category.PANTS, formality=5)]) == 0


def test_season_mismatch_lowers_score():
    summer = [make("a", Category.TOPS, seasons=[Season.SUMMER]), make("b", Category.PANTS, seasons=[Season.SUMMER])]
    assert score_outfit(summer, season=Season.SUMMER) > score_outfit(summer, season=Season.WINTER)


def test_occasion_mismatch_lowers_score():
    work = [make("a", Category.TOPS, occasions=[Occasion.WORK]), make("b", Category.PANTS, occasions=[Occasion.WORK])]
    assert score_outfit(work, occasion=Occasion.WORK) > score_outfit(work, occasion=Occasion.EVENING)


def test_cannot_build_without_bottom_or_dress():
    groups = group_by_category([make("a", Category.TOPS), make("s", Category.SHOES)])
    assert not can_build_outfit(groups)


def test_generates_distinct_top_outfits():
    garments = [make(f"t{i}", Category.TOPS) for i in range(4)] + [make(f"b{i}", Category.PANTS) for i in range(3)]
    garments += [make("s", Category.SHOES)]
    candidates = build_candidates(garments, Season.SPRING, None, random.Random(1))
    top = select_top(candidates, 3)
    assert len(top) == 3
    assert len({c.base_id for c in top}) == 3


def test_winter_excludes_summer_pieces():
    garments = [
        make("t", Category.SWEATER), make("p", Category.JEANS),
        make("sh", Category.SHORTS), make("sa", Category.SHOES, subcategory=Subcategory.SANDALS),
        make("bo", Category.SHOES, subcategory=Subcategory.BOOTS),
    ]
    for candidate in build_candidates(garments, Season.WINTER, None, random.Random(2)):
        assert not {"sh", "sa"} & candidate.key


def test_winter_outfits_always_have_a_coat_when_available():
    garments = [make("t", Category.SWEATER), make("p", Category.JEANS), make("c", Category.COAT), make("s", Category.SHOES)]
    assert all("c" in c.key for c in build_candidates(garments, Season.WINTER, None, random.Random(3)))


def test_summer_dress_is_enough_and_has_no_coat():
    garments = [make("d", Category.DRESS, seasons=[Season.SUMMER]), make("c", Category.COAT), make("s", Category.SHOES)]
    candidates = build_candidates(garments, Season.SUMMER, None, random.Random(4))
    assert candidates and all("c" not in c.key for c in candidates)


def test_no_candidate_when_nothing_fits_the_season():
    garments = [make("sh", Category.SHORTS), make("t", Category.TOPS, subcategory=Subcategory.TANK)]
    assert build_candidates(garments, Season.WINTER, None, random.Random(5)) == []


def test_at_most_one_accessory_per_type():
    garments = [make("t", Category.TOPS), make("p", Category.PANTS)] + [
        make(f"bag{i}", Category.ACCESSORIES, subcategory=Subcategory.BAG) for i in range(5)
    ]
    for candidate in build_candidates(garments, Season.SPRING, None, random.Random(6)):
        assert sum(1 for g in candidate.garments if g.category == Category.ACCESSORIES) <= 1


def test_current_season_by_month():
    assert current_season(date(2026, 7, 1)) == Season.SUMMER
    assert current_season(date(2026, 1, 1)) == Season.WINTER
    assert current_season(date(2026, 4, 1)) == Season.SPRING
    assert current_season(date(2026, 10, 1)) == Season.AUTUMN
    assert current_season(date(2026, 12, 1)) == Season.WINTER
    assert current_season(date(2026, 3, 1)) == Season.SPRING
    assert current_season(date(2026, 9, 1)) == Season.AUTUMN


def test_inactive_pieces_are_never_selected():
    garments = [
        make("t1", Category.TOPS), make("t2", Category.TOPS, is_active=False),
        make("p", Category.PANTS), make("s", Category.SHOES),
    ]
    candidates = build_candidates(garments, Season.SPRING, None, random.Random(7))
    assert candidates and all("t2" not in c.key for c in candidates)


def test_select_top_varies_between_runs():
    garments = [make(f"t{i}", Category.TOPS) for i in range(6)] + [make(f"p{i}", Category.PANTS) for i in range(4)]
    candidates = build_candidates(garments, Season.SPRING, None, random.Random(8))
    picks = {select_top(candidates, 1, random.Random(seed))[0].key for seed in range(20)}
    assert len(picks) > 1

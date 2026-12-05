import random

from app.core.constants import Category, Occasion, Season
from app.features.outfits.generator import build_candidates, can_build_outfit, group_by_category, select_top
from app.features.outfits.schemas import GarmentIn
from app.features.outfits.scoring import formality_score, score_outfit


def make(id_: str, category: Category, colors=("beige",), formality=3, **kw) -> GarmentIn:
    return GarmentIn(id=id_, category=category, colors=list(colors), formality=formality, **kw)


def test_neutral_coherent_outfit_scores_high():
    outfit = [make("a", Category.TOP), make("b", Category.BOTTOM, ("noir",)), make("c", Category.SHOES, ("blanc",))]
    assert score_outfit(outfit) >= 90


def test_clashing_colors_and_formality_score_low():
    outfit = [
        make("a", Category.TOP, ("rouge",), 5),
        make("b", Category.BOTTOM, ("vert",), 1),
        make("c", Category.SHOES, ("violet",), 1),
    ]
    assert score_outfit(outfit) < 40


def test_formality_spread():
    assert formality_score([make("a", Category.TOP, formality=1), make("b", Category.BOTTOM, formality=5)]) == 0


def test_season_mismatch_lowers_score():
    summer = [make("a", Category.TOP, seasons=[Season.SUMMER]), make("b", Category.BOTTOM, seasons=[Season.SUMMER])]
    assert score_outfit(summer, season=Season.SUMMER) > score_outfit(summer, season=Season.WINTER)


def test_occasion_mismatch_lowers_score():
    work = [make("a", Category.TOP, occasions=[Occasion.WORK]), make("b", Category.BOTTOM, occasions=[Occasion.WORK])]
    assert score_outfit(work, occasion=Occasion.WORK) > score_outfit(work, occasion=Occasion.EVENING)


def test_cannot_build_without_bottom_or_dress():
    groups = group_by_category([make("a", Category.TOP), make("s", Category.SHOES)])
    assert not can_build_outfit(groups)


def test_generates_distinct_top_outfits():
    garments = [make(f"t{i}", Category.TOP) for i in range(4)] + [make(f"b{i}", Category.BOTTOM) for i in range(3)]
    garments += [make("s", Category.SHOES)]
    candidates = build_candidates(garments, None, None, random.Random(1))
    top = select_top(candidates, 3)
    assert len(top) == 3
    assert len({c.base_id for c in top}) == 3

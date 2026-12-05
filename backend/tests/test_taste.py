import random

from app.core.constants import Category, Season
from app.features.outfits.generator import build_candidates, select_top
from app.features.outfits.schemas import GarmentIn
from app.features.outfits.taste import TasteProfile


def make(id_: str, category: Category, colors=("beige",)) -> GarmentIn:
    return GarmentIn(id=id_, category=category, colors=list(colors))


WARDROBE = [
    make("t1", Category.TOPS), make("t2", Category.TOPS, ("noir",)),
    make("p1", Category.PANTS), make("p2", Category.PANTS, ("noir",)),
    make("s1", Category.SHOES, ("blanc",)),
]


def candidates(taste=None, tries=300):
    return build_candidates(WARDROBE, Season.MID_SEASON, None, random.Random(1), tries=tries, taste=taste)


def test_disliked_outfit_is_never_proposed_again():
    disliked = ["t1", "p1", "s1"]
    taste = TasteProfile(WARDROBE, [], [disliked])
    keys = {c.key for c in candidates(taste)}
    assert frozenset(disliked) not in keys
    assert keys  # d'autres tenues restent possibles


def test_liked_pieces_score_higher_than_disliked_ones():
    taste = TasteProfile(WARDROBE, liked=[["t2", "p2", "s1"]], disliked=[["t1", "p1", "s1"]])
    liked = [g for g in WARDROBE if g.id in {"t2", "p2", "s1"}]
    mixed = [g for g in WARDROBE if g.id in {"t1", "p2", "s1"}]
    assert taste.adjustment(liked) > taste.adjustment(mixed)
    assert taste.adjustment(liked) > 0


def test_empty_profile_changes_nothing():
    taste = TasteProfile(WARDROBE, [], [])
    assert taste.adjustment(WARDROBE[:3]) == 0.0
    assert {c.key for c in candidates(taste)} == {c.key for c in candidates()}


def test_nearly_identical_outfit_is_penalised():
    taste = TasteProfile(WARDROBE, [], [["t1", "p1", "s1"]])
    same_but_one = [g for g in WARDROBE if g.id in {"t1", "p1", "s1"}]
    different = [g for g in WARDROBE if g.id in {"t2", "p2", "s1"}]
    assert taste.adjustment(same_but_one) < taste.adjustment(different)


def test_select_top_still_works_with_taste():
    taste = TasteProfile(WARDROBE, [["t2", "p2", "s1"]], [["t1", "p1", "s1"]])
    assert select_top(candidates(taste), 1, random.Random(2))

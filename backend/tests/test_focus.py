import random

from app.core.constants import Category, Season
from app.features.outfits.generator import build_candidates
from app.features.outfits.schemas import GarmentIn


def _g(id: str, category: Category, seasons=()) -> GarmentIn:
    return GarmentIn(id=id, category=category, seasons=list(seasons))


def test_every_candidate_contains_focus_even_out_of_season():
    garments = [_g("t1", Category.TOPS), _g("t2", Category.TOPS), _g("p1", Category.PANTS), _g("p2", Category.PANTS), _g("coat", Category.COAT, [Season.WINTER])]
    focus = garments[-1]
    candidates = build_candidates(garments, Season.SUMMER, None, random.Random(1), focus=focus)
    assert candidates and all("coat" in c.key for c in candidates)

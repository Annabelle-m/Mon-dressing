import random

from app.core.constants import Category, Season, Subcategory
from app.features.morphology.advice import describe_morphology
from app.features.morphology.schemas import BodyPart, BodyShape, Build, Height, Morphology
from app.features.morphology.scoring import MAX_ADJUSTMENT, morphology_adjustment
from app.features.outfits.generator import build_candidates, select_top
from app.features.outfits.schemas import GarmentIn
from app.features.stylist.prompts import build_stylist_prompt


def piece(id_: str, category: Category, sub: Subcategory | None = None, colors=("beige",)) -> GarmentIn:
    return GarmentIn(id=id_, category=category, subcategory=sub, colors=list(colors))


def test_no_morphology_changes_nothing():
    outfit = [piece("a", Category.TOPS), piece("b", Category.PANTS)]
    assert morphology_adjustment(outfit, None) == 0.0
    assert morphology_adjustment(outfit, Morphology()) == 0.0


def test_rectangle_shape_likes_a_marked_waist():
    belted = [piece("a", Category.TOPS), piece("b", Category.PANTS), piece("c", Category.ACCESSORIES, Subcategory.BELT)]
    plain = [piece("a", Category.TOPS), piece("b", Category.PANTS)]
    morphology = Morphology(body_shape=BodyShape.H)
    assert morphology_adjustment(belted, morphology) > morphology_adjustment(plain, morphology)


def test_petite_prefers_high_waist_and_tonal_over_long_coat():
    flattering = [piece("a", Category.TOPS, colors=("noir",)), piece("b", Category.PANTS, Subcategory.TAILORED_PANTS, ("noir",))]
    heavy = [piece("a", Category.SWEATSHIRT, Subcategory.SWEAT_HOODED, ("blanc",)), piece("b", Category.PANTS, Subcategory.CARGO, ("noir",)), piece("c", Category.COAT, Subcategory.LONG_COAT)]
    morphology = Morphology(height=Height.PETITE)
    assert morphology_adjustment(flattering, morphology) > 0 > morphology_adjustment(heavy, morphology)


def test_downplayed_belly_avoids_clingy_crop():
    crop = [piece("a", Category.TOPS, Subcategory.CROP_TOP), piece("b", Category.JEANS, Subcategory.SKINNY_JEANS)]
    fluid = [piece("a", Category.TOPS, Subcategory.BLOUSE), piece("b", Category.PANTS, Subcategory.WIDE_PANTS)]
    morphology = Morphology(downplay=[BodyPart.BELLY])
    assert morphology_adjustment(crop, morphology) < 0 < morphology_adjustment(fluid, morphology)


def test_highlighted_legs_like_short_hems_but_downplayed_legs_do_not():
    mini = [piece("a", Category.TOPS), piece("b", Category.SKIRT, Subcategory.MINI_SKIRT)]
    assert morphology_adjustment(mini, Morphology(highlight=[BodyPart.LEGS])) > 0
    assert morphology_adjustment(mini, Morphology(downplay=[BodyPart.LEGS])) < 0


def test_adjustment_is_bounded():
    outfit = [piece(str(i), Category.TOPS, Subcategory.BODYSUIT) for i in range(10)]
    morphology = Morphology(body_shape=BodyShape.O, build=Build.CURVY, downplay=[BodyPart.BELLY, BodyPart.WAIST, BodyPart.HIPS])
    assert morphology_adjustment(outfit, morphology) == -MAX_ADJUSTMENT


def test_dark_bottom_helps_pear_shape():
    dark = [piece("a", Category.TOPS, colors=("rose",)), piece("b", Category.PANTS, Subcategory.STRAIGHT_PANTS, ("noir",))]
    light = [piece("a", Category.TOPS, colors=("rose",)), piece("b", Category.PANTS, Subcategory.STRAIGHT_PANTS, ("blanc",))]
    morphology = Morphology(body_shape=BodyShape.A)
    assert morphology_adjustment(dark, morphology) > morphology_adjustment(light, morphology)


def test_generation_favours_flattering_outfits():
    garments = [
        piece("top", Category.TOPS, colors=("blanc",)),
        piece("crop", Category.TOPS, Subcategory.CROP_TOP, ("blanc",)),
        piece("pants", Category.PANTS, Subcategory.STRAIGHT_PANTS, ("noir",)),
        piece("shoes", Category.SHOES, colors=("noir",)),
    ]
    morphology = Morphology(downplay=[BodyPart.BELLY])
    candidates = build_candidates(garments, Season.MID_SEASON, None, random.Random(1), morphology=morphology)
    best = select_top(candidates, 1, random.Random(1))[0]
    assert "crop" not in {g.id for g in best.garments}


def test_advice_text_is_empty_without_profile_and_flattering_with_one():
    assert describe_morphology(None) == ""
    text = describe_morphology(Morphology(height=Height.PETITE, body_shape=BodyShape.X, highlight=[BodyPart.WAIST], downplay=[BodyPart.HIPS]))
    assert "Petite" in text and "Forme X" in text and "la taille" in text and "les hanches" in text


def test_stylist_prompt_carries_persona_morphology_and_language():
    from app.core.constants import Language

    prompt = build_stylist_prompt("Une tenue de bureau", [], [], Morphology(body_shape=BodyShape.A), Language.EN)
    assert "vingt ans d'expérience" in prompt and "Forme A" in prompt and "anglais" in prompt

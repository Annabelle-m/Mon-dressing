from app.core.constants import Category, Occasion, Season
from app.features.stylist.actions import ChatActionKind, parse_chat_action
from app.features.stylist.prompts import build_stylist_prompt

IDS = {"a", "b"}


def test_outfits_action_keeps_valid_values_only():
    action = parse_chat_action({"action": "outfits", "occasion": "evening", "season": "winter", "focus_id": "a"}, IDS)
    assert (action.kind, action.occasion, action.season, action.focus_id) == (ChatActionKind.OUTFITS, Occasion.EVENING, Season.WINTER, "a")


def test_unknown_values_are_ignored():
    action = parse_chat_action({"action": "buy", "occasion": "party", "season": "mid_season", "focus_id": "zzz"}, IDS)
    assert action.kind == ChatActionKind.NONE
    assert action.occasion is None and action.season is None and action.focus_id is None


def test_add_garment_draft_is_validated():
    raw = {"action": "add_garment", "garment": {"name": " Jean noir ", "category": "jeans", "subcategory": "tank", "colors": ["Noir"]}}
    draft = parse_chat_action(raw, IDS).draft
    assert draft is not None
    assert (draft.name, draft.category, draft.subcategory, draft.colors) == ("Jean noir", Category.JEANS, None, ["noir"])


def test_add_garment_without_valid_category_has_no_draft():
    assert parse_chat_action({"action": "add_garment", "garment": {"name": "x", "category": "hat"}}, IDS).draft is None


def test_prompt_forbids_buying_and_lists_values():
    prompt = build_stylist_prompt("bonjour", [], [])
    assert "JAMAIS à acheter" in prompt
    assert '"evening"' in prompt and '"winter"' in prompt and '"jeans"' in prompt

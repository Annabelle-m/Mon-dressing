from fastapi import HTTPException

from app.core.gemini import GeminiClient
from app.features.outfits.schemas import GenerateRequest
from app.features.outfits.service import generate_outfits
from app.features.stylist.actions import ChatAction, ChatActionKind, parse_chat_action
from app.features.stylist.prompts import build_stylist_prompt
from app.features.stylist.schemas import ChatGarmentDraft, ChatOutfit, ChatRequest, ChatResponse
from app.features.usage.usage import UsageBoost, compute_usage

EMPTY_REPLY = "Je n'ai pas de conseil à te donner pour l'instant."
CHAT_OUTFIT_COUNT = 3


async def _outfits_for(gemini: GeminiClient, request: ChatRequest, action: ChatAction) -> list[ChatOutfit] | str:
    """Tenues du chat (sans appel IA supplémentaire) ; renvoie un message si aucune n'est possible."""
    generate_request = GenerateRequest(
        garments=request.garments, occasion=action.occasion, season=action.season, count=CHAT_OUTFIT_COUNT,
        liked=request.liked, disliked=request.disliked, morphology=request.morphology,
        language=request.language, focus_id=action.focus_id,
    )
    try:
        outfits = await generate_outfits(gemini, generate_request, describe=False)
    except HTTPException as exc:
        if isinstance(exc.detail, str):
            return exc.detail
        raise
    return [ChatOutfit(garment_ids=o.garment_ids, score=o.score) for o in outfits]


async def chat(gemini: GeminiClient, request: ChatRequest) -> ChatResponse:
    garments = [g for g in request.garments if g.is_active]
    boost = UsageBoost(compute_usage(garments, request.liked, request.disliked), len(request.liked))
    prompt = build_stylist_prompt(request.message, garments, request.history, request.morphology, request.language, boost.underused)
    raw = await gemini.generate_json(prompt)
    if not isinstance(raw, dict):
        return ChatResponse(reply=EMPTY_REPLY)

    known_ids = {g.id for g in garments}
    ids = raw.get("garment_ids")
    garment_ids = [i for i in ids if i in known_ids] if isinstance(ids, list) else []
    reply = str(raw.get("reply") or EMPTY_REPLY)
    action = parse_chat_action(raw, known_ids)

    if action.kind == ChatActionKind.OUTFITS:
        result = await _outfits_for(gemini, request, action)
        if isinstance(result, str):
            return ChatResponse(reply=result)
        return ChatResponse(reply=reply, outfits=result)
    if action.kind == ChatActionKind.ADD_GARMENT and action.draft:
        draft = ChatGarmentDraft(name=action.draft.name, category=action.draft.category, subcategory=action.draft.subcategory, colors=action.draft.colors)
        return ChatResponse(reply=reply, garment_draft=draft)
    return ChatResponse(reply=reply, garment_ids=garment_ids)

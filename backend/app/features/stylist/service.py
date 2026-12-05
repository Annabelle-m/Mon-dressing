from app.core.gemini import GeminiClient
from app.features.stylist.prompts import build_stylist_prompt
from app.features.stylist.schemas import ChatRequest, ChatResponse
from app.features.usage.usage import UsageBoost, compute_usage

EMPTY_REPLY = "Je n'ai pas de conseil à te donner pour l'instant."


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
    return ChatResponse(reply=str(raw.get("reply") or EMPTY_REPLY), garment_ids=garment_ids)

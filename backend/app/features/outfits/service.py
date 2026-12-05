import random

from fastapi import HTTPException, status

from app.core.gemini import GeminiClient
from app.core.messages import Msg
from app.core.seasons import current_season
from app.core.constants import HTTP_TOO_MANY_REQUESTS, Season
from app.features.outfits.generator import Candidate, build_candidates, clamp_score, select_top
from app.features.outfits.prompts import build_describe_prompt
from app.features.outfits.schemas import GenerateRequest, OutfitOut
from app.features.outfits.taste import TasteProfile
from app.features.usage.usage import UsageBoost, compute_usage

FALLBACK_TITLE = "Tenue {index}"


def _fallback_texts(candidates: list[Candidate]) -> list[tuple[str, str]]:
    return [
        (FALLBACK_TITLE.format(index=i + 1), ", ".join(g.name or g.category.value for g in c.garments))
        for i, c in enumerate(candidates)
    ]


async def _describe(gemini: GeminiClient, candidates: list[Candidate], season: Season, request: GenerateRequest, underused: frozenset[str]) -> list[tuple[str, str]]:
    """Titres et descriptions via Gemini ; repli sur un texte simple en cas d'échec."""
    try:
        raw = await gemini.generate_json(build_describe_prompt(candidates, season, request.morphology, request.language, underused))
        if isinstance(raw, list) and len(raw) == len(candidates):
            return [(str(item["title"]), str(item["description"])) for item in raw]
    except HTTPException as exc:
        if exc.status_code == HTTP_TOO_MANY_REQUESTS:
            raise
    except (KeyError, TypeError):
        pass
    return _fallback_texts(candidates)


async def generate_outfits(gemini: GeminiClient, request: GenerateRequest, describe: bool = True) -> list[OutfitOut]:
    """`describe=False` évite l'appel IA des titres (utile dans le chat, qui a déjà sa réponse)."""
    rng = random.Random()
    season = request.season or current_season()
    taste = TasteProfile(request.garments, request.liked, request.disliked)
    usage = compute_usage(request.garments, request.liked, request.disliked)
    boost = UsageBoost(usage, len(request.liked))
    focus = next((g for g in request.garments if g.id == request.focus_id), None) if request.focus_id else None
    candidates = build_candidates(request.garments, season, request.occasion, rng, taste=taste, morphology=request.morphology, boost=boost, focus=focus)
    top = select_top(candidates, request.count, rng)
    if not top:
        # Rien de nouveau : soit tout a déjà été refusé, soit le dressing est insuffisant.
        has_any = build_candidates(request.garments, season, request.occasion, rng)
        message = Msg.NO_NEW_OUTFIT if has_any else Msg.NOT_ENOUGH_FOR_SEASON
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, message)

    texts = await _describe(gemini, top, season, request, boost.underused) if describe else _fallback_texts(top)
    return [
        OutfitOut(garment_ids=[g.id for g in c.garments], score=clamp_score(c.score), title=title, description=description)
        for c, (title, description) in zip(top, texts, strict=True)
    ]

"""Génération de combinaisons de tenues cohérentes (saison, pièces complémentaires)."""
import random
from collections import defaultdict
from dataclasses import dataclass

from app.core.constants import (
    BOTTOM_CATEGORIES, OUTER_CATEGORIES, UPPER_CATEGORIES, Category, Occasion, Season,
)
from app.features.morphology.schemas import Morphology
from app.features.morphology.scoring import morphology_adjustment
from app.features.outfits.schemas import GarmentIn
from app.features.outfits.scoring import score_outfit
from app.features.outfits.taste import TasteProfile
from app.features.usage.usage import UsageBoost

CANDIDATE_TRIES = 400
DRESS_PROBABILITY = 0.3
ACCESSORY_PROBABILITY = 0.4
MAX_ACCESSORIES = 2
SCORE_JITTER = 8.0
LAYERING_PROBABILITY = 0.5

# Probabilité d'ajouter une veste ou un manteau selon la saison.
OUTER_PROBABILITY: dict[Season, float] = {Season.SPRING: 0.6, Season.SUMMER: 0.1, Season.AUTUMN: 0.8, Season.WINTER: 1.0}
# Superposition d'un pull/sweat sur un haut léger, seulement quand il fait froid.
LAYERING_SEASONS = frozenset({Season.WINTER})
LAYER_CATEGORIES = (Category.SWEATER, Category.SWEATSHIRT)


@dataclass(frozen=True)
class Candidate:
    garments: tuple[GarmentIn, ...]
    score: float

    @property
    def key(self) -> frozenset[str]:
        return frozenset(g.id for g in self.garments)

    @property
    def base_id(self) -> str:
        """Pièce principale (robe ou haut) utilisée pour diversifier les résultats."""
        for g in self.garments:
            if g.category == Category.DRESS or g.category in UPPER_CATEGORIES:
                return g.id
        return self.garments[0].id


def clamp_score(score: float) -> float:
    """Note affichée (0 à 100) ; le classement interne peut dépasser pour mieux départager."""
    return max(0.0, min(100.0, score))


def filter_for_season(garments: list[GarmentIn], season: Season) -> list[GarmentIn]:
    """Garde les pièces actives portables à cette saison (une pièce inactive n'est jamais choisie)."""
    return [g for g in garments if g.is_active and season in g.effective_seasons]


def group_by_category(garments: list[GarmentIn]) -> dict[Category, list[GarmentIn]]:
    groups: dict[Category, list[GarmentIn]] = defaultdict(list)
    for garment in garments:
        groups[garment.category].append(garment)
    return groups


def _of(groups: dict[Category, list[GarmentIn]], categories: tuple[Category, ...]) -> list[GarmentIn]:
    return [g for category in categories for g in groups[category]]


def can_build_outfit(groups: dict[Category, list[GarmentIn]]) -> bool:
    has_pair = bool(_of(groups, UPPER_CATEGORIES)) and bool(_of(groups, BOTTOM_CATEGORIES))
    return has_pair or bool(groups[Category.DRESS])


def _pick_base(groups: dict[Category, list[GarmentIn]], season: Season, rng: random.Random) -> list[GarmentIn]:
    dresses = groups[Category.DRESS]
    uppers, bottoms = _of(groups, UPPER_CATEGORIES), _of(groups, BOTTOM_CATEGORIES)
    has_pair = bool(uppers) and bool(bottoms)
    if dresses and (not has_pair or rng.random() < DRESS_PROBABILITY):
        return [rng.choice(dresses)]
    upper = rng.choice(uppers)
    base = [upper, rng.choice(bottoms)]
    layers = _of(groups, LAYER_CATEGORIES)
    if season in LAYERING_SEASONS and upper.category == Category.TOPS and layers and rng.random() < LAYERING_PROBABILITY:
        base.append(rng.choice(layers))
    return base


def _pick_outer(groups: dict[Category, list[GarmentIn]], season: Season, rng: random.Random) -> list[GarmentIn]:
    outers = _of(groups, OUTER_CATEGORIES)
    if not outers or rng.random() >= OUTER_PROBABILITY[season]:
        return []
    if season == Season.WINTER:
        coats = groups[Category.COAT]
        return [rng.choice(coats or outers)]
    return [rng.choice(outers)]


def _pick_accessories(items: list[GarmentIn], rng: random.Random) -> list[GarmentIn]:
    """Au plus une pièce par type d'accessoire (pas deux sacs, par exemple)."""
    shuffled = rng.sample(items, len(items))
    chosen: dict[object, GarmentIn] = {}
    for item in shuffled:
        if len(chosen) == MAX_ACCESSORIES:
            break
        if item.subcategory not in chosen and rng.random() < ACCESSORY_PROBABILITY:
            chosen[item.subcategory] = item
    return list(chosen.values())


def build_candidates(
    garments: list[GarmentIn],
    season: Season,
    occasion: Occasion | None,
    rng: random.Random,
    tries: int = CANDIDATE_TRIES,
    taste: TasteProfile | None = None,
    morphology: Morphology | None = None,
    boost: UsageBoost | None = None,
    focus: GarmentIn | None = None,
) -> list[Candidate]:
    """Si `focus` est donné, seules les tenues contenant cette pièce sont gardées (même hors saison)."""
    pool = filter_for_season(garments, season)
    if focus and focus.is_active and focus not in pool:
        pool.append(focus)
    groups = group_by_category(pool)
    if not can_build_outfit(groups):
        return []

    seen: dict[frozenset[str], Candidate] = {}
    for _ in range(tries):
        pieces = _pick_base(groups, season, rng)
        pieces += [rng.choice(groups[Category.SHOES])] if groups[Category.SHOES] else []
        pieces += _pick_outer(groups, season, rng)
        pieces += _pick_accessories(groups[Category.ACCESSORIES], rng)
        candidate = Candidate(tuple(pieces), score_outfit(pieces, season, occasion) + morphology_adjustment(pieces, morphology))
        if boost:
            candidate = Candidate(candidate.garments, candidate.score + boost.points(pieces))
        if focus and focus.id not in candidate.key:
            continue
        if taste and taste.is_blocked(candidate.key):
            continue
        if taste:
            candidate = Candidate(candidate.garments, candidate.score + taste.adjustment(pieces))
        seen.setdefault(candidate.key, candidate)
    return list(seen.values())


def select_top(candidates: list[Candidate], count: int, rng: random.Random | None = None) -> list[Candidate]:
    """Garde de bonnes tenues en évitant de répéter la même pièce principale.

    Un léger aléa sur la note varie les résultats d'une génération à l'autre.
    """
    jitter = rng or random.Random()
    ranked = sorted(candidates, key=lambda c: c.score + jitter.uniform(0, SCORE_JITTER), reverse=True)
    chosen: list[Candidate] = []
    used_bases: set[str] = set()
    for candidate in ranked:
        if candidate.base_id not in used_bases:
            chosen.append(candidate)
            used_bases.add(candidate.base_id)
        if len(chosen) == count:
            return chosen
    for candidate in ranked:
        if candidate not in chosen:
            chosen.append(candidate)
        if len(chosen) == count:
            break
    return chosen

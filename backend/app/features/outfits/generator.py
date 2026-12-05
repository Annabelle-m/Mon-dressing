"""Génération de combinaisons de tenues cohérentes à partir des pièces disponibles."""
import random
from collections import defaultdict
from dataclasses import dataclass

from app.core.constants import Category, Occasion, Season
from app.features.outfits.schemas import GarmentIn
from app.features.outfits.scoring import score_outfit

CANDIDATE_TRIES = 400
DRESS_PROBABILITY = 0.3
OPTIONAL_PIECE_PROBABILITY = 0.5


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
            if g.category in (Category.DRESS, Category.TOP):
                return g.id
        return self.garments[0].id


def group_by_category(garments: list[GarmentIn]) -> dict[Category, list[GarmentIn]]:
    groups: dict[Category, list[GarmentIn]] = defaultdict(list)
    for garment in garments:
        groups[garment.category].append(garment)
    return groups


def can_build_outfit(groups: dict[Category, list[GarmentIn]]) -> bool:
    has_pair = bool(groups[Category.TOP]) and bool(groups[Category.BOTTOM])
    return has_pair or bool(groups[Category.DRESS])


def _pick_base(groups: dict[Category, list[GarmentIn]], rng: random.Random) -> list[GarmentIn]:
    dresses = groups[Category.DRESS]
    has_pair = bool(groups[Category.TOP]) and bool(groups[Category.BOTTOM])
    use_dress = bool(dresses) and (not has_pair or rng.random() < DRESS_PROBABILITY)
    if use_dress:
        return [rng.choice(dresses)]
    return [rng.choice(groups[Category.TOP]), rng.choice(groups[Category.BOTTOM])]


def _pick_optional(items: list[GarmentIn], rng: random.Random, probability: float) -> list[GarmentIn]:
    return [rng.choice(items)] if items and rng.random() < probability else []


def build_candidates(
    garments: list[GarmentIn],
    season: Season | None,
    occasion: Occasion | None,
    rng: random.Random,
    tries: int = CANDIDATE_TRIES,
) -> list[Candidate]:
    groups = group_by_category(garments)
    if not can_build_outfit(groups):
        return []

    seen: dict[frozenset[str], Candidate] = {}
    for _ in range(tries):
        pieces = _pick_base(groups, rng)
        pieces += _pick_optional(groups[Category.SHOES], rng, 1.0)
        pieces += _pick_optional(groups[Category.OUTERWEAR], rng, OPTIONAL_PIECE_PROBABILITY)
        pieces += _pick_optional(groups[Category.BAG], rng, OPTIONAL_PIECE_PROBABILITY)
        candidate = Candidate(tuple(pieces), score_outfit(pieces, season, occasion))
        seen.setdefault(candidate.key, candidate)
    return list(seen.values())


def select_top(candidates: list[Candidate], count: int) -> list[Candidate]:
    """Garde les meilleures tenues en évitant de répéter la même pièce principale."""
    ranked = sorted(candidates, key=lambda c: c.score, reverse=True)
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

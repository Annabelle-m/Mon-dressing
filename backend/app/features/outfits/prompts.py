from app.core.constants import Language, Season
from app.core.persona import STYLIST_PERSONA, language_line
from app.features.morphology.advice import describe_morphology
from app.features.morphology.schemas import Morphology
from app.features.outfits.generator import Candidate

SEASON_LABELS_FR = {Season.SPRING: "le printemps", Season.SUMMER: "l'été", Season.AUTUMN: "l'automne", Season.WINTER: "l'hiver"}

DESCRIBE_INSTRUCTIONS = """Pour chaque tenue ci-dessous, écris un titre court (3 mots max) et une description d'une phrase,
dans un ton élégant et chaleureux, qui évoque la saison ({season}) et explique en une idée pourquoi la tenue la met en valeur
(proportions, taille, couleurs, lignes), sans jamais parler d'un défaut. Quand une pièce est signalée « peu portée », mets-la joliment en avant.
Réponds uniquement avec un tableau JSON de même longueur, au format [{"title": "...", "description": "..."}]."""


RARELY_WORN_TAG = " — pièce peu portée, à mettre en avant"


def _piece_label(garment, underused: frozenset[str]) -> str:
    label = f"{garment.name or garment.category.value} ({'/'.join(garment.colors) or 'couleur inconnue'})"
    return label + (RARELY_WORN_TAG if garment.id in underused else "")


def build_describe_prompt(
    candidates: list[Candidate], season: Season, morphology: Morphology | None = None, language: Language = Language.FR,
    underused: frozenset[str] = frozenset(),
) -> str:
    lines = [
        f"{i + 1}. " + ", ".join(_piece_label(g, underused) for g in c.garments)
        for i, c in enumerate(candidates)
    ]
    parts = [STYLIST_PERSONA, describe_morphology(morphology), DESCRIBE_INSTRUCTIONS.replace("{season}", SEASON_LABELS_FR[season]), language_line(language)]
    return "\n\n".join(part for part in parts if part) + "\n\n" + "\n".join(lines)

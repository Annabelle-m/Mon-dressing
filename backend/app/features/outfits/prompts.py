from app.core.constants import Language, Season
from app.core.persona import STYLIST_PERSONA, language_line
from app.features.morphology.advice import describe_morphology
from app.features.morphology.schemas import Morphology
from app.features.outfits.generator import Candidate

SEASON_LABELS_FR = {Season.SUMMER: "l'été", Season.MID_SEASON: "la mi-saison", Season.WINTER: "l'hiver"}

DESCRIBE_INSTRUCTIONS = """Pour chaque tenue ci-dessous, écris un titre court (3 mots max) et une description d'une phrase,
dans un ton élégant et chaleureux, qui évoque la saison ({season}) et explique en une idée pourquoi la tenue la met en valeur
(proportions, taille, couleurs, lignes), sans jamais parler d'un défaut.
Réponds uniquement avec un tableau JSON de même longueur, au format [{"title": "...", "description": "..."}]."""


def build_describe_prompt(
    candidates: list[Candidate], season: Season, morphology: Morphology | None = None, language: Language = Language.FR,
) -> str:
    lines = [
        f"{i + 1}. " + ", ".join(f"{g.name or g.category.value} ({'/'.join(g.colors) or 'couleur inconnue'})" for g in c.garments)
        for i, c in enumerate(candidates)
    ]
    parts = [STYLIST_PERSONA, describe_morphology(morphology), DESCRIBE_INSTRUCTIONS.replace("{season}", SEASON_LABELS_FR[season]), language_line(language)]
    return "\n\n".join(part for part in parts if part) + "\n\n" + "\n".join(lines)

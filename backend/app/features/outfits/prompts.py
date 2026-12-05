from app.core.constants import Season
from app.features.outfits.generator import Candidate

SEASON_LABELS_FR = {Season.SUMMER: "l'été", Season.MID_SEASON: "la mi-saison", Season.WINTER: "l'hiver"}

DESCRIBE_INSTRUCTIONS = """Tu es styliste. Pour chaque tenue ci-dessous, écris un titre court (3 mots max)
et une description d'une phrase qui évoque la saison ({season}), en français, dans un ton élégant et chaleureux.
Réponds uniquement avec un tableau JSON de même longueur, au format [{"title": "...", "description": "..."}]."""


def build_describe_prompt(candidates: list[Candidate], season: Season) -> str:
    lines = [
        f"{i + 1}. " + ", ".join(f"{g.name or g.category.value} ({'/'.join(g.colors) or 'couleur inconnue'})" for g in c.garments)
        for i, c in enumerate(candidates)
    ]
    return DESCRIBE_INSTRUCTIONS.format(season=SEASON_LABELS_FR[season]) + "\n\n" + "\n".join(lines)

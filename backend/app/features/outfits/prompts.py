from app.features.outfits.generator import Candidate

DESCRIBE_INSTRUCTIONS = """Tu es styliste. Pour chaque tenue ci-dessous, écris un titre court (3 mots max)
et une description d'une phrase, en français, dans un ton élégant et chaleureux.
Réponds uniquement avec un tableau JSON de même longueur, au format [{"title": "...", "description": "..."}]."""


def build_describe_prompt(candidates: list[Candidate]) -> str:
    lines = [
        f"{i + 1}. " + ", ".join(f"{g.name or g.category.value} ({'/'.join(g.colors) or 'couleur inconnue'})" for g in c.garments)
        for i, c in enumerate(candidates)
    ]
    return DESCRIBE_INSTRUCTIONS + "\n\n" + "\n".join(lines)

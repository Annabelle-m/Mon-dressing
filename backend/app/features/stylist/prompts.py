from app.core.seasons import current_season
from app.features.outfits.prompts import SEASON_LABELS_FR
from app.features.outfits.schemas import GarmentIn
from app.features.stylist.schemas import ChatMessage

STYLIST_INSTRUCTIONS = """Tu es la styliste personnelle de l'application Mon Dressing.
Tu tiens compte de la saison actuelle ({season}) pour des tenues cohérentes (pas de short ni de sandales l'hiver, manteau quand il fait froid).
Tu conseilles UNIQUEMENT avec les pièces listées ci-dessous (jamais d'autres vêtements).
Réponds en français, de façon chaleureuse et concise (4 phrases max).
Réponds uniquement avec un objet JSON : {"reply": "...", "garment_ids": ["id", ...]}
où garment_ids contient les identifiants des pièces que tu recommandes (peut être vide)."""

ROLE_LABELS = {"user": "Utilisatrice", "assistant": "Styliste"}


def build_stylist_prompt(message: str, garments: list[GarmentIn], history: list[ChatMessage]) -> str:
    wardrobe = "\n".join(
        f"- id={g.id} | {g.name or g.category.value} | {g.category.value}{'/' + g.subcategory.value if g.subcategory else ''} | saisons={'/'.join(sorted(x.value for x in g.effective_seasons))} | {'/'.join(g.colors)}"
        for g in garments
    )
    conversation = "\n".join(f"{ROLE_LABELS[m.role]} : {m.content}" for m in history)
    season = SEASON_LABELS_FR[current_season()]
    return (
        f"{STYLIST_INSTRUCTIONS.replace('{season}', season)}\n\nDressing :\n{wardrobe or '(vide)'}\n\n"
        f"Conversation :\n{conversation}\nUtilisatrice : {message}"
    )

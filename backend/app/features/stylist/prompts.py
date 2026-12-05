from app.core.constants import Language
from app.core.persona import STYLIST_PERSONA, language_line
from app.core.seasons import current_season
from app.features.morphology.advice import describe_morphology
from app.features.morphology.schemas import Morphology
from app.features.outfits.prompts import SEASON_LABELS_FR
from app.features.outfits.schemas import GarmentIn
from app.features.stylist.schemas import ChatMessage

STYLIST_INSTRUCTIONS = """Tu es la styliste personnelle de l'application Mon Dressing.
Tu tiens compte de la saison actuelle ({season}) pour des tenues cohérentes (pas de short ni de sandales l'hiver, manteau quand il fait froid).
Tu conseilles UNIQUEMENT avec les pièces listées ci-dessous (jamais d'autres vêtements).
Réponds de façon chaleureuse et concise (4 phrases max), en expliquant en une idée pourquoi ta proposition met la cliente en valeur.
Réponds uniquement avec un objet JSON : {"reply": "...", "garment_ids": ["id", ...]}
où garment_ids contient les identifiants des pièces que tu recommandes (peut être vide)."""

ROLE_LABELS = {"user": "Utilisatrice", "assistant": "Styliste"}


def build_stylist_prompt(
    message: str, garments: list[GarmentIn], history: list[ChatMessage],
    morphology: Morphology | None = None, language: Language = Language.FR, underused: frozenset[str] = frozenset(),
) -> str:
    wardrobe = "\n".join(
        f"- id={g.id} | {g.name or g.category.value} | {g.category.value}{'/' + g.subcategory.value if g.subcategory else ''} | saisons={'/'.join(sorted(x.value for x in g.effective_seasons))} | {'/'.join(g.colors)}{' | peu portée : à proposer en priorité' if g.id in underused else ''}"
        for g in garments
    )
    conversation = "\n".join(f"{ROLE_LABELS[m.role]} : {m.content}" for m in history)
    season = SEASON_LABELS_FR[current_season()]
    sections = [
        STYLIST_PERSONA,
        STYLIST_INSTRUCTIONS.replace("{season}", season) + "\n" + language_line(language),
        describe_morphology(morphology),
        f"Dressing :\n{wardrobe or '(vide)'}",
        f"Conversation :\n{conversation}\nUtilisatrice : {message}",
    ]
    return "\n\n".join(section for section in sections if section)

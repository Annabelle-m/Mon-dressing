from enum import Enum

from app.core.constants import Category, Language, Occasion, Season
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
Tu n'incites JAMAIS à acheter : ne suggère aucune pièce absente du dressing et ne dis pas qu'il « manque » quelque chose.
Réponds de façon chaleureuse et concise (4 phrases max), en expliquant en une idée pourquoi ta proposition met la cliente en valeur.
Réponds uniquement avec un objet JSON :
{"reply": "...", "garment_ids": ["id", ...], "action": "none", "occasion": null, "season": null, "focus_id": null, "garment": null}
- garment_ids : pièces que tu recommandes dans ta réponse (peut être vide).
- action "outfits" : quand la cliente demande de composer ou générer des tenues, ou ce qu'elle peut porter. L'application affichera alors les tenues sous ta réponse : écris juste une courte introduction, sans les détailler.
  occasion parmi {occasions} (sinon null) ; season parmi {seasons} (sinon null, la saison actuelle sera utilisée) ;
  focus_id = identifiant d'UNE pièce du dressing quand la cliente veut des tenues avec cette pièce précise (sinon null).
- action "add_garment" : uniquement quand la cliente dit posséder une pièce absente du dressing et veut l'y ajouter (ou répond oui à ta proposition de l'ajouter). Remplis "garment" : {"name": "...", "category": parmi {categories}, "subcategory": parmi les valeurs possibles ou null, "colors": ["couleur en français"]}. Ne propose jamais d'ajouter une pièce de toi-même.
- Sinon action "none"."""

def _values(enum_type: type[Enum]) -> str:
    return ", ".join(f'"{member.value}"' for member in enum_type)


def _instructions(season: str) -> str:
    return (
        STYLIST_INSTRUCTIONS.replace("{season}", season)
        .replace("{occasions}", _values(Occasion))
        .replace("{seasons}", _values(Season))
        .replace("{categories}", _values(Category))
    )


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
        _instructions(season) + "\n" + language_line(language),
        describe_morphology(morphology),
        f"Dressing :\n{wardrobe or '(vide)'}",
        f"Conversation :\n{conversation}\nUtilisatrice : {message}",
    ]
    return "\n\n".join(section for section in sections if section)

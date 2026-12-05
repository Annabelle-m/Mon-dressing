from app.core.constants import (
    COLOR_PALETTE, FORMALITY_MAX, FORMALITY_MIN, SUBCATEGORIES_BY_CATEGORY, Category, Occasion, Season,
)


def _values(enum_cls: type) -> str:
    return ", ".join(member.value for member in enum_cls)


_SUBCATEGORY_HELP = "; ".join(
    f"{category.value}: " + ", ".join(sub.value for sub in subs) for category, subs in SUBCATEGORIES_BY_CATEGORY.items()
)

ANALYZE_GARMENT_PROMPT = f"""Tu analyses la photo d'un vêtement ou accessoire pour un dressing numérique.
Réponds uniquement avec un objet JSON ayant ces clés :
- "name": nom court en français (ex: "Blazer marron")
- "brand": marque uniquement si elle est lisible sur la photo (étiquette, logo, inscription), sinon "" (ne la devine jamais)
- "category": une valeur parmi [{_values(Category)}]
- "subcategory": une valeur parmi [{_SUBCATEGORY_HELP}] correspondant à la catégorie, sinon null
- "colors": liste (1 à 3) de couleurs parmi [{", ".join(COLOR_PALETTE)}]
- "formality": entier de {FORMALITY_MIN} (très décontracté) à {FORMALITY_MAX} (très habillé)
- "seasons": liste parmi [{_values(Season)}]
- "occasions": liste parmi [{_values(Occasion)}]
Si la photo ne montre aucun vêtement, réponds {{"category": null}}."""

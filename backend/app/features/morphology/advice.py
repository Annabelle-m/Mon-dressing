"""Traduit la morphologie déclarée en consignes de styliste pour l'IA (texte envoyé dans les prompts)."""
from app.features.morphology.schemas import BodyPart, BodyShape, Build, Height, Morphology

HEIGHT_ADVICE: dict[Height, str] = {
    Height.PETITE: "Petite : allonge la silhouette avec des lignes verticales, des tailles hautes, du tonal haut/bas et des talons ou des chaussures qui prolongent la jambe ; évite les volumes excessifs et les longueurs qui écrasent.",
    Height.AVERAGE: "Taille moyenne : toutes les proportions sont possibles, joue sur l'équilibre des volumes.",
    Height.TALL: "Grande : les lignes longues, les manteaux, les pantalons larges et l'oversize sont de vrais atouts ; elle peut oser les volumes.",
}

BUILD_ADVICE: dict[Build, str] = {
    Build.SLIM: "Mince : apporte du volume, de la matière, des superpositions et marque la taille pour dessiner la silhouette.",
    Build.IN_SHAPE: "In shape (silhouette tonique) : adoucis avec de la fluidité et dessine la taille pour révéler une silhouette féminine.",
    Build.AVERAGE: "Gabarit moyen : aucune contrainte particulière, privilégie les coupes bien ajustées.",
    Build.CURVY: "Curvy : mise sur la taille marquée, les matières fluides qui tombent bien, les tailles hautes ; évite les coupes sans forme qui noient les courbes.",
}

SHAPE_ADVICE: dict[BodyShape, str] = {
    BodyShape.H: "Forme H (rectangle : épaules, taille et hanches de largeur proche) : crée des courbes avec ceinture, taille marquée et jeux de volumes.",
    BodyShape.X: "Forme X (sablier : épaules et hanches équilibrées, taille marquée) : souligne la taille avec des pièces ajustées, cintrées ou ceinturées.",
    BodyShape.A: "Forme A (poire : hanches plus larges que les épaules) : attire le regard vers le haut (épaules structurées, hauts clairs ou travaillés) et habille le bas de couleurs plus sombres.",
    BodyShape.V: "Forme V (triangle inversé : épaules plus larges que les hanches) : équilibre avec du volume en bas (pantalon large, jupe évasée) et adoucis les épaules.",
    BodyShape.O: "Forme O (pomme : rondeur centrée sur le ventre) : privilégie la fluidité, les lignes verticales, les vestes ouvertes et mets les jambes en valeur ; évite le moulant et les ceintures à la taille.",
    BodyShape.UNKNOWN: "Forme du corps non précisée : reste sur des coupes équilibrées et universellement flatteuses.",
}

PART_LABELS_FR: dict[BodyPart, str] = {
    BodyPart.WAIST: "la taille", BodyPart.LEGS: "les jambes", BodyPart.ARMS: "les bras", BodyPart.SHOULDERS: "les épaules",
    BodyPart.HIPS: "les hanches", BodyPart.BUST: "la poitrine", BodyPart.BELLY: "le ventre", BodyPart.THIGHS: "les cuisses",
}


def _parts(parts: list[BodyPart]) -> str:
    return ", ".join(PART_LABELS_FR[part] for part in parts)


def describe_morphology(morphology: Morphology | None) -> str:
    """Bloc de consignes pour le prompt ; chaîne vide si rien n'est renseigné."""
    if morphology is None or morphology.is_empty:
        return ""
    lines = ["Morphologie de la cliente (à respecter pour que chaque tenue la flatte) :"]
    if morphology.height:
        lines.append(f"- {HEIGHT_ADVICE[morphology.height]}")
    if morphology.build:
        lines.append(f"- {BUILD_ADVICE[morphology.build]}")
    if morphology.body_shape:
        lines.append(f"- {SHAPE_ADVICE[morphology.body_shape]}")
    if morphology.highlight:
        lines.append(f"- Elle souhaite mettre en valeur : {_parts(morphology.highlight)}. Choisis des pièces qui attirent le regard vers ces zones.")
    if morphology.downplay:
        lines.append(f"- Elle préfère ne pas accentuer : {_parts(morphology.downplay)}. Choisis des coupes qui les adoucissent, sans jamais les mentionner de façon appuyée.")
    return "\n".join(lines)

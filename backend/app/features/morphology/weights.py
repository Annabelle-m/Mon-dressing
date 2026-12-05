"""Ce qui flatte chaque morphologie : poids par caractéristique de coupe (positif = valorise, négatif = à éviter).

Les barèmes sont volontairement lisibles : ils traduisent les principes d'une styliste (équilibrer les volumes,
marquer la taille, allonger la silhouette) et se règlent ici, à un seul endroit.
"""
from app.features.morphology.schemas import BodyPart, BodyShape, Build, Height
from app.features.morphology.traits import Trait as T

Weights = dict[T, float]

HEIGHT_WEIGHTS: dict[Height, Weights] = {
    # Petite : allonger la silhouette, éviter ce qui écrase.
    Height.PETITE: {T.HIGH_RISE: 2.0, T.VERTICAL: 1.0, T.HEEL: 1.5, T.CROP: 0.5, T.LONG_LINE: -1.5, T.OVERSIZE: -1.5, T.VOLUME_BOTTOM: -0.5},
    # Grande : toutes les longueurs lui vont, les lignes longues sont un atout.
    Height.TALL: {T.LONG_LINE: 1.5, T.VOLUME_BOTTOM: 0.5, T.OVERSIZE: 0.5, T.SHORT_HEM: -0.3},
    Height.AVERAGE: {},
}

BUILD_WEIGHTS: dict[Build, Weights] = {
    # Mince : donner du volume et de la matière.
    Build.SLIM: {T.OVERSIZE: 0.5, T.VOLUME_BOTTOM: 0.5, T.LAYER_OPEN: 0.5, T.WAIST_DEFINING: 0.5},
    # In shape (athlétique) : adoucir et dessiner la taille.
    Build.IN_SHAPE: {T.FLUID: 1.0, T.WAIST_DEFINING: 1.0, T.STRUCTURED_SHOULDERS: -0.5},
    Build.AVERAGE: {},
    # Curvy : marquer la taille, de la fluidité, éviter le sac informe.
    Build.CURVY: {T.WAIST_DEFINING: 1.5, T.FLUID: 1.0, T.HIGH_RISE: 1.0, T.VERTICAL: 0.5, T.OVERSIZE: -1.0},
}

SHAPE_WEIGHTS: dict[BodyShape, Weights] = {
    # H (rectangle) : créer une taille et des courbes.
    BodyShape.H: {T.WAIST_DEFINING: 2.0, T.VOLUME_BOTTOM: 1.0, T.HIGH_RISE: 0.5, T.OVERSIZE: -1.0},
    # X (sablier) : suivre la taille, rester ajusté.
    BodyShape.X: {T.WAIST_DEFINING: 2.0, T.FITTED: 1.0, T.HIGH_RISE: 1.0, T.OVERSIZE: -1.5},
    # A (poire) : attirer le regard vers le haut, structurer les épaules.
    BodyShape.A: {T.STRUCTURED_SHOULDERS: 1.5, T.WAIST_DEFINING: 1.0, T.LAYER_OPEN: 0.5, T.CLINGY: -1.0, T.VOLUME_BOTTOM: -0.3},
    # V (triangle inversé) : équilibrer avec du volume en bas, adoucir les épaules.
    BodyShape.V: {T.VOLUME_BOTTOM: 2.0, T.FLUID: 0.5, T.WAIST_DEFINING: 0.5, T.STRUCTURED_SHOULDERS: -1.5},
    # O (pomme) : fluidité, lignes verticales, jambes en valeur.
    BodyShape.O: {T.FLUID: 1.5, T.LAYER_OPEN: 1.0, T.VERTICAL: 1.0, T.LEG_SHOWING: 1.0, T.CLINGY: -1.5, T.CROP: -1.5, T.WAIST_DEFINING: -1.0},
    BodyShape.UNKNOWN: {},
}

# Parties du corps à mettre en valeur.
HIGHLIGHT_WEIGHTS: dict[BodyPart, Weights] = {
    BodyPart.WAIST: {T.WAIST_DEFINING: 1.5, T.HIGH_RISE: 1.0, T.FITTED: 0.5},
    BodyPart.LEGS: {T.LEG_SHOWING: 1.5, T.HEEL: 1.0, T.SHORT_HEM: 0.5},
    BodyPart.ARMS: {T.BARE_ARMS: 1.5},
    BodyPart.SHOULDERS: {T.STRUCTURED_SHOULDERS: 1.5, T.BARE_ARMS: 0.5},
    BodyPart.HIPS: {T.HIGH_RISE: 1.0, T.FITTED: 0.5, T.WAIST_DEFINING: 0.5},
    BodyPart.BUST: {T.FITTED: 1.0, T.WAIST_DEFINING: 0.5},
    BodyPart.BELLY: {},
    BodyPart.THIGHS: {T.LEG_SHOWING: 1.0, T.FITTED: 0.5},
}

# Parties du corps à ne pas accentuer : on privilégie ce qui adoucit et on évite ce qui souligne.
DOWNPLAY_WEIGHTS: dict[BodyPart, Weights] = {
    BodyPart.WAIST: {T.WAIST_DEFINING: -1.5, T.CLINGY: -1.0, T.FLUID: 1.0, T.LAYER_OPEN: 0.5},
    BodyPart.LEGS: {T.LONG_LINE: 1.0, T.SHORT_HEM: -1.5, T.LEG_SHOWING: -1.5},
    BodyPart.ARMS: {T.BARE_ARMS: -1.5, T.LAYER_OPEN: 0.5},
    BodyPart.SHOULDERS: {T.STRUCTURED_SHOULDERS: -1.5, T.FLUID: 0.5},
    BodyPart.HIPS: {T.CLINGY: -1.5, T.VOLUME_BOTTOM: 0.5, T.LAYER_OPEN: 1.0, T.LONG_LINE: 0.5},
    BodyPart.BUST: {T.CLINGY: -1.0, T.FITTED: -0.5, T.FLUID: 1.0},
    BodyPart.BELLY: {T.CLINGY: -2.0, T.CROP: -2.0, T.FITTED: -1.0, T.FLUID: 1.5, T.LAYER_OPEN: 1.0, T.HIGH_RISE: 0.5, T.WAIST_DEFINING: -1.0},
    BodyPart.THIGHS: {T.CLINGY: -1.5, T.SHORT_HEM: -1.0, T.VOLUME_BOTTOM: 1.0, T.LONG_LINE: 1.0, T.VERTICAL: 0.5},
}

"""Messages d'erreur renvoyés par l'API (centralisés)."""


class Msg:
    UNAUTHORIZED = "Authentification requise."
    UNSUPPORTED_IMAGE = "Format d'image non supporté (jpeg, png ou webp)."
    IMAGE_TOO_LARGE = "Image trop lourde."
    AI_UNAVAILABLE = "Le service d'IA est momentanément indisponible."
    AI_NOT_CONFIGURED = "L'IA n'est pas encore activée (clé Gemini manquante)."
    AI_BAD_RESPONSE = "Réponse de l'IA inexploitable."
    GARMENT_NOT_RECOGNIZED = "Vêtement non reconnu sur la photo."
    NOT_ENOUGH_GARMENTS = "Il faut au moins un haut et un bas, ou une robe."
    NO_NEW_OUTFIT = "Je n'ai plus de nouvelle tenue à vous proposer avec ces pièces : ajoutez-en ou changez de saison."
    NOT_ENOUGH_FOR_SEASON = "Pas assez de pièces adaptées à cette saison (il faut un haut et un bas, ou une robe)."

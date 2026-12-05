"""Caractéristiques de coupe de chaque type de pièce, utilisées pour juger si elle flatte une morphologie."""
from enum import Enum

from app.core.constants import Subcategory as S


class Trait(str, Enum):
    FITTED = "fitted"                    # ajusté au corps
    CLINGY = "clingy"                    # moulant, épouse les formes
    CROP = "crop"                        # court, s'arrête à la taille ou au-dessus
    OVERSIZE = "oversize"                # ample, volume du haut
    WAIST_DEFINING = "waist_defining"    # marque ou souligne la taille
    HIGH_RISE = "high_rise"              # taille haute
    FLUID = "fluid"                      # tombé fluide qui glisse sur le corps
    STRUCTURED_SHOULDERS = "structured"  # épaules structurées, carrure
    VOLUME_BOTTOM = "volume_bottom"      # volume en bas : jambes larges, évasé, plissé
    LONG_LINE = "long_line"              # ligne longue qui allonge ou enveloppe
    VERTICAL = "vertical"                # ligne verticale continue
    LAYER_OPEN = "layer_open"            # pièce ouverte qui crée une ligne verticale
    SHORT_HEM = "short_hem"              # ourlet court
    LEG_SHOWING = "leg_showing"          # jambes découvertes
    BARE_ARMS = "bare_arms"              # bras découverts
    HEEL = "heel"                        # talon qui allonge la jambe


SUBCATEGORY_TRAITS: dict[S, frozenset[Trait]] = {
    S.TANK: frozenset({Trait.FITTED, Trait.BARE_ARMS}),
    S.BLOUSE: frozenset({Trait.FLUID}),
    S.BODYSUIT: frozenset({Trait.FITTED, Trait.CLINGY}),
    S.CROP_TOP: frozenset({Trait.CROP, Trait.FITTED}),
    S.SWEATER_WARM: frozenset({Trait.OVERSIZE}),
    S.TURTLENECK: frozenset({Trait.FITTED}),
    S.CARDIGAN: frozenset({Trait.LAYER_OPEN, Trait.FLUID}),
    S.SWEAT_HOODED: frozenset({Trait.OVERSIZE}),
    S.SWEAT_NO_HOOD: frozenset({Trait.OVERSIZE}),
    S.SWEAT_SPORT: frozenset({Trait.OVERSIZE}),
    S.SWEAT_ZIP: frozenset({Trait.OVERSIZE}),
    S.BLAZER: frozenset({Trait.STRUCTURED_SHOULDERS, Trait.LAYER_OPEN, Trait.WAIST_DEFINING}),
    S.LEATHER_JACKET: frozenset({Trait.STRUCTURED_SHOULDERS, Trait.CROP}),
    S.DENIM_JACKET: frozenset({Trait.CROP}),
    S.BOMBER: frozenset({Trait.CROP, Trait.OVERSIZE}),
    S.TAILORED_PANTS: frozenset({Trait.VERTICAL, Trait.HIGH_RISE}),
    S.WIDE_PANTS: frozenset({Trait.VOLUME_BOTTOM, Trait.LONG_LINE, Trait.HIGH_RISE}),
    S.STRAIGHT_PANTS: frozenset({Trait.VERTICAL}),
    S.CARGO: frozenset({Trait.VOLUME_BOTTOM, Trait.OVERSIZE}),
    S.JOGGER: frozenset({Trait.OVERSIZE}),
    S.LEGGINGS: frozenset({Trait.CLINGY, Trait.FITTED}),
    S.SKINNY_JEANS: frozenset({Trait.FITTED, Trait.CLINGY}),
    S.STRAIGHT_JEANS: frozenset({Trait.VERTICAL}),
    S.WIDE_JEANS: frozenset({Trait.VOLUME_BOTTOM, Trait.LONG_LINE}),
    S.MOM_JEANS: frozenset({Trait.HIGH_RISE}),
    S.FLARE_JEANS: frozenset({Trait.VOLUME_BOTTOM, Trait.LONG_LINE, Trait.VERTICAL}),
    S.DENIM_SHORTS: frozenset({Trait.SHORT_HEM, Trait.LEG_SHOWING}),
    S.CHIC_SHORTS: frozenset({Trait.SHORT_HEM, Trait.LEG_SHOWING, Trait.HIGH_RISE}),
    S.SPORT_SHORTS: frozenset({Trait.SHORT_HEM, Trait.LEG_SHOWING}),
    S.BERMUDA: frozenset({Trait.LEG_SHOWING}),
    S.MINI_SKIRT: frozenset({Trait.SHORT_HEM, Trait.LEG_SHOWING}),
    S.MIDI_SKIRT: frozenset({Trait.FLUID, Trait.VOLUME_BOTTOM}),
    S.LONG_SKIRT: frozenset({Trait.LONG_LINE, Trait.FLUID}),
    S.PLEATED_SKIRT: frozenset({Trait.VOLUME_BOTTOM, Trait.FLUID}),
    S.MINI_DRESS: frozenset({Trait.SHORT_HEM, Trait.LEG_SHOWING}),
    S.MIDI_DRESS: frozenset({Trait.FLUID, Trait.WAIST_DEFINING}),
    S.MAXI_DRESS: frozenset({Trait.LONG_LINE, Trait.FLUID}),
    S.EVENING_DRESS: frozenset({Trait.WAIST_DEFINING, Trait.BARE_ARMS, Trait.LONG_LINE}),
    S.SHIRT_DRESS: frozenset({Trait.WAIST_DEFINING, Trait.VERTICAL}),
    S.KNIT_DRESS: frozenset({Trait.CLINGY, Trait.FITTED}),
    S.LONG_COAT: frozenset({Trait.LONG_LINE, Trait.VERTICAL, Trait.LAYER_OPEN}),
    S.TRENCH: frozenset({Trait.LONG_LINE, Trait.WAIST_DEFINING, Trait.VERTICAL}),
    S.PUFFER: frozenset({Trait.OVERSIZE}),
    S.PARKA: frozenset({Trait.OVERSIZE}),
    S.BELT: frozenset({Trait.WAIST_DEFINING}),
    S.HEELS: frozenset({Trait.HEEL}),
    S.MULES: frozenset({Trait.HEEL}),
}


def traits_of(subcategory: S | None) -> frozenset[Trait]:
    return SUBCATEGORY_TRAITS.get(subcategory, frozenset()) if subcategory else frozenset()

/** Réglages du rendu « studio » : toute modification de l'aspect des photos se fait ici. */
export const STUDIO_WIDTH_PX = 840;
export const STUDIO_HEIGHT_PX = 1050;
export const STUDIO_PADDING_RATIO = 0.08;
export const STUDIO_BACKGROUND = '#ffffff';
export const STUDIO_JPEG_QUALITY = 0.92;

/** Pixels plus transparents que ce seuil : ignorés pour cadrer et mesurer le vêtement. */
export const CUTOUT_ALPHA_THRESHOLD = 24;
export const CUTOUT_OPAQUE_ALPHA = 200;

/** Éclaircissement doux : la luminosité est multipliée (couleurs inchangées), jamais au-delà de ce plafond. */
export const STUDIO_TARGET_LUMA = 235;
export const STUDIO_HIGHLIGHT_PERCENTILE = 0.98;
export const STUDIO_MAX_GAIN = 1.18;

/** Ombre de contact très légère sous le vêtement. */
export const STUDIO_SHADOW_OPACITY = 0.1;
export const STUDIO_SHADOW_HEIGHT_RATIO = 0.05;

/** Modèle de détourage exécuté dans le navigateur (la photo ne quitte pas le téléphone). */
/** Version la plus précise du modèle (plus lourde à télécharger la première fois). */
export const CUTOUT_MODEL = 'isnet';

/** Transparence du modèle : en dessous de LOW le pixel est supprimé, au-dessus de HIGH il est pleinement opaque. */
export const MASK_EDGE_LOW = 0.5;
export const MASK_EDGE_HIGH = 0.9;

import type { Garment } from './types';

/** Format attendu par l'API (sans image ni chemin de stockage). */
export const toApiGarment = (g: Garment) => ({
  id: g.id,
  name: g.name,
  category: g.category,
  subcategory: g.subcategory,
  colors: g.colors,
  formality: g.formality,
  seasons: g.seasons,
  occasions: g.occasions,
});

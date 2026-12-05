import type { GarmentCategory, Subcategory } from '@/core/constants/garment';

/** Ce que l'utilisatrice a choisi de ne plus voir dans l'application. */
export interface Visibility {
  categories: GarmentCategory[];
  subcategories: Subcategory[];
}

export const NOTHING_HIDDEN: Visibility = { categories: [], subcategories: [] };

export const hiddenCount = (visibility: Visibility): number => visibility.categories.length + visibility.subcategories.length;

/** Une pièce est masquée si sa catégorie ou sa sous-catégorie l'est. */
export const isGarmentHidden = (visibility: Visibility, category: GarmentCategory, subcategory: Subcategory | null): boolean =>
  visibility.categories.includes(category) || (subcategory !== null && visibility.subcategories.includes(subcategory));

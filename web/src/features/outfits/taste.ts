import { TASTE_HISTORY_MAX } from '@/core/constants/limits';
import type { Outfit } from './types';

/** Goûts envoyés à l'IA : compositions aimées (favoris) et refusées. */
export interface Taste {
  liked: string[][];
  disliked: string[][];
}

export function buildTaste(outfits: Outfit[], disliked: string[][]): Taste {
  return {
    liked: outfits.filter((outfit) => outfit.isFavorite).slice(0, TASTE_HISTORY_MAX).map((outfit) => outfit.garmentIds),
    disliked: disliked.slice(0, TASTE_HISTORY_MAX),
  };
}

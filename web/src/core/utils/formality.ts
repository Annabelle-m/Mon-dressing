import { OCCASION_FORMALITY, type Occasion } from '@/core/constants/garment';

/** Formalité moyenne des styles choisis ; garde la valeur d'origine si aucun style n'est coché. */
export function formalityFromOccasions(occasions: Occasion[], fallback: number): number {
  if (occasions.length === 0) return fallback;
  const total = occasions.reduce((sum, occasion) => sum + OCCASION_FORMALITY[occasion], 0);
  return Math.round(total / occasions.length);
}

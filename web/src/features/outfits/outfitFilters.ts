import { Season, type Occasion } from '@/core/constants/garment';
import { effectiveSeasons } from '@/core/utils/garmentSeasons';
import type { Garment } from '@/features/wardrobe/types';
import { resolveGarments } from './garmentLookup';
import type { Outfit } from './types';

/**
 * Style d'une tenue : celui choisi, sinon les styles partagés par la majorité
 * des pièces qui en déclarent.
 */
export function outfitOccasions(outfit: Outfit, garments: Garment[]): Occasion[] {
  if (outfit.occasion) return [outfit.occasion];
  const pieces = resolveGarments(outfit.garmentIds, garments).filter((g) => g.occasions.length > 0);
  const counts = new Map<Occasion, number>();
  for (const piece of pieces) for (const o of piece.occasions) counts.set(o, (counts.get(o) ?? 0) + 1);
  return [...counts].filter(([, count]) => count * 2 > pieces.length).map(([o]) => o);
}

/** Saison d'une tenue : celle choisie, sinon celles que toutes ses pièces acceptent. */
export function outfitSeasons(outfit: Outfit, garments: Garment[]): Season[] {
  if (outfit.season) return [outfit.season];
  const pieces = resolveGarments(outfit.garmentIds, garments);
  if (pieces.length === 0) return [];
  return Object.values(Season).filter((s) => pieces.every((p) => effectiveSeasons(p).includes(s)));
}

export function matchesFilters(outfit: Outfit, garments: Garment[], season: Season | null, occasion: Occasion | null): boolean {
  if (season && !outfitSeasons(outfit, garments).includes(season)) return false;
  if (occasion && !outfitOccasions(outfit, garments).includes(occasion)) return false;
  return true;
}

import { useMemo, useState } from 'react';
import type { Occasion, Season } from '@/core/constants/garment';
import type { Garment } from '@/features/wardrobe/types';
import { matchesFilters } from './outfitFilters';
import type { Outfit } from './types';

/** Filtres combinables par saison et par style. */
export function useOutfitFilter(outfits: Outfit[], garments: Garment[]) {
  const [season, setSeason] = useState<Season | null>(null);
  const [occasion, setOccasion] = useState<Occasion | null>(null);
  const visible = useMemo(() => outfits.filter((o) => matchesFilters(o, garments, season, occasion)), [outfits, garments, season, occasion]);
  return { season, occasion, setSeason, setOccasion, visible, isFiltering: season !== null || occasion !== null };
}

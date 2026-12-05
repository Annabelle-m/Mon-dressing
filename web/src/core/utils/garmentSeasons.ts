import { GarmentCategory, Season, Subcategory } from '@/core/constants/garment';

const ALL_SEASONS: readonly Season[] = Object.values(Season);

/** Saisons habituelles d'un type de pièce (mêmes règles que le backend). */
const DEFAULT_BY_SUBCATEGORY: Partial<Record<Subcategory, readonly Season[]>> = {
  tank: ['summer'],
  tshirt_short: ['summer', 'mid_season'],
  tshirt_long: ['mid_season', 'winter'],
  sandals: ['summer'],
  ballerinas: ['summer', 'mid_season'],
  boots: ['winter'],
  ankle_boots: ['mid_season', 'winter'],
  beanie: ['winter'],
};
const DEFAULT_BY_CATEGORY: Partial<Record<GarmentCategory, readonly Season[]>> = {
  sweater: ['mid_season', 'winter'],
  sweatshirt: ['mid_season', 'winter'],
  jacket: ['mid_season', 'winter'],
  coat: ['winter'],
  shorts: ['summer'],
};

interface SeasonSource {
  category: GarmentCategory;
  subcategory: Subcategory | null;
  seasons: Season[];
}

/** Saisons renseignées, sinon saisons habituelles du type de pièce. */
export function effectiveSeasons(garment: SeasonSource): readonly Season[] {
  if (garment.seasons.length > 0) return garment.seasons;
  return (garment.subcategory && DEFAULT_BY_SUBCATEGORY[garment.subcategory]) || DEFAULT_BY_CATEGORY[garment.category] || ALL_SEASONS;
}

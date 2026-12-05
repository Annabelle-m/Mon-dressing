import { GarmentCategory, Season, Subcategory } from '@/core/constants/garment';

const ALL_SEASONS: readonly Season[] = Object.values(Season);

/** Saisons habituelles d'un type de pièce (mêmes règles que le backend). */
const DEFAULT_BY_SUBCATEGORY: Partial<Record<Subcategory, readonly Season[]>> = {
  tank: ['summer'],
  tshirt_short: ['summer', 'spring', 'autumn'],
  tshirt_long: ['spring', 'autumn', 'winter'],
  blouse: ['summer', 'spring', 'autumn'],
  top: ['summer', 'spring', 'autumn'],
  polo: ['summer', 'spring', 'autumn'],
  crop_top: ['summer'],
  sweater_light: ['spring', 'autumn'],
  sweater_warm: ['winter'],
  turtleneck: ['spring', 'autumn', 'winter'],
  cardigan: ['spring', 'autumn', 'winter'],
  denim_jacket: ['summer', 'spring', 'autumn'],
  blazer: ['spring', 'autumn'],
  bomber: ['spring', 'autumn'],
  leather_jacket: ['spring', 'autumn'],
  trench: ['spring', 'autumn'],
  puffer: ['winter'],
  parka: ['winter'],
  knit_dress: ['spring', 'autumn', 'winter'],
  leggings: ['spring', 'autumn', 'winter'],
  scarf: ['winter'],
  gloves: ['winter'],
  beanie: ['winter'],
  hat: ['summer', 'spring', 'autumn'],
  sandals: ['summer'],
  ballerinas: ['summer', 'spring', 'autumn'],
  boots: ['winter'],
  ankle_boots: ['spring', 'autumn', 'winter'],
  espadrilles: ['summer'],
  mules: ['summer', 'spring', 'autumn'],
};
const DEFAULT_BY_CATEGORY: Partial<Record<GarmentCategory, readonly Season[]>> = {
  sweater: ['spring', 'autumn', 'winter'],
  sweatshirt: ['spring', 'autumn', 'winter'],
  jacket: ['spring', 'autumn', 'winter'],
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

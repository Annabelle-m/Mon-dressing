import { GarmentCategory, Season, Subcategory } from '@/core/constants/garment';

const ALL_SEASONS: readonly Season[] = Object.values(Season);

/** Saisons habituelles d'un type de pièce (mêmes règles que le backend). */
const DEFAULT_BY_SUBCATEGORY: Partial<Record<Subcategory, readonly Season[]>> = {
  tank: ['summer'],
  tshirt_short: ['summer', 'mid_season'],
  tshirt_long: ['mid_season', 'winter'],
  blouse: ['summer', 'mid_season'],
  top: ['summer', 'mid_season'],
  polo: ['summer', 'mid_season'],
  crop_top: ['summer'],
  sweater_light: ['mid_season'],
  sweater_warm: ['winter'],
  turtleneck: ['mid_season', 'winter'],
  cardigan: ['mid_season', 'winter'],
  denim_jacket: ['summer', 'mid_season'],
  blazer: ['mid_season'],
  bomber: ['mid_season'],
  leather_jacket: ['mid_season'],
  trench: ['mid_season'],
  puffer: ['winter'],
  parka: ['winter'],
  knit_dress: ['mid_season', 'winter'],
  leggings: ['mid_season', 'winter'],
  scarf: ['winter'],
  gloves: ['winter'],
  beanie: ['winter'],
  hat: ['summer', 'mid_season'],
  sandals: ['summer'],
  ballerinas: ['summer', 'mid_season'],
  boots: ['winter'],
  ankle_boots: ['mid_season', 'winter'],
  espadrilles: ['summer'],
  mules: ['summer', 'mid_season'],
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

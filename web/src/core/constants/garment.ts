export const GarmentCategory = {
  Top: 'top',
  Bottom: 'bottom',
  Dress: 'dress',
  Outerwear: 'outerwear',
  Shoes: 'shoes',
  Bag: 'bag',
} as const;
export type GarmentCategory = (typeof GarmentCategory)[keyof typeof GarmentCategory];

export const CATEGORY_LABELS: Record<GarmentCategory, string> = {
  top: 'Hauts',
  bottom: 'Bas',
  dress: 'Robes',
  outerwear: 'Vestes',
  shoes: 'Chaussures',
  bag: 'Sacs',
};

export const CATEGORY_ORDER = Object.values(GarmentCategory);

export const Season = { Summer: 'summer', MidSeason: 'mid_season', Winter: 'winter' } as const;
export type Season = (typeof Season)[keyof typeof Season];
export const SEASON_LABELS: Record<Season, string> = {
  summer: 'Été',
  mid_season: 'Mi-saison',
  winter: 'Hiver',
};

export const Occasion = {
  Work: 'work',
  City: 'city',
  Evening: 'evening',
  Casual: 'casual',
  Event: 'event',
} as const;
export type Occasion = (typeof Occasion)[keyof typeof Occasion];
export const OCCASION_LABELS: Record<Occasion, string> = {
  work: 'Bureau',
  city: 'Ville',
  evening: 'Soirée',
  casual: 'Décontracté',
  event: 'Événement',
};

export const FORMALITY_LEVELS = [1, 2, 3, 4, 5] as const;
export const FORMALITY_DEFAULT = 3;
export const FORMALITY_LABELS: Record<number, string> = {
  1: 'Très décontracté',
  2: 'Décontracté',
  3: 'Polyvalent',
  4: 'Habillé',
  5: 'Très habillé',
};

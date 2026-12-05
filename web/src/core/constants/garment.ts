export const GarmentCategory = {
  Tops: 'tops',
  Sweater: 'sweater',
  Sweatshirt: 'sweatshirt',
  Jacket: 'jacket',
  Pants: 'pants',
  Jeans: 'jeans',
  Shorts: 'shorts',
  Skirt: 'skirt',
  Dress: 'dress',
  Coat: 'coat',
  Accessories: 'accessories',
  Shoes: 'shoes',
} as const;
export type GarmentCategory = (typeof GarmentCategory)[keyof typeof GarmentCategory];

export const CATEGORY_LABELS: Record<GarmentCategory, string> = {
  tops: 'Tops',
  sweater: 'Pulls',
  sweatshirt: 'Sweats',
  jacket: 'Vestes',
  pants: 'Pantalons',
  jeans: 'Jeans',
  shorts: 'Shorts',
  skirt: 'Jupes',
  dress: 'Robes',
  coat: 'Manteaux',
  accessories: 'Accessoires',
  shoes: 'Chaussures',
};

export const CATEGORY_ORDER = Object.values(GarmentCategory);

export const Subcategory = {
  TshirtShort: 'tshirt_short',
  TshirtLong: 'tshirt_long',
  Tank: 'tank',
  Belt: 'belt',
  Beanie: 'beanie',
  Cap: 'cap',
  Glasses: 'glasses',
  Bag: 'bag',
  Earrings: 'earrings',
  Ring: 'ring',
  Necklace: 'necklace',
  Boots: 'boots',
  AnkleBoots: 'ankle_boots',
  Sneakers: 'sneakers',
  Ballerinas: 'ballerinas',
  Sandals: 'sandals',
  Heels: 'heels',
} as const;
export type Subcategory = (typeof Subcategory)[keyof typeof Subcategory];

export const SUBCATEGORY_LABELS: Record<Subcategory, string> = {
  tshirt_short: 'T-shirt manches courtes',
  tshirt_long: 'T-shirt manches longues',
  tank: 'Débardeur',
  belt: 'Ceinture',
  beanie: 'Bonnet',
  cap: 'Casquette',
  glasses: 'Lunettes',
  bag: 'Sac',
  earrings: "Boucles d'oreilles",
  ring: 'Bague',
  necklace: 'Collier',
  boots: 'Bottes',
  ankle_boots: 'Bottines',
  sneakers: 'Baskets',
  ballerinas: 'Ballerines',
  sandals: 'Sandales',
  heels: 'Escarpins',
};

/** Sous-catégories proposées pour chaque catégorie (les autres n'en ont pas). */
export const SUBCATEGORIES: Partial<Record<GarmentCategory, readonly Subcategory[]>> = {
  tops: ['tshirt_short', 'tshirt_long', 'tank'],
  accessories: ['belt', 'beanie', 'cap', 'glasses', 'bag', 'earrings', 'ring', 'necklace'],
  shoes: ['boots', 'ankle_boots', 'sneakers', 'ballerinas', 'sandals', 'heels'],
};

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

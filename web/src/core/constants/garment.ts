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

/** Couleurs proposées (mêmes noms que ceux reconnus par l'IA côté serveur). */
export const COLOR_OPTIONS: ReadonlyArray<{ value: string; label: string; hex: string }> = [
  { value: 'noir', label: 'Noir', hex: '#262626' },
  { value: 'blanc', label: 'Blanc', hex: '#FFFFFF' },
  { value: 'creme', label: 'Crème', hex: '#EDE2CC' },
  { value: 'beige', label: 'Beige', hex: '#D9C3A5' },
  { value: 'gris', label: 'Gris', hex: '#A7A7AD' },
  { value: 'marron', label: 'Marron', hex: '#7A4B2E' },
  { value: 'camel', label: 'Camel', hex: '#B98A5B' },
  { value: 'marine', label: 'Marine', hex: '#2B3A67' },
  { value: 'denim', label: 'Denim', hex: '#5C7BA6' },
  { value: 'kaki', label: 'Kaki', hex: '#8A8B5C' },
  { value: 'bleu', label: 'Bleu', hex: '#3B6FD4' },
  { value: 'vert', label: 'Vert', hex: '#3E8E5A' },
  { value: 'rouge', label: 'Rouge', hex: '#B3202E' },
  { value: 'bordeaux', label: 'Bordeaux', hex: '#6E1F2E' },
  { value: 'rose', label: 'Rose', hex: '#E8A9B8' },
  { value: 'jaune', label: 'Jaune', hex: '#E6C34A' },
  { value: 'orange', label: 'Orange', hex: '#E58A3A' },
  { value: 'violet', label: 'Violet', hex: '#7A4FA3' },
  { value: 'multicolore', label: 'Multicolore', hex: 'conic-gradient(#e0555f, #e6c34a, #3e8e5a, #3b6fd4, #7a4fa3, #e0555f)' },
];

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
  Beach: 'beach',
} as const;
export type Occasion = (typeof Occasion)[keyof typeof Occasion];
export const OCCASION_LABELS: Record<Occasion, string> = {
  work: 'Bureau',
  city: 'Ville',
  evening: 'Soirée',
  casual: 'Chill',
  event: 'Événement',
  beach: 'Plage',
};

/** Niveau de formalité déduit d'un style (utilisé par le scoring des tenues). */
export const OCCASION_FORMALITY: Record<Occasion, number> = {
  beach: 1,
  casual: 2,
  city: 3,
  work: 4,
  evening: 4,
  event: 5,
};

export const FORMALITY_DEFAULT = 3;

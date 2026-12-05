import { LABELS } from './texts';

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

export const CATEGORY_LABELS: Record<GarmentCategory, string> = LABELS.category;

export const CATEGORY_ORDER = Object.values(GarmentCategory);

export const Subcategory = {
  TshirtShort: 'tshirt_short',
  TshirtLong: 'tshirt_long',
  Tank: 'tank',
  Blouse: 'blouse',
  Top: 'top',
  Shirt: 'shirt',
  Polo: 'polo',
  Bodysuit: 'bodysuit',
  CropTop: 'crop_top',
  SweaterLight: 'sweater_light',
  SweaterWarm: 'sweater_warm',
  Turtleneck: 'turtleneck',
  Cardigan: 'cardigan',
  SweatHooded: 'sweat_hooded',
  SweatNoHood: 'sweat_no_hood',
  SweatSport: 'sweat_sport',
  SweatZip: 'sweat_zip',
  Blazer: 'blazer',
  LeatherJacket: 'leather_jacket',
  DenimJacket: 'denim_jacket',
  Bomber: 'bomber',
  TailoredPants: 'tailored_pants',
  WidePants: 'wide_pants',
  StraightPants: 'straight_pants',
  Cargo: 'cargo',
  Jogger: 'jogger',
  Leggings: 'leggings',
  SkinnyJeans: 'skinny_jeans',
  StraightJeans: 'straight_jeans',
  WideJeans: 'wide_jeans',
  MomJeans: 'mom_jeans',
  FlareJeans: 'flare_jeans',
  DenimShorts: 'denim_shorts',
  ChicShorts: 'chic_shorts',
  SportShorts: 'sport_shorts',
  Bermuda: 'bermuda',
  MiniSkirt: 'mini_skirt',
  MidiSkirt: 'midi_skirt',
  LongSkirt: 'long_skirt',
  PleatedSkirt: 'pleated_skirt',
  MiniDress: 'mini_dress',
  MidiDress: 'midi_dress',
  MaxiDress: 'maxi_dress',
  EveningDress: 'evening_dress',
  ShirtDress: 'shirt_dress',
  KnitDress: 'knit_dress',
  LongCoat: 'long_coat',
  Trench: 'trench',
  Puffer: 'puffer',
  Parka: 'parka',
  Belt: 'belt',
  Beanie: 'beanie',
  Cap: 'cap',
  Glasses: 'glasses',
  Bag: 'bag',
  Earrings: 'earrings',
  Ring: 'ring',
  Necklace: 'necklace',
  Scarf: 'scarf',
  Gloves: 'gloves',
  Hat: 'hat',
  Watch: 'watch',
  Bracelet: 'bracelet',
  HairAccessory: 'hair_accessory',
  Boots: 'boots',
  AnkleBoots: 'ankle_boots',
  Sneakers: 'sneakers',
  Ballerinas: 'ballerinas',
  Sandals: 'sandals',
  Heels: 'heels',
  Loafers: 'loafers',
  Mules: 'mules',
  Derbies: 'derbies',
  Espadrilles: 'espadrilles',
} as const;
export type Subcategory = (typeof Subcategory)[keyof typeof Subcategory];

export const SUBCATEGORY_LABELS: Record<Subcategory, string> = LABELS.subcategory;

/** Sous-catégories proposées pour chaque catégorie. */
export const SUBCATEGORIES: Partial<Record<GarmentCategory, readonly Subcategory[]>> = {
  tops: ['tshirt_short', 'tshirt_long', 'tank', 'blouse', 'top', 'shirt', 'polo', 'bodysuit', 'crop_top'],
  sweater: ['sweater_light', 'sweater_warm', 'turtleneck', 'cardigan'],
  sweatshirt: ['sweat_hooded', 'sweat_no_hood', 'sweat_sport', 'sweat_zip'],
  jacket: ['blazer', 'leather_jacket', 'denim_jacket', 'bomber'],
  pants: ['tailored_pants', 'wide_pants', 'straight_pants', 'cargo', 'jogger', 'leggings'],
  jeans: ['skinny_jeans', 'straight_jeans', 'wide_jeans', 'mom_jeans', 'flare_jeans'],
  shorts: ['denim_shorts', 'chic_shorts', 'sport_shorts', 'bermuda'],
  skirt: ['mini_skirt', 'midi_skirt', 'long_skirt', 'pleated_skirt'],
  dress: ['mini_dress', 'midi_dress', 'maxi_dress', 'evening_dress', 'shirt_dress', 'knit_dress'],
  coat: ['long_coat', 'trench', 'puffer', 'parka'],
  accessories: ['belt', 'beanie', 'cap', 'glasses', 'bag', 'earrings', 'ring', 'necklace', 'scarf', 'gloves', 'hat', 'watch', 'bracelet', 'hair_accessory'],
  shoes: ['boots', 'ankle_boots', 'sneakers', 'ballerinas', 'sandals', 'heels', 'loafers', 'mules', 'derbies', 'espadrilles'],
};

/** Couleurs proposées (mêmes noms que ceux reconnus par l'IA côté serveur). */
export const COLOR_OPTIONS: ReadonlyArray<{ value: string; label: string; hex: string }> = [
  { value: 'noir', label: LABELS.color.noir, hex: '#262626' },
  { value: 'blanc', label: LABELS.color.blanc, hex: '#FFFFFF' },
  { value: 'creme', label: LABELS.color.creme, hex: '#EDE2CC' },
  { value: 'beige', label: LABELS.color.beige, hex: '#D9C3A5' },
  { value: 'gris', label: LABELS.color.gris, hex: '#A7A7AD' },
  { value: 'marron', label: LABELS.color.marron, hex: '#7A4B2E' },
  { value: 'camel', label: LABELS.color.camel, hex: '#B98A5B' },
  { value: 'marine', label: LABELS.color.marine, hex: '#2B3A67' },
  { value: 'denim', label: LABELS.color.denim, hex: '#5C7BA6' },
  { value: 'kaki', label: LABELS.color.kaki, hex: '#8A8B5C' },
  { value: 'bleu', label: LABELS.color.bleu, hex: '#3B6FD4' },
  { value: 'vert', label: LABELS.color.vert, hex: '#3E8E5A' },
  { value: 'rouge', label: LABELS.color.rouge, hex: '#B3202E' },
  { value: 'bordeaux', label: LABELS.color.bordeaux, hex: '#6E1F2E' },
  { value: 'rose', label: LABELS.color.rose, hex: '#E8A9B8' },
  { value: 'jaune', label: LABELS.color.jaune, hex: '#E6C34A' },
  { value: 'orange', label: LABELS.color.orange, hex: '#E58A3A' },
  { value: 'violet', label: LABELS.color.violet, hex: '#7A4FA3' },
  { value: 'multicolore', label: LABELS.color.multicolore, hex: 'conic-gradient(#e0555f, #e6c34a, #3e8e5a, #3b6fd4, #7a4fa3, #e0555f)' },
];

export const Season = { Spring: 'spring', Summer: 'summer', Autumn: 'autumn', Winter: 'winter' } as const;
export type Season = (typeof Season)[keyof typeof Season];
export const SEASON_LABELS: Record<Season, string> = LABELS.season;

export const Occasion = {
  Work: 'work',
  City: 'city',
  Evening: 'evening',
  Casual: 'casual',
  Event: 'event',
  Beach: 'beach',
} as const;
export type Occasion = (typeof Occasion)[keyof typeof Occasion];
export const OCCASION_LABELS: Record<Occasion, string> = LABELS.occasion;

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

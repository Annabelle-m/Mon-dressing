import { Occasion, Season } from '@/core/constants/garment';
import type { DemoGarment } from './demoGarments';

const WINTER_SEASONS = [Season.Autumn, Season.Winter];
const CITY_OCCASIONS = [Occasion.City, Occasion.Casual];
const SIZE_M = 'M';

/** Pièces de démo avec de vraies photos détourées (dossier public/demo). */
export const DEMO_PHOTO_GARMENTS: DemoGarment[] = [
  { name: 'Veste aviateur mouton', brand: 'Sézane', size: SIZE_M, category: 'jacket', subcategory: 'bomber', colors: ['creme', 'marron'], formality: 3, seasons: [Season.Winter], occasions: CITY_OCCASIONS, imagePath: '/demo/manteau-mouton.png' },
  { name: 'Pull col roulé court', brand: 'Maje', size: SIZE_M, category: 'sweater', subcategory: 'sweater_warm', colors: ['marron'], formality: 3, seasons: WINTER_SEASONS, occasions: [Occasion.City, Occasion.Work], imagePath: '/demo/pull-col-roule.png' },
  { name: 'Jean large délavé', brand: 'Levi’s', size: SIZE_M, category: 'jeans', subcategory: 'wide_jeans', colors: ['bleu'], formality: 2, seasons: [Season.Spring, Season.Autumn, Season.Winter, Season.Summer], occasions: CITY_OCCASIONS, imagePath: '/demo/jean-large.png' },
  { name: 'Écharpe en laine', brand: 'Arket', size: SIZE_M, category: 'accessories', subcategory: 'scarf', colors: ['marron'], formality: 2, seasons: [Season.Winter], occasions: CITY_OCCASIONS, imagePath: '/demo/echarpe.png' },
  { name: 'Bonnet côtelé', brand: 'Acne Studios', size: SIZE_M, category: 'accessories', subcategory: 'beanie', colors: ['creme'], formality: 1, seasons: [Season.Winter], occasions: [Occasion.Casual], imagePath: '/demo/bonnet.png' },
  { name: 'Gants en laine', brand: 'Arket', size: SIZE_M, category: 'accessories', subcategory: 'gloves', colors: ['marron'], formality: 2, seasons: [Season.Winter], occasions: CITY_OCCASIONS, imagePath: '/demo/gants.png' },
  { name: 'Lunettes ovales', brand: 'Ray-Ban', size: SIZE_M, category: 'accessories', subcategory: 'glasses', colors: ['marron'], formality: 2, seasons: [Season.Spring, Season.Summer, Season.Autumn], occasions: CITY_OCCASIONS, imagePath: '/demo/lunettes.png' },
  { name: 'Sac baguette cuir', brand: 'Mango', size: SIZE_M, category: 'accessories', subcategory: 'bag', colors: ['marron'], formality: 3, seasons: [], occasions: [Occasion.City, Occasion.Work, Occasion.Evening], imagePath: '/demo/sac.png' },
  { name: 'Bottines chelsea', brand: 'Bocage', size: '38', category: 'shoes', subcategory: 'ankle_boots', colors: ['marron'], formality: 3, seasons: WINTER_SEASONS, occasions: [Occasion.City, Occasion.Work], imagePath: '/demo/bottines.png' },
];

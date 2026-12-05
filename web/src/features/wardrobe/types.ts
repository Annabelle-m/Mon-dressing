import type { GarmentCategory, Occasion, Season, Subcategory } from '@/core/constants/garment';

export interface Garment {
  id: string;
  name: string;
  category: GarmentCategory;
  subcategory: Subcategory | null;
  colors: string[];
  formality: number;
  seasons: Season[];
  occasions: Occasion[];
  imagePath: string;
  imageUrl: string;
}

export type NewGarment = Omit<Garment, 'id' | 'imagePath' | 'imageUrl'>;

export interface GarmentRow {
  id: string;
  name: string;
  category: GarmentCategory;
  subcategory: Subcategory | null;
  colors: string[];
  formality: number;
  seasons: Season[];
  occasions: Occasion[];
  image_path: string;
}

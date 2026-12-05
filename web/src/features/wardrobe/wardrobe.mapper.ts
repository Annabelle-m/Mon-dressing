import type { Garment, GarmentRow } from './types';

export const toGarment = (row: GarmentRow, imageUrl: string): Garment => ({
  id: row.id,
  name: row.name,
  category: row.category,
  colors: row.colors,
  formality: row.formality,
  seasons: row.seasons,
  occasions: row.occasions,
  imagePath: row.image_path,
  imageUrl,
});

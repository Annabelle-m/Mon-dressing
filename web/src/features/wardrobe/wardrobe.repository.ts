import { supabase } from '@/core/api/supabaseClient';
import { removeImage, signImagePaths, uploadGarmentImage } from '@/core/api/storage';
import { toGarment } from './wardrobe.mapper';
import type { Garment, GarmentRow, NewGarment } from './types';

const TABLE = 'garments';

export async function fetchGarments(): Promise<Garment[]> {
  const { data, error } = await supabase.from(TABLE).select('*').order('created_at', { ascending: false });
  if (error) throw error;
  const rows = (data ?? []) as GarmentRow[];
  const urls = await signImagePaths(rows.map((row) => row.image_path));
  return rows.map((row) => toGarment(row, urls[row.image_path] ?? ''));
}

export async function createGarment(userId: string, garment: NewGarment, image: Blob): Promise<void> {
  const imagePath = await uploadGarmentImage(userId, image);
  const { error } = await supabase.from(TABLE).insert({
    name: garment.name,
    category: garment.category,
    subcategory: garment.subcategory,
    colors: garment.colors,
    formality: garment.formality,
    seasons: garment.seasons,
    occasions: garment.occasions,
    image_path: imagePath,
  });
  if (error) {
    await removeImage(imagePath);
    throw error;
  }
}

export async function deleteGarment(garment: Garment): Promise<void> {
  const { error } = await supabase.from(TABLE).delete().eq('id', garment.id);
  if (error) throw error;
  await removeImage(garment.imagePath);
}

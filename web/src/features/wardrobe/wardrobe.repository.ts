import { supabase } from '@/core/api/supabaseClient';
import { removeImage, signImagePaths, uploadGarmentImage } from '@/core/api/storage';
import { DEMO_IMAGE_PREFIX } from '@/core/constants/limits';
import { DEMO_GARMENTS } from './demoGarments';
import { DEMO_PHOTO_GARMENTS } from './demoPhotoGarments';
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

const toRow = (garment: NewGarment) => ({
  name: garment.name,
  brand: garment.brand,
  size: garment.size,
  is_active: garment.isActive,
  category: garment.category,
  subcategory: garment.subcategory,
  colors: garment.colors,
  formality: garment.formality,
  seasons: garment.seasons,
  occasions: garment.occasions,
});

export async function createGarment(userId: string, garment: NewGarment, image: Blob): Promise<void> {
  const imagePath = await uploadGarmentImage(userId, image);
  const { error } = await supabase.from(TABLE).insert({ ...toRow(garment), image_path: imagePath });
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

export async function updateGarment(id: string, garment: NewGarment): Promise<void> {
  const { error } = await supabase.from(TABLE).update(toRow(garment)).eq('id', id);
  if (error) throw error;
}

export async function setGarmentActive(id: string, isActive: boolean): Promise<void> {
  const { error } = await supabase.from(TABLE).update({ is_active: isActive }).eq('id', id);
  if (error) throw error;
}

export async function insertDemoGarments(): Promise<void> {
  const rows = [...DEMO_PHOTO_GARMENTS, ...DEMO_GARMENTS].map(({ imagePath, ...garment }) => ({ ...toRow({ ...garment, isActive: true }), image_path: imagePath }));
  const { error } = await supabase.from(TABLE).insert(rows);
  if (error) throw error;
}

export async function deleteDemoGarments(): Promise<void> {
  const { error } = await supabase.from(TABLE).delete().like('image_path', `${DEMO_IMAGE_PREFIX}%`);
  if (error) throw error;
}

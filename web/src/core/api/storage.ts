import { IMAGE_EXTENSION, IMAGE_MIME_JPEG, SIGNED_URL_TTL_SECONDS, STORAGE_BUCKET } from '@/core/constants/limits';
import { supabase } from '@/core/api/supabaseClient';

/** Seuls les chemins relatifs vont dans le stockage privé ; une URL ou un chemin absolu est utilisé tel quel. */
export const isStoredImage = (path: string): boolean => !path.startsWith('/') && !path.startsWith('http') && !path.startsWith('data:');

const bucket = () => supabase.storage.from(STORAGE_BUCKET);

export async function uploadGarmentImage(userId: string, image: Blob): Promise<string> {
  const path = `${userId}/${crypto.randomUUID()}.${IMAGE_EXTENSION}`;
  const { error } = await bucket().upload(path, image, { contentType: IMAGE_MIME_JPEG });
  if (error) throw error;
  return path;
}

export async function signImagePaths(paths: string[]): Promise<Record<string, string>> {
  const urls: Record<string, string> = {};
  for (const path of paths) if (!isStoredImage(path)) urls[path] = path;
  const stored = paths.filter(isStoredImage);
  if (stored.length === 0) return urls;
  const { data, error } = await bucket().createSignedUrls(stored, SIGNED_URL_TTL_SECONDS);
  if (error) throw error;
  for (const item of data ?? []) {
    if (item.path && item.signedUrl) urls[item.path] = item.signedUrl;
  }
  return urls;
}

export async function removeImage(path: string): Promise<void> {
  if (!isStoredImage(path)) return;
  const { error } = await bucket().remove([path]);
  if (error) throw error;
}

/** Supprime plusieurs photos d'un coup (les URL et chemins absolus sont ignorés). */
export async function removeImages(paths: string[]): Promise<void> {
  const stored = paths.filter(isStoredImage);
  if (stored.length === 0) return;
  const { error } = await bucket().remove(stored);
  if (error) throw error;
}

import { IMAGE_EXTENSION, IMAGE_MIME_JPEG, SIGNED_URL_TTL_SECONDS, STORAGE_BUCKET } from '@/core/constants/limits';
import { supabase } from '@/core/api/supabaseClient';

const bucket = () => supabase.storage.from(STORAGE_BUCKET);

export async function uploadGarmentImage(userId: string, image: Blob): Promise<string> {
  const path = `${userId}/${crypto.randomUUID()}.${IMAGE_EXTENSION}`;
  const { error } = await bucket().upload(path, image, { contentType: IMAGE_MIME_JPEG });
  if (error) throw error;
  return path;
}

export async function signImagePaths(paths: string[]): Promise<Record<string, string>> {
  if (paths.length === 0) return {};
  const { data, error } = await bucket().createSignedUrls(paths, SIGNED_URL_TTL_SECONDS);
  if (error) throw error;
  const urls: Record<string, string> = {};
  for (const item of data ?? []) {
    if (item.path && item.signedUrl) urls[item.path] = item.signedUrl;
  }
  return urls;
}

export async function removeImage(path: string): Promise<void> {
  const { error } = await bucket().remove([path]);
  if (error) throw error;
}

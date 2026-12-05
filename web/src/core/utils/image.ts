import { IMAGE_JPEG_QUALITY, IMAGE_MAX_SIZE_PX, IMAGE_MIME_JPEG } from '@/core/constants/limits';

/** Réduit et compresse une photo (économise le stockage gratuit et le quota IA). */
export async function resizeImage(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, IMAGE_MAX_SIZE_PX / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);

  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas indisponible');
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Compression impossible'))), IMAGE_MIME_JPEG, IMAGE_JPEG_QUALITY),
  );
}

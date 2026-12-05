import { CUTOUT_MODEL } from '@/core/constants/photoStudio';

/** Retire l'arrière-plan dans le navigateur. La bibliothèque (lourde) n'est chargée qu'à la demande. */
export async function cutOutGarment(image: Blob): Promise<Blob> {
  const { default: removeBackground } = await import('@imgly/background-removal');
  return removeBackground(image, { model: CUTOUT_MODEL, output: { format: 'image/png' } });
}

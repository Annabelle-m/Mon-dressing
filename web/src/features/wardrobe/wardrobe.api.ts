import { apiPost } from '@/core/api/apiClient';
import type { NewGarment } from './types';

export function analyzeGarment(image: Blob): Promise<NewGarment> {
  const form = new FormData();
  form.append('file', image, 'garment.jpg');
  return apiPost<NewGarment>('/garments/analyze', form);
}

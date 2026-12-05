import { apiPost } from '@/core/api/apiClient';
import type { NewGarment } from './types';

/** Champs déduits de la photo par l'IA (marque, taille et statut restent à saisir). */
export type GarmentAnalysis = Omit<NewGarment, 'brand' | 'size' | 'isActive'>;

export function analyzeGarment(image: Blob): Promise<GarmentAnalysis> {
  const form = new FormData();
  form.append('file', image, 'garment.jpg');
  return apiPost<GarmentAnalysis>('/garments/analyze', form);
}

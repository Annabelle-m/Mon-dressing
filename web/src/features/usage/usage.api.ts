import { apiPost } from '@/core/api/apiClient';
import { toApiGarment } from '@/features/wardrobe/apiGarment';
import type { Garment } from '@/features/wardrobe/types';
import type { Taste } from '@/features/outfits/taste';
import type { GarmentUsage, GarmentUsageDto } from './types';

/** Demande au serveur le comptage favoris / refus de chaque pièce (c'est lui qui décide du statut). */
export async function fetchGarmentUsage(garments: Garment[], { liked, disliked }: Taste): Promise<GarmentUsage[]> {
  const result = await apiPost<{ usage: GarmentUsageDto[] }>('/usage', { garments: garments.map(toApiGarment), liked, disliked });
  return result.usage.map((dto) => ({
    garmentId: dto.garment_id,
    favoriteCount: dto.favorite_count,
    dislikeCount: dto.dislike_count,
    status: dto.status,
  }));
}

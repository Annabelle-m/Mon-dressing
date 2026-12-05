import { apiPost } from '@/core/api/apiClient';
import { GENERATED_OUTFITS_COUNT } from '@/core/constants/limits';
import type { Occasion, Season } from '@/core/constants/garment';
import { toApiGarment } from '@/features/wardrobe/apiGarment';
import type { Garment } from '@/features/wardrobe/types';
import type { GeneratedOutfitDto, OutfitDraft } from './types';

interface GenerateParams {
  garments: Garment[];
  occasion: Occasion | null;
  season: Season | null;
}

export async function generateOutfits({ garments, occasion, season }: GenerateParams): Promise<OutfitDraft[]> {
  const result = await apiPost<GeneratedOutfitDto[]>('/outfits/generate', {
    garments: garments.map(toApiGarment),
    occasion,
    season,
    count: GENERATED_OUTFITS_COUNT,
  });
  return result.map((dto) => ({
    title: dto.title,
    description: dto.description,
    garmentIds: dto.garment_ids,
    score: dto.score,
    occasion,
    season,
    source: 'ai',
  }));
}

import { apiPost } from '@/core/api/apiClient';
import { GENERATED_OUTFITS_COUNT } from '@/core/constants/limits';
import type { Occasion, Season } from '@/core/constants/garment';
import { toApiGarment } from '@/features/wardrobe/apiGarment';
import type { Garment } from '@/features/wardrobe/types';
import { CURRENT_LANGUAGE } from '@/core/i18n/current';
import { toDto } from '@/features/morphology/morphology.mapper';
import type { Morphology } from '@/features/morphology/types';
import type { Taste } from './taste';
import type { GeneratedOutfitDto, OutfitDraft } from './types';

interface GenerateParams extends Taste {
  garments: Garment[];
  occasion: Occasion | null;
  season: Season | null;
  morphology?: Morphology;
  /** Pièce imposée dans toutes les tenues générées. */
  focusId?: string | null;
}

export async function generateOutfits({ garments, occasion, season, liked, disliked, morphology, focusId }: GenerateParams): Promise<OutfitDraft[]> {
  const result = await apiPost<GeneratedOutfitDto[]>('/outfits/generate', {
    garments: garments.map(toApiGarment),
    occasion,
    season,
    count: GENERATED_OUTFITS_COUNT,
    liked,
    disliked,
    morphology: morphology ? toDto(morphology) : null,
    language: CURRENT_LANGUAGE,
    focus_id: focusId ?? null,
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

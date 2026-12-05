import { apiPost } from '@/core/api/apiClient';
import { toApiGarment } from '@/features/wardrobe/apiGarment';
import { CURRENT_LANGUAGE } from '@/core/i18n/current';
import { toDto } from '@/features/morphology/morphology.mapper';
import type { Morphology } from '@/features/morphology/types';
import type { Taste } from '@/features/outfits/taste';
import type { Garment } from '@/features/wardrobe/types';
import type { ChatMessage, ChatResponseDto } from './types';

export const HISTORY_LIMIT = 10;

interface AskParams extends Taste {
  message: string;
  garments: Garment[];
  history: ChatMessage[];
  morphology?: Morphology;
}

export function askStylist({ message, garments, history, morphology, liked, disliked }: AskParams): Promise<ChatResponseDto> {
  return apiPost<ChatResponseDto>('/stylist/chat', {
    message,
    garments: garments.map(toApiGarment),
    history: history.slice(-HISTORY_LIMIT).map(({ role, content }) => ({ role, content })),
    liked,
    disliked,
    morphology: morphology ? toDto(morphology) : null,
    language: CURRENT_LANGUAGE,
  });
}

import { apiPost } from '@/core/api/apiClient';
import { toApiGarment } from '@/features/wardrobe/apiGarment';
import type { Garment } from '@/features/wardrobe/types';
import type { ChatMessage, ChatResponseDto } from './types';

export const HISTORY_LIMIT = 10;

export function askStylist(message: string, garments: Garment[], history: ChatMessage[]): Promise<ChatResponseDto> {
  return apiPost<ChatResponseDto>('/stylist/chat', {
    message,
    garments: garments.map(toApiGarment),
    history: history.slice(-HISTORY_LIMIT).map(({ role, content }) => ({ role, content })),
  });
}

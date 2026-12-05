export type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  role: ChatRole;
  content: string;
  garmentIds: string[];
}

export interface ChatResponseDto {
  reply: string;
  garment_ids: string[];
}

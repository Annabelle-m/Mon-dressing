import type { GarmentCategory, Subcategory } from '@/core/constants/garment';

export type ChatRole = 'user' | 'assistant';

/** Tenue proposée dans le chat (composée par le moteur de l'app à partir du dressing). */
export interface ChatOutfit {
  garmentIds: string[];
  score: number;
}

/** Pièce évoquée par l'utilisatrice, à compléter avec une photo dans le formulaire d'ajout. */
export interface GarmentDraft {
  name: string;
  category: GarmentCategory;
  subcategory: Subcategory | null;
  colors: string[];
}

export interface ChatMessage {
  role: ChatRole;
  content: string;
  garmentIds: string[];
  outfits: ChatOutfit[];
  garmentDraft: GarmentDraft | null;
}

export interface ChatResponseDto {
  reply: string;
  garment_ids: string[];
  outfits: { garment_ids: string[]; score: number }[];
  garment_draft: GarmentDraft | null;
}

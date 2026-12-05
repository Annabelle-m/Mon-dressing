import type { Occasion, Season } from '@/core/constants/garment';

export type OutfitSource = 'ai' | 'manual';

export interface OutfitDraft {
  title: string;
  description: string;
  garmentIds: string[];
  occasion: Occasion | null;
  season: Season | null;
  score: number | null;
  source: OutfitSource;
}

export interface Outfit extends OutfitDraft {
  id: string;
  isFavorite: boolean;
}

export interface OutfitRow {
  id: string;
  title: string;
  description: string;
  garment_ids: string[];
  occasion: Occasion | null;
  season: Season | null;
  score: number | null;
  is_favorite: boolean;
  source: OutfitSource;
}

export interface GeneratedOutfitDto {
  garment_ids: string[];
  score: number;
  title: string;
  description: string;
}

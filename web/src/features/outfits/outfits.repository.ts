import { supabase } from '@/core/api/supabaseClient';
import type { Outfit, OutfitDraft, OutfitRow } from './types';

const TABLE = 'outfits';

const toOutfit = (row: OutfitRow): Outfit => ({
  id: row.id,
  title: row.title,
  description: row.description,
  garmentIds: row.garment_ids,
  occasion: row.occasion,
  season: row.season,
  score: row.score,
  source: row.source,
  isFavorite: row.is_favorite,
});

export async function fetchOutfits(): Promise<Outfit[]> {
  const { data, error } = await supabase.from(TABLE).select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return ((data ?? []) as OutfitRow[]).map(toOutfit);
}

export async function saveOutfit(draft: OutfitDraft, isFavorite: boolean): Promise<void> {
  const { error } = await supabase.from(TABLE).insert({
    title: draft.title,
    description: draft.description,
    garment_ids: draft.garmentIds,
    occasion: draft.occasion,
    season: draft.season,
    score: draft.score,
    source: draft.source,
    is_favorite: isFavorite,
  });
  if (error) throw error;
}

export async function setFavorite(id: string, isFavorite: boolean): Promise<void> {
  const { error } = await supabase.from(TABLE).update({ is_favorite: isFavorite }).eq('id', id);
  if (error) throw error;
}

export async function renameOutfit(id: string, title: string): Promise<void> {
  const { error } = await supabase.from(TABLE).update({ title }).eq('id', id);
  if (error) throw error;
}

export async function updateOutfitMeta(id: string, meta: Pick<OutfitDraft, 'season' | 'occasion'>): Promise<void> {
  const { error } = await supabase.from(TABLE).update(meta).eq('id', id);
  if (error) throw error;
}

export async function deleteOutfit(id: string): Promise<void> {
  const { error } = await supabase.from(TABLE).delete().eq('id', id);
  if (error) throw error;
}

import { supabase } from '@/core/api/supabaseClient';
import { TASTE_HISTORY_MAX } from '@/core/constants/limits';

const TABLE = 'disliked_outfits';

/** Compositions (listes d'identifiants de pièces) des tenues refusées, les plus récentes d'abord. */
export async function fetchDislikedOutfits(): Promise<string[][]> {
  const { data, error } = await supabase.from(TABLE).select('garment_ids').order('created_at', { ascending: false }).limit(TASTE_HISTORY_MAX);
  if (error) throw error;
  return (data ?? []).map((row) => row.garment_ids as string[]);
}

export async function saveDislikedOutfit(garmentIds: string[]): Promise<void> {
  const { error } = await supabase.from(TABLE).insert({ garment_ids: garmentIds });
  if (error) throw error;
}

/** Annule un refus (clic par erreur) : supprime les refus portant exactement cette composition. */
export async function deleteDislikedOutfit(garmentIds: string[]): Promise<void> {
  const { error } = await supabase.from(TABLE).delete().contains('garment_ids', garmentIds).containedBy('garment_ids', garmentIds);
  if (error) throw error;
}

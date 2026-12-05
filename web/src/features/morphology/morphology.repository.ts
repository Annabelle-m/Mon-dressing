import { supabase } from '@/core/api/supabaseClient';
import { fromRow, toRow } from './morphology.mapper';
import type { Morphology, MorphologyRow } from './types';

const TABLE = 'style_profiles';

export async function fetchMorphology(): Promise<Morphology> {
  const { data, error } = await supabase.from(TABLE).select('*').maybeSingle();
  if (error) throw error;
  return fromRow(data as MorphologyRow | null);
}

export async function saveMorphology(morphology: Morphology): Promise<void> {
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) throw new Error('Non connecté');
  const { error } = await supabase.from(TABLE).upsert({ user_id: auth.user.id, ...toRow(morphology) });
  if (error) throw error;
}

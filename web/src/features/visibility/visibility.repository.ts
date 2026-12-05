import { supabase } from '@/core/api/supabaseClient';
import { CATEGORY_ORDER, type GarmentCategory } from '@/core/constants/garment';

const TABLE = 'style_profiles';
const COLUMN = 'hidden_categories';

/** Seules les catégories connues sont conservées. */
const known = (values: string[] | null | undefined): GarmentCategory[] =>
  CATEGORY_ORDER.filter((category) => values?.includes(category));

export async function fetchHiddenCategories(): Promise<GarmentCategory[]> {
  const { data, error } = await supabase.from(TABLE).select(COLUMN).maybeSingle();
  if (error) throw error;
  return known((data as { hidden_categories: string[] | null } | null)?.hidden_categories);
}

export async function saveHiddenCategories(categories: GarmentCategory[]): Promise<void> {
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) throw new Error('Non connecté');
  const { error } = await supabase.from(TABLE).upsert({ user_id: auth.user.id, [COLUMN]: categories, updated_at: new Date().toISOString() });
  if (error) throw error;
}

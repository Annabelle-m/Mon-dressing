import { supabase } from '@/core/api/supabaseClient';
import { CATEGORY_ORDER, SUBCATEGORIES, type Subcategory } from '@/core/constants/garment';
import type { Visibility } from './types';

const TABLE = 'style_profiles';
const COLUMNS = 'hidden_categories, hidden_subcategories';
const ALL_SUBCATEGORIES: readonly Subcategory[] = CATEGORY_ORDER.flatMap((category) => SUBCATEGORIES[category] ?? []);

interface VisibilityRow {
  hidden_categories: string[] | null;
  hidden_subcategories: string[] | null;
}

/** Seules les valeurs connues sont conservées. */
const fromRow = (row: VisibilityRow | null): Visibility => ({
  categories: CATEGORY_ORDER.filter((category) => row?.hidden_categories?.includes(category)),
  subcategories: ALL_SUBCATEGORIES.filter((subcategory) => row?.hidden_subcategories?.includes(subcategory)),
});

export async function fetchVisibility(): Promise<Visibility> {
  const { data, error } = await supabase.from(TABLE).select(COLUMNS).maybeSingle();
  if (error) throw error;
  return fromRow(data as VisibilityRow | null);
}

export async function saveVisibility(visibility: Visibility): Promise<void> {
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) throw new Error('Non connecté');
  const { error } = await supabase.from(TABLE).upsert({
    user_id: auth.user.id,
    hidden_categories: visibility.categories,
    hidden_subcategories: visibility.subcategories,
    updated_at: new Date().toISOString(),
  });
  if (error) throw error;
}

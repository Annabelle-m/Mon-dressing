import type { User } from '@supabase/supabase-js';
import { supabase } from '@/core/api/supabaseClient';
import { removeImages } from '@/core/api/storage';
import { STORAGE_KEYS } from '@/core/constants/storageKeys';

const META_FIRST_NAME = 'first_name';
const META_LAST_NAME = 'last_name';
const DELETE_ACCOUNT_RPC = 'delete_my_account';

export interface PersonName {
  firstName: string;
  lastName: string;
}

/** Prénom et nom : saisis dans l'application, sinon repris du compte Google. */
export function readName(user: User | null): PersonName {
  const meta = user?.user_metadata ?? {};
  if (meta[META_FIRST_NAME] || meta[META_LAST_NAME]) {
    return { firstName: String(meta[META_FIRST_NAME] ?? ''), lastName: String(meta[META_LAST_NAME] ?? '') };
  }
  const [firstName = '', ...rest] = String(meta.full_name ?? meta.name ?? '').split(' ');
  return { firstName, lastName: rest.join(' ') };
}

export async function updateName({ firstName, lastName }: PersonName): Promise<void> {
  const { error } = await supabase.auth.updateUser({
    data: { [META_FIRST_NAME]: firstName.trim(), [META_LAST_NAME]: lastName.trim() },
  });
  if (error) throw error;
}

/** Supabase envoie un email de confirmation : l'adresse change une fois confirmée. */
export async function updateEmail(email: string): Promise<void> {
  const { error } = await supabase.auth.updateUser({ email: email.trim() }, { emailRedirectTo: window.location.origin });
  if (error) throw error;
}

/** Supprime les photos puis le compte (vêtements et tenues partent en cascade), et ferme la session. */
export async function deleteAccount(): Promise<void> {
  const { data, error: listError } = await supabase.from('garments').select('image_path');
  if (listError) throw listError;
  await removeImages((data ?? []).map((row) => row.image_path as string));
  const { error } = await supabase.rpc(DELETE_ACCOUNT_RPC);
  if (error) throw error;
  try {
    sessionStorage.removeItem(STORAGE_KEYS.outfitGenerator);
  } catch {
    /* stockage indisponible */
  }
  await supabase.auth.signOut({ scope: 'local' }).catch(() => undefined);
}

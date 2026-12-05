import { ENV } from '@/core/config/env';
import { TEXTS } from '@/core/constants/texts';
import { supabase } from '@/core/api/supabaseClient';

const AI_UNAVAILABLE = 'Le service IA n\'est pas encore configuré.';
const JSON_HEADERS = { 'Content-Type': 'application/json' };

async function authHeaders(): Promise<Record<string, string>> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function extractError(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { detail?: unknown };
    if (typeof body.detail === 'string') return body.detail;
  } catch {
    /* corps non JSON */
  }
  return TEXTS.common.error;
}

/** POST vers l'API : JSON par défaut, multipart si on passe un FormData. */
export async function apiPost<T>(path: string, body: FormData | object): Promise<T> {
  if (!ENV.apiUrl) throw new Error(AI_UNAVAILABLE);
  const isForm = body instanceof FormData;
  const response = await fetch(`${ENV.apiUrl}${path}`, {
    method: 'POST',
    headers: { ...(isForm ? {} : JSON_HEADERS), ...(await authHeaders()) },
    body: isForm ? body : JSON.stringify(body),
  });
  if (!response.ok) throw new Error(await extractError(response));
  return (await response.json()) as T;
}

import { ENV } from '@/core/config/env';
import { TEXTS } from '@/core/constants/texts';
import { supabase } from '@/core/api/supabaseClient';
import { formatWait } from '@/core/utils/formatWait';

const QUOTA_ERROR_CODE = 'ai_quota';

const JSON_HEADERS = { 'Content-Type': 'application/json' };

async function authHeaders(): Promise<Record<string, string>> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

interface QuotaDetail {
  code: typeof QUOTA_ERROR_CODE;
  retry_after_seconds: number | null;
}

const isQuotaDetail = (detail: unknown): detail is QuotaDetail =>
  typeof detail === 'object' && detail !== null && (detail as { code?: unknown }).code === QUOTA_ERROR_CODE;

/** Quota gratuit de l'IA atteint : on dit combien de temps attendre quand le serveur le sait. */
const quotaMessage = (retryAfterSeconds: number | null): string =>
  retryAfterSeconds ? TEXTS.quota.wait.replace('{wait}', formatWait(retryAfterSeconds)) : TEXTS.quota.unknown;

async function extractError(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { detail?: unknown };
    if (typeof body.detail === 'string') return body.detail;
    if (isQuotaDetail(body.detail)) return quotaMessage(body.detail.retry_after_seconds);
  } catch {
    /* corps non JSON */
  }
  return TEXTS.common.error;
}

/** POST vers l'API : JSON par défaut, multipart si on passe un FormData. */
export async function apiPost<T>(path: string, body: FormData | object): Promise<T> {
  const isForm = body instanceof FormData;
  const response = await fetch(`${ENV.apiUrl}${path}`, {
    method: 'POST',
    headers: { ...(isForm ? {} : JSON_HEADERS), ...(await authHeaders()) },
    body: isForm ? body : JSON.stringify(body),
  });
  if (!response.ok) throw new Error(await extractError(response));
  return (await response.json()) as T;
}

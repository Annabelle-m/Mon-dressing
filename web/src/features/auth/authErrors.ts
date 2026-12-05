import { TEXTS } from '@/core/constants/texts';

const E = TEXTS.auth.errors;

/** Association fragment de message / code Supabase → texte français clair. */
const RULES: ReadonlyArray<readonly [RegExp, string]> = [
  [/invalid login credentials|invalid_credentials/i, E.invalidCredentials],
  [/email not confirmed|email_not_confirmed/i, E.emailNotConfirmed],
  [/already registered|user_already_exists/i, E.alreadyRegistered],
  [/weak|password should|weak_password/i, E.weakPassword],
  [/rate limit|too many|over_email_send_rate_limit|over_request_rate_limit/i, E.rateLimit],
  [/invalid.*email|email_address_invalid/i, E.invalidEmail],
  [/failed to fetch|network/i, E.network],
];

export function toFriendlyAuthError(error: unknown): string {
  const raw = error instanceof Error ? error.message : String(error ?? '');
  const code = (error as { code?: string } | null)?.code ?? '';
  const match = RULES.find(([pattern]) => pattern.test(`${raw} ${code}`));
  return match ? match[1] : E.generic;
}

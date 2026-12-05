import { TEXTS } from '@/core/constants/texts';

const SECONDS_PER_MINUTE = 60;
const MINUTES_PER_HOUR = 60;

/** Durée d'attente lisible : « 40 s », « 3 min », « 2 h » (arrondie vers le haut). */
export function formatWait(seconds: number): string {
  const T = TEXTS.quota;
  if (seconds < SECONDS_PER_MINUTE) return T.seconds.replace('{n}', String(Math.max(1, Math.ceil(seconds))));
  const minutes = Math.ceil(seconds / SECONDS_PER_MINUTE);
  if (minutes < MINUTES_PER_HOUR) return T.minutes.replace('{n}', String(minutes));
  return T.hours.replace('{n}', String(Math.ceil(minutes / MINUTES_PER_HOUR)));
}

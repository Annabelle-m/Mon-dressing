import { Season } from '@/core/constants/garment';

const SUMMER_MONTHS: readonly number[] = [6, 7, 8, 9];
const WINTER_MONTHS: readonly number[] = [12, 1, 2, 3];

/** Saison correspondant à la date (mêmes règles que le backend). */
export function currentSeason(date: Date = new Date()): Season {
  const month = date.getMonth() + 1;
  if (SUMMER_MONTHS.includes(month)) return Season.Summer;
  return WINTER_MONTHS.includes(month) ? Season.Winter : Season.MidSeason;
}

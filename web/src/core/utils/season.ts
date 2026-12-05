import { Season } from '@/core/constants/garment';

const SPRING_MONTHS: readonly number[] = [3, 4, 5];
const SUMMER_MONTHS: readonly number[] = [6, 7, 8];
const AUTUMN_MONTHS: readonly number[] = [9, 10, 11];

/** Saison correspondant à la date (mêmes règles que le backend). */
export function currentSeason(date: Date = new Date()): Season {
  const month = date.getMonth() + 1;
  if (SPRING_MONTHS.includes(month)) return Season.Spring;
  if (SUMMER_MONTHS.includes(month)) return Season.Summer;
  return AUTUMN_MONTHS.includes(month) ? Season.Autumn : Season.Winter;
}

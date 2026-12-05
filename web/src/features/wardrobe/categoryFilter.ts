import type { GarmentCategory } from '@/core/constants/garment';

export const CATEGORY_FILTER_ALL = 'all';
export type CategoryFilter = GarmentCategory | typeof CATEGORY_FILTER_ALL;

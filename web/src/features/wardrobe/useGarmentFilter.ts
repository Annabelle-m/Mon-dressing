import { useMemo, useState } from 'react';
import type { GarmentCategory, Subcategory } from '@/core/constants/garment';
import { CATEGORY_FILTER_ALL, type CategoryFilter } from './components/CategoryTabs';
import type { Garment } from './types';

/** Filtre par catégorie puis, si elle en a, par sous-catégorie. */
export function useGarmentFilter(garments: Garment[]) {
  const [category, setCategoryState] = useState<CategoryFilter>(CATEGORY_FILTER_ALL);
  const [subcategory, setSubcategory] = useState<Subcategory | null>(null);

  const setCategory = (value: CategoryFilter) => {
    setCategoryState(value);
    setSubcategory(null);
  };

  const visible = useMemo(
    () =>
      garments.filter(
        (g) => (category === CATEGORY_FILTER_ALL || g.category === (category as GarmentCategory)) && (!subcategory || g.subcategory === subcategory),
      ),
    [garments, category, subcategory],
  );

  return { category, subcategory, setCategory, setSubcategory, visible };
}

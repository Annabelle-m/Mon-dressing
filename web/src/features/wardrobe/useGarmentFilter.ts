import { useMemo, useState } from 'react';
import type { GarmentCategory, Season, Subcategory } from '@/core/constants/garment';
import { effectiveSeasons } from '@/core/utils/garmentSeasons';
import { CATEGORY_FILTER_ALL, type CategoryFilter } from './categoryFilter';
import type { Garment } from './types';

/** Filtre par saison, catégorie puis, si elle en a, par type. */
export function useGarmentFilter(garments: Garment[]) {
  const [season, setSeason] = useState<Season | null>(null);
  const [category, setCategoryState] = useState<CategoryFilter>(CATEGORY_FILTER_ALL);
  const [subcategory, setSubcategory] = useState<Subcategory | null>(null);

  const setCategory = (value: CategoryFilter) => {
    setCategoryState(value);
    setSubcategory(null);
  };

  const isFiltered = season !== null || category !== CATEGORY_FILTER_ALL || subcategory !== null;

  const reset = () => {
    setSeason(null);
    setCategory(CATEGORY_FILTER_ALL);
  };

  const visible = useMemo(
    () =>
      garments.filter(
        (g) =>
          (!season || effectiveSeasons(g).includes(season)) &&
          (category === CATEGORY_FILTER_ALL || g.category === (category as GarmentCategory)) &&
          (!subcategory || g.subcategory === subcategory),
      ),
    [garments, season, category, subcategory],
  );

  return { season, setSeason, category, subcategory, setCategory, setSubcategory, visible, isFiltered, reset };
}

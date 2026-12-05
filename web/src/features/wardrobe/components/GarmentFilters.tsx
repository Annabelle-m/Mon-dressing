import type { Subcategory } from '@/core/constants/garment';
import { CategoryTabs, type CategoryFilter } from './CategoryTabs';
import { SubcategoryChips } from './SubcategoryChips';

interface GarmentFiltersProps {
  category: CategoryFilter;
  subcategory: Subcategory | null;
  onCategoryChange: (value: CategoryFilter) => void;
  onSubcategoryChange: (value: Subcategory | null) => void;
}

export function GarmentFilters({ category, subcategory, onCategoryChange, onSubcategoryChange }: GarmentFiltersProps) {
  return (
    <div>
      <CategoryTabs value={category} onChange={onCategoryChange} />
      <SubcategoryChips category={category} value={subcategory} onChange={onSubcategoryChange} />
    </div>
  );
}

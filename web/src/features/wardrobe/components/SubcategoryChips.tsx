import { SUBCATEGORIES, SUBCATEGORY_LABELS, type Subcategory } from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { Chip } from '@/shared/components/Chip/Chip';
import { CATEGORY_FILTER_ALL, type CategoryFilter } from './CategoryChips';
import styles from './GarmentFilters.module.css';

interface SubcategoryChipsProps {
  category: CategoryFilter;
  value: Subcategory | null;
  onChange: (value: Subcategory | null) => void;
}

/** Types de la catégorie choisie (ex. manches courtes, baskets), s'il y en a. */
export function SubcategoryChips({ category, value, onChange }: SubcategoryChipsProps) {
  if (category === CATEGORY_FILTER_ALL) return null;
  const options = SUBCATEGORIES[category];
  if (!options) return null;
  return (
    <div className={`${styles.wrap} ${styles.types}`} role="group" aria-label={TEXTS.wardrobe.subcategory}>
      <Chip small label={TEXTS.wardrobe.allSubcategories} selected={value === null} onClick={() => onChange(null)} />
      {options.map((option) => (
        <Chip key={option} small label={SUBCATEGORY_LABELS[option]} selected={value === option} onClick={() => onChange(value === option ? null : option)} />
      ))}
    </div>
  );
}

import { SUBCATEGORIES, SUBCATEGORY_LABELS, type Subcategory } from '@/core/constants/garment';
import { Chip } from '@/shared/components/Chip/Chip';
import { CATEGORY_FILTER_ALL, type CategoryFilter } from './CategoryTabs';
import styles from './SubcategoryChips.module.css';

interface SubcategoryChipsProps {
  category: CategoryFilter;
  value: Subcategory | null;
  onChange: (value: Subcategory | null) => void;
}

/** Affiche les types (ex. baskets, bottines) de la catégorie choisie, s'il y en a. */
export function SubcategoryChips({ category, value, onChange }: SubcategoryChipsProps) {
  if (category === CATEGORY_FILTER_ALL) return null;
  const options = SUBCATEGORIES[category];
  if (!options) return null;
  return (
    <div className={styles.row}>
      {options.map((option) => (
        <Chip key={option} label={SUBCATEGORY_LABELS[option]} selected={value === option} onClick={() => onChange(value === option ? null : option)} />
      ))}
    </div>
  );
}

import { CATEGORY_LABELS, CATEGORY_ORDER, type GarmentCategory } from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { Chip } from '@/shared/components/Chip/Chip';
import styles from './GarmentFilters.module.css';

export const CATEGORY_FILTER_ALL = 'all';
export type CategoryFilter = GarmentCategory | typeof CATEGORY_FILTER_ALL;

const ITEMS: Array<{ value: CategoryFilter; label: string }> = [
  { value: CATEGORY_FILTER_ALL, label: TEXTS.wardrobe.all },
  ...CATEGORY_ORDER.map((category) => ({ value: category, label: CATEGORY_LABELS[category] })),
];

interface CategoryChipsProps {
  value: CategoryFilter;
  onChange: (value: CategoryFilter) => void;
}

/** Toutes les catégories d'un coup d'œil, sur plusieurs lignes (pas de défilement). */
export const CategoryChips = ({ value, onChange }: CategoryChipsProps) => (
  <div className={styles.wrap} role="group" aria-label={TEXTS.wardrobe.category}>
    {ITEMS.map((item) => (
      <Chip key={item.value} small label={item.label} selected={value === item.value} onClick={() => onChange(item.value)} />
    ))}
  </div>
);

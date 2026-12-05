import { CATEGORY_LABELS, CATEGORY_ORDER, SEASON_LABELS, type Season, type Subcategory } from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { SelectPill } from '@/shared/components/SelectPill/SelectPill';
import { CATEGORY_FILTER_ALL, type CategoryFilter } from '../categoryFilter';
import styles from './GarmentFilters.module.css';
import { SubcategoryChips } from './SubcategoryChips';

const EMPTY = '';

const SEASON_OPTIONS = [
  { value: EMPTY, label: TEXTS.outfits.allSeasons },
  ...(Object.keys(SEASON_LABELS) as Season[]).map((key) => ({ value: key, label: SEASON_LABELS[key] })),
];

const CATEGORY_OPTIONS = [
  { value: CATEGORY_FILTER_ALL, label: TEXTS.wardrobe.allCategories },
  ...CATEGORY_ORDER.map((key) => ({ value: key, label: CATEGORY_LABELS[key] })),
];

interface GarmentFiltersProps {
  season: Season | null;
  category: CategoryFilter;
  subcategory: Subcategory | null;
  onSeasonChange: (value: Season | null) => void;
  onCategoryChange: (value: CategoryFilter) => void;
  onSubcategoryChange: (value: Subcategory | null) => void;
}

/** Saison et catégorie en pastilles compactes ; les types de la catégorie choisie en bulles dessous. */
export function GarmentFilters({ season, category, subcategory, onSeasonChange, onCategoryChange, onSubcategoryChange }: GarmentFiltersProps) {
  return (
    <div className={styles.filters}>
      <div className={styles.pills}>
        <SelectPill label={TEXTS.outfits.season} value={season ?? EMPTY} emptyValue={EMPTY} options={SEASON_OPTIONS} onChange={(value) => onSeasonChange(value ? (value as Season) : null)} />
        <SelectPill label={TEXTS.wardrobe.category} value={category} emptyValue={CATEGORY_FILTER_ALL} options={CATEGORY_OPTIONS} onChange={(value) => onCategoryChange(value as CategoryFilter)} />
      </div>
      {category !== CATEGORY_FILTER_ALL && <SubcategoryChips category={category} value={subcategory} onChange={onSubcategoryChange} />}
    </div>
  );
}

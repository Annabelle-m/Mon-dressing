import { CATEGORY_LABELS, CATEGORY_ORDER, SEASON_LABELS, SUBCATEGORIES, SUBCATEGORY_LABELS, type Season, type Subcategory } from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { SelectPill } from '@/shared/components/SelectPill/SelectPill';
import { CATEGORY_FILTER_ALL, type CategoryFilter } from '../categoryFilter';
import styles from './GarmentFilters.module.css';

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

/** Une seule ligne de filtres compacts : saison, catégorie et, si elle en a, type. */
export function GarmentFilters({ season, category, subcategory, onSeasonChange, onCategoryChange, onSubcategoryChange }: GarmentFiltersProps) {
  const types = category === CATEGORY_FILTER_ALL ? undefined : SUBCATEGORIES[category];

  return (
    <div className={styles.filters}>
      <SelectPill label={TEXTS.outfits.season} value={season ?? EMPTY} emptyValue={EMPTY} options={SEASON_OPTIONS} onChange={(value) => onSeasonChange(value ? (value as Season) : null)} />
      <SelectPill label={TEXTS.wardrobe.category} value={category} emptyValue={CATEGORY_FILTER_ALL} options={CATEGORY_OPTIONS} onChange={(value) => onCategoryChange(value as CategoryFilter)} />
      {types && (
        <SelectPill
          label={TEXTS.wardrobe.subcategory}
          value={subcategory ?? EMPTY}
          emptyValue={EMPTY}
          options={[{ value: EMPTY, label: TEXTS.wardrobe.allSubcategories }, ...types.map((key) => ({ value: key, label: SUBCATEGORY_LABELS[key] }))]}
          onChange={(value) => onSubcategoryChange(value ? (value as Subcategory) : null)}
        />
      )}
    </div>
  );
}

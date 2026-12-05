import { SEASON_LABELS, type Season, type Subcategory } from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { Chip } from '@/shared/components/Chip/Chip';
import { CategoryChips, type CategoryFilter } from './CategoryChips';
import styles from './GarmentFilters.module.css';
import { SubcategoryChips } from './SubcategoryChips';

interface GarmentFiltersProps {
  season: Season | null;
  category: CategoryFilter;
  subcategory: Subcategory | null;
  onSeasonChange: (value: Season | null) => void;
  onCategoryChange: (value: CategoryFilter) => void;
  onSubcategoryChange: (value: Subcategory | null) => void;
}

/** Saison en haut, puis catégorie, puis type (manches courtes, baskets…). */
export function GarmentFilters({ season, category, subcategory, onSeasonChange, onCategoryChange, onSubcategoryChange }: GarmentFiltersProps) {
  return (
    <div className={styles.filters}>
      <div className={styles.seasons} role="group" aria-label={TEXTS.outfits.season}>
        <Chip label={TEXTS.wardrobe.allSeasons} selected={season === null} onClick={() => onSeasonChange(null)} />
        {(Object.keys(SEASON_LABELS) as Season[]).map((key) => (
          <Chip key={key} label={SEASON_LABELS[key]} selected={season === key} onClick={() => onSeasonChange(season === key ? null : key)} />
        ))}
      </div>
      <CategoryChips value={category} onChange={onCategoryChange} />
      <SubcategoryChips category={category} value={subcategory} onChange={onSubcategoryChange} />
    </div>
  );
}

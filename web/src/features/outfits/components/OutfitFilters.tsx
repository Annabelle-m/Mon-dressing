import { OCCASION_LABELS, SEASON_LABELS, type Occasion, type Season } from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { Chip } from '@/shared/components/Chip/Chip';
import styles from './OutfitFilters.module.css';

interface OutfitFiltersProps {
  season: Season | null;
  occasion: Occasion | null;
  onSeasonChange: (value: Season | null) => void;
  onOccasionChange: (value: Occasion | null) => void;
}

function Row<T extends string>({ label, allLabel, labels, value, onChange }: { label: string; allLabel: string; labels: Record<T, string>; value: T | null; onChange: (v: T | null) => void }) {
  return (
    <div className={styles.row} role="group" aria-label={label}>
      <Chip label={allLabel} selected={value === null} onClick={() => onChange(null)} />
      {(Object.keys(labels) as T[]).map((key) => (
        <Chip key={key} label={labels[key]} selected={value === key} onClick={() => onChange(value === key ? null : key)} />
      ))}
    </div>
  );
}

export function OutfitFilters({ season, occasion, onSeasonChange, onOccasionChange }: OutfitFiltersProps) {
  return (
    <div className={styles.filters}>
      <Row label={TEXTS.outfits.season} allLabel={TEXTS.outfits.allSeasons} labels={SEASON_LABELS} value={season} onChange={onSeasonChange} />
      <Row label={TEXTS.outfits.style} allLabel={TEXTS.outfits.allStyles} labels={OCCASION_LABELS} value={occasion} onChange={onOccasionChange} />
    </div>
  );
}

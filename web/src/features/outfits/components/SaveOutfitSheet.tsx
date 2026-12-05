import { useState } from 'react';
import { OCCASION_LABELS, SEASON_LABELS, type Occasion, type Season } from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { BottomSheet } from '@/shared/components/BottomSheet/BottomSheet';
import { Button } from '@/shared/components/Button/Button';
import { Field } from '@/shared/components/Field/Field';
import { FavoriteButton } from './FavoriteButton';
import { OptionGroup } from './OptionGroup';
import styles from './SaveOutfitSheet.module.css';

export interface OutfitDetails {
  title: string;
  season: Season | null;
  occasion: Occasion | null;
  isFavorite: boolean;
}

interface SaveOutfitSheetProps {
  isSaving: boolean;
  hasError: boolean;
  onClose: () => void;
  onSave: (details: OutfitDetails) => void;
}

/** Dernière étape de la composition : nom, saison, style et favori. */
export function SaveOutfitSheet({ isSaving, hasError, onClose, onSave }: SaveOutfitSheetProps) {
  const [title, setTitle] = useState('');
  const [season, setSeason] = useState<Season | null>(null);
  const [occasion, setOccasion] = useState<Occasion | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <BottomSheet title={TEXTS.outfits.detailsTitle} onClose={onClose}>
      <Field label={TEXTS.outfits.titleLabel} value={title} onChange={(e) => setTitle(e.target.value)} />
      <OptionGroup label={TEXTS.outfits.season} labels={SEASON_LABELS} value={season} onChange={setSeason} />
      <OptionGroup label={TEXTS.outfits.style} labels={OCCASION_LABELS} value={occasion} onChange={setOccasion} />
      {hasError && <p className={styles.error}>{TEXTS.common.error}</p>}
      <div className={styles.actions}>
        <FavoriteButton active={isFavorite} label={TEXTS.nav.favorites} onClick={() => setIsFavorite((value) => !value)} />
        <Button fullWidth loading={isSaving} onClick={() => onSave({ title, season, occasion, isFavorite })}>{TEXTS.common.save}</Button>
      </div>
    </BottomSheet>
  );
}

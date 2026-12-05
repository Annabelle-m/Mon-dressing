import { useState } from 'react';
import { OCCASION_LABELS, SEASON_LABELS, type Occasion, type Season } from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { Chip } from '@/shared/components/Chip/Chip';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { useGarments } from '@/features/wardrobe/hooks';
import { FavoriteButton } from '../components/FavoriteButton';
import { OutfitCard } from '../components/OutfitCard';
import { resolveGarments } from '../garmentLookup';
import { useGenerateOutfits, useSaveOutfit } from '../hooks';
import type { OutfitDraft } from '../types';
import styles from './CreateOutfitScreen.module.css';

function OptionGroup<T extends string>({ label, labels, value, onChange }: { label: string; labels: Record<T, string>; value: T | null; onChange: (v: T | null) => void }) {
  return (
    <div className={styles.group}>
      <span className={styles.label}>{label}</span>
      <div className={styles.chips}>
        {(Object.keys(labels) as T[]).map((key) => (
          <Chip key={key} label={labels[key]} selected={value === key} onClick={() => onChange(value === key ? null : key)} />
        ))}
      </div>
    </div>
  );
}

export function CreateOutfitScreen() {
  const { data: garments = [] } = useGarments();
  const generate = useGenerateOutfits();
  const save = useSaveOutfit();
  const [occasion, setOccasion] = useState<Occasion | null>(null);
  const [season, setSeason] = useState<Season | null>(null);
  const [savedTitles, setSavedTitles] = useState<Set<string>>(new Set());

  const handleSave = (draft: OutfitDraft, isFavorite: boolean) =>
    save.mutate({ draft, isFavorite }, { onSuccess: () => setSavedTitles((s) => new Set(s).add(draft.title)) });

  return (
    <>
      <ScreenHeader title={TEXTS.outfits.newTitle} showBack />
      <div className={styles.options}>
        <OptionGroup label={TEXTS.outfits.occasion} labels={OCCASION_LABELS} value={occasion} onChange={setOccasion} />
        <OptionGroup label={TEXTS.outfits.season} labels={SEASON_LABELS} value={season} onChange={setSeason} />
        <Button fullWidth icon="sparkle" loading={generate.isPending} onClick={() => generate.mutate({ garments, occasion, season })}>
          {TEXTS.outfits.generate}
        </Button>
      </div>
      {generate.isError && <ScreenMessage>{generate.error.message || TEXTS.outfits.notEnough}</ScreenMessage>}
      <div className={styles.results}>
        {generate.data?.map((draft) => (
          <OutfitCard
            key={draft.title + draft.garmentIds.join()}
            outfit={draft}
            garments={resolveGarments(draft.garmentIds, garments)}
            actions={
              <>
                <Button variant="secondary" disabled={savedTitles.has(draft.title)} onClick={() => handleSave(draft, false)}>
                  {savedTitles.has(draft.title) ? TEXTS.outfits.saved : TEXTS.common.save}
                </Button>
                <FavoriteButton active={false} label={TEXTS.nav.favorites} onClick={() => handleSave(draft, true)} />
              </>
            }
          />
        ))}
      </div>
    </>
  );
}

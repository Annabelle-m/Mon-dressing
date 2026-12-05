import { useState } from 'react';
import { OCCASION_LABELS, SEASON_LABELS, type Occasion, type Season } from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { currentSeason } from '@/core/utils/season';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { useGarments } from '@/features/wardrobe/hooks';
import { FavoriteButton } from '../components/FavoriteButton';
import { OptionGroup } from '../components/OptionGroup';
import { OutfitCard } from '../components/OutfitCard';
import { resolveGarments } from '../garmentLookup';
import { useDislikedOutfits, useDislikeOutfit, useGenerateOutfits, useOutfits, useSaveOutfit } from '../hooks';
import { buildTaste } from '../taste';
import type { OutfitDraft } from '../types';
import styles from './CreateOutfitScreen.module.css';

const draftKey = (draft: OutfitDraft): string => draft.title + draft.garmentIds.join();

export function CreateOutfitScreen() {
  const { data: garments = [] } = useGarments();
  const generate = useGenerateOutfits();
  const save = useSaveOutfit();
  const { data: outfits = [] } = useOutfits();
  const { data: dislikedHistory = [] } = useDislikedOutfits();
  const dislike = useDislikeOutfit();
  const [occasion, setOccasion] = useState<Occasion | null>(null);
  const [season, setSeason] = useState<Season | null>(currentSeason());
  const [dislikeNoted, setDislikeNoted] = useState(false);
  /** Tenues déjà enregistrées (clé → favorite ou non). */
  const [savedKeys, setSavedKeys] = useState<Map<string, boolean>>(new Map());

  const handleSave = (draft: OutfitDraft, isFavorite: boolean) =>
    save.mutate({ draft, isFavorite }, { onSuccess: () => setSavedKeys((s) => new Map(s).set(draftKey(draft), isFavorite)) });

  /** Génère une tenue en tenant compte des favoris et des tenues déjà refusées. */
  const runGenerate = (justDisliked: string[][] = []) =>
    generate.mutate({ garments, occasion, season, ...buildTaste(outfits, [...justDisliked, ...dislikedHistory]) });

  const handleGenerate = () => {
    setDislikeNoted(false);
    runGenerate();
  };

  const handleDislike = (draft: OutfitDraft) => {
    setDislikeNoted(true);
    dislike.mutate(draft.garmentIds);
    runGenerate([draft.garmentIds]);
  };

  return (
    <>
      <ScreenHeader title={TEXTS.outfits.newTitle} showBack />
      <div className={styles.options}>
        <OptionGroup label={TEXTS.outfits.style} labels={OCCASION_LABELS} value={occasion} onChange={setOccasion} />
        <OptionGroup label={TEXTS.outfits.season} labels={SEASON_LABELS} value={season} onChange={setSeason} />
        <p className={styles.label}>{TEXTS.outfits.seasonHint}</p>
        <Button fullWidth icon="sparkle" loading={generate.isPending} onClick={handleGenerate}>
          {generate.data ? TEXTS.outfits.generateAnother : TEXTS.outfits.generate}
        </Button>
      </div>
      {generate.isError && <ScreenMessage>{generate.error.message || TEXTS.outfits.notEnough}</ScreenMessage>}
      {dislikeNoted && !generate.isPending && !generate.isError && <p className={styles.label}>{TEXTS.outfits.dislikeNoted}</p>}
      <div className={styles.results}>
        {generate.data?.map((draft) => (
          <OutfitCard
            key={draftKey(draft)}
            outfit={draft}
            visual="collage"
            garments={resolveGarments(draft.garmentIds, garments)}
            actions={
              <>
                <Button variant="secondary" disabled={savedKeys.has(draftKey(draft))} onClick={() => handleSave(draft, false)}>
                  {savedKeys.has(draftKey(draft)) ? TEXTS.outfits.saved : TEXTS.common.save}
                </Button>
                <FavoriteButton
                  active={savedKeys.get(draftKey(draft)) === true}
                  label={TEXTS.nav.favorites}
                  onClick={() => !savedKeys.has(draftKey(draft)) && handleSave(draft, true)}
                />
                <Button variant="ghost" fullWidth icon="thumbDown" disabled={generate.isPending} onClick={() => handleDislike(draft)}>
                  {TEXTS.outfits.dislike}
                </Button>
              </>
            }
          />
        ))}
      </div>
    </>
  );
}

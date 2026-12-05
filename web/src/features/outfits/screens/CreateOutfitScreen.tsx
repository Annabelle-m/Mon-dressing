import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { OCCASION_LABELS, SEASON_LABELS, type Occasion, type Season } from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { currentSeason } from '@/core/utils/season';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { useGarments } from '@/features/wardrobe/hooks';
import { DislikeButton } from '../components/DislikeButton';
import { FavoriteButton } from '../components/FavoriteButton';
import { OptionGroup } from '../components/OptionGroup';
import { OutfitCard } from '../components/OutfitCard';
import { resolveGarments } from '../garmentLookup';
import { useDislikedOutfits, useDislikeOutfit, useGenerateOutfits, useOutfits, useSaveOutfit, useUndoDislike } from '../hooks';
import { useOutfitHistory } from '../useOutfitHistory';
import type { FocusLocationState } from '../focusState';
import { buildTaste } from '../taste';
import type { OutfitDraft } from '../types';
import styles from './CreateOutfitScreen.module.css';

const draftKey = (draft: OutfitDraft): string => draft.title + draft.garmentIds.join();
const compositionKey = (ids: string[]): string => [...ids].sort().join();

export function CreateOutfitScreen() {
  const { data: garments = [] } = useGarments();
  const generate = useGenerateOutfits();
  const save = useSaveOutfit();
  const { data: outfits = [] } = useOutfits();
  const { data: dislikedHistory = [] } = useDislikedOutfits();
  const dislike = useDislikeOutfit();
  const undoDislike = useUndoDislike();
  const { shown, show, back, canGoBack } = useOutfitHistory();
  const [occasion, setOccasion] = useState<Occasion | null>(null);
  const [season, setSeason] = useState<Season | null>(currentSeason());
  const [dislikeNoted, setDislikeNoted] = useState(false);
  const focusId = (useLocation().state as FocusLocationState | null)?.focusId ?? null;
  const focus = garments.find((g) => g.id === focusId);
  const autoStarted = useRef(false);
  /** Une tenue est « enregistrée » si une tenue sauvegardée a exactement les mêmes pièces. */
  const savedOutfitOf = (draft: OutfitDraft) => outfits.find((o) => compositionKey(o.garmentIds) === compositionKey(draft.garmentIds));

  const handleSave = (draft: OutfitDraft) => save.mutate({ draft, isFavorite: true });

  /** Génère une tenue en tenant compte des favoris et des tenues déjà refusées. */
  const runGenerate = (justDisliked: string[][] = []) =>
    generate.mutate(
      { garments, occasion, season, focusId: focus?.id, ...buildTaste(outfits, [...justDisliked, ...dislikedHistory]) },
      { onSuccess: (drafts) => show(drafts, justDisliked.length > 0) },
    );

  /** Arrivée depuis une pièce du dressing : les tenues se génèrent dès que le dressing est chargé. */
  useEffect(() => {
    if (!focus || autoStarted.current) return;
    autoStarted.current = true;
    runGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus]);

  const handleGenerate = () => {
    setDislikeNoted(false);
    runGenerate();
  };

  const handleDislike = (draft: OutfitDraft) => {
    setDislikeNoted(true);
    dislike.mutate(draft.garmentIds);
    runGenerate([draft.garmentIds]);
  };

  const handleBack = () => {
    const previous = back();
    if (previous?.wasDisliked) previous.drafts.forEach((draft) => undoDislike.mutate(draft.garmentIds));
    setDislikeNoted(false);
  };

  return (
    <>
      <ScreenHeader title={TEXTS.outfits.newTitle} showBack />
      <div className={styles.options}>
        {focus && <p className={styles.label}>{TEXTS.outfits.around} : {focus.name}</p>}
        <OptionGroup label={TEXTS.outfits.style} labels={OCCASION_LABELS} value={occasion} onChange={setOccasion} />
        <OptionGroup label={TEXTS.outfits.season} labels={SEASON_LABELS} value={season} onChange={setSeason} />
        <p className={styles.label}>{TEXTS.outfits.seasonHint}</p>
        <Button fullWidth icon="sparkle" loading={generate.isPending} onClick={handleGenerate}>
          {shown ? TEXTS.outfits.generateAnother : TEXTS.outfits.generate}
        </Button>
        {canGoBack && (
          <Button variant="ghost" fullWidth icon="undo" disabled={generate.isPending} onClick={handleBack}>
            {TEXTS.outfits.previous}
          </Button>
        )}
      </div>
      {generate.isError && <ScreenMessage>{generate.error.message || TEXTS.outfits.notEnough}</ScreenMessage>}
      {dislikeNoted && !generate.isPending && !generate.isError && <p className={styles.label}>{TEXTS.outfits.dislikeNoted}</p>}
      <div className={styles.results}>
        {shown?.map((draft) => (
          <OutfitCard
            key={draftKey(draft)}
            outfit={draft}
            visual="collage"
            garments={resolveGarments(draft.garmentIds, garments)}
            actions={
              <div className={styles.actions}>
                <DislikeButton label={TEXTS.outfits.dislike} disabled={generate.isPending} onClick={() => handleDislike(draft)} />
                <FavoriteButton
                  active={savedOutfitOf(draft)?.isFavorite === true}
                  label={TEXTS.nav.favorites}
                  onClick={() => !savedOutfitOf(draft) && handleSave(draft)}
                />
              </div>
            }
          />
        ))}
      </div>
    </>
  );
}

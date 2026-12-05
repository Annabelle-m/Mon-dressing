import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { OCCASION_LABELS, SEASON_LABELS, type Occasion, type Season } from '@/core/constants/garment';
import { MIN_OUTFIT_PIECES } from '@/core/constants/limits';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { Field } from '@/shared/components/Field/Field';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { GarmentFilters } from '@/features/wardrobe/components/GarmentFilters';
import { GarmentGrid } from '@/features/wardrobe/components/GarmentGrid';
import { useGarments } from '@/features/wardrobe/hooks';
import { useGarmentFilter } from '@/features/wardrobe/useGarmentFilter';
import { useIdSelection } from '@/shared/hooks/useIdSelection';
import { isComposeState } from '../composeState';
import { FavoriteButton } from '../components/FavoriteButton';
import { OptionGroup } from '../components/OptionGroup';
import { useSaveOutfit } from '../hooks';
import styles from './ComposeOutfitScreen.module.css';

/** Création manuelle : l'utilisatrice choisit elle-même les pièces de sa tenue. */
export function ComposeOutfitScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { data: garments = [], isLoading } = useGarments();
  const save = useSaveOutfit();
  const filter = useGarmentFilter(garments);
  const preselected = isComposeState(location.state) ? location.state.garmentIds : [];
  const { ids: selected, toggle } = useIdSelection(preselected);
  const [title, setTitle] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [season, setSeason] = useState<Season | null>(null);
  const [occasion, setOccasion] = useState<Occasion | null>(null);

  const canSave = selected.size >= MIN_OUTFIT_PIECES;

  const handleSave = () =>
    save.mutate(
      {
        draft: {
          title: title.trim() || TEXTS.outfits.defaultManualTitle,
          description: '',
          garmentIds: garments.filter((g) => selected.has(g.id)).map((g) => g.id),
          occasion,
          season,
          score: null,
          source: 'manual',
        },
        isFavorite,
      },
      { onSuccess: () => navigate(ROUTES.outfits) },
    );

  return (
    <>
      <ScreenHeader title={TEXTS.outfits.composeTitle} showBack />
      <p className={styles.hint}>{TEXTS.outfits.composeHint}</p>
      <GarmentFilters season={filter.season} onSeasonChange={filter.setSeason} category={filter.category} subcategory={filter.subcategory} onCategoryChange={filter.setCategory} onSubcategoryChange={filter.setSubcategory} />
      <div className={styles.spacer} />
      {isLoading && <ScreenMessage>{TEXTS.common.loading}</ScreenMessage>}
      {!isLoading && filter.visible.length === 0 && <ScreenMessage>{TEXTS.wardrobe.empty}</ScreenMessage>}
      <GarmentGrid garments={filter.visible} selectedIds={selected} onSelect={(g) => toggle(g.id)} />
      <div className={styles.footer}>
        <Field label={TEXTS.outfits.titleLabel} value={title} onChange={(e) => setTitle(e.target.value)} />
        <OptionGroup label={TEXTS.outfits.season} labels={SEASON_LABELS} value={season} onChange={setSeason} />
        <OptionGroup label={TEXTS.outfits.style} labels={OCCASION_LABELS} value={occasion} onChange={setOccasion} />
        <p className={styles.hint}>
          {selected.size} {TEXTS.outfits.selectedCount}
          {!canSave && ` — ${TEXTS.outfits.composeMinPieces}`}
        </p>
        {save.isError && <p className={styles.error}>{TEXTS.common.error}</p>}
        <div className={styles.actions}>
          <FavoriteButton active={isFavorite} label={TEXTS.nav.favorites} onClick={() => setIsFavorite((v) => !v)} />
          <Button fullWidth disabled={!canSave} loading={save.isPending} onClick={handleSave}>{TEXTS.common.save}</Button>
        </div>
      </div>
    </>
  );
}

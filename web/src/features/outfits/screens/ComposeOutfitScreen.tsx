import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MIN_OUTFIT_PIECES } from '@/core/constants/limits';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { useIdSelection } from '@/shared/hooks/useIdSelection';
import { GarmentFilters } from '@/features/wardrobe/components/GarmentFilters';
import { GarmentGrid } from '@/features/wardrobe/components/GarmentGrid';
import { useGarments } from '@/features/wardrobe/hooks';
import { useGarmentFilter } from '@/features/wardrobe/useGarmentFilter';
import { isComposeState } from '../composeState';
import { SelectedPiecesTray } from '../components/SelectedPiecesTray';
import { SaveOutfitSheet, type OutfitDetails } from '../components/SaveOutfitSheet';
import { useSaveOutfit } from '../hooks';
import styles from './ComposeOutfitScreen.module.css';

/** Création manuelle : on choisit les pièces, puis on nomme et classe la tenue à l'enregistrement. */
export function ComposeOutfitScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { data: garments = [], isLoading } = useGarments();
  const save = useSaveOutfit();
  const filter = useGarmentFilter(garments);
  const preselected = isComposeState(location.state) ? location.state.garmentIds : [];
  const { ids: selected, toggle } = useIdSelection(preselected);
  const [isSheetOpen, setSheetOpen] = useState(false);

  const selectedGarments = garments.filter((g) => selected.has(g.id));
  const canSave = selected.size >= MIN_OUTFIT_PIECES;

  const handleSave = ({ title, season, occasion, isFavorite }: OutfitDetails) =>
    save.mutate(
      {
        draft: {
          title: title.trim() || TEXTS.outfits.defaultManualTitle,
          description: '',
          garmentIds: selectedGarments.map((g) => g.id),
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
      {selected.size > 0 && (
        <div className={styles.bottomBar}>
          <SelectedPiecesTray garments={selectedGarments} onRemove={(g) => toggle(g.id)} />
          {canSave && <Button fullWidth icon="check" onClick={() => setSheetOpen(true)}>{TEXTS.outfits.saveOutfit}</Button>}
        </div>
      )}
      {isSheetOpen && <SaveOutfitSheet isSaving={save.isPending} hasError={save.isError} onClose={() => setSheetOpen(false)} onSave={handleSave} />}
    </>
  );
}

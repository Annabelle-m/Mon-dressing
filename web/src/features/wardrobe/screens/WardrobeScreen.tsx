import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { garmentDetailPath, ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import type { FocusLocationState } from '@/features/outfits/focusState';
import type { ComposeLocationState } from '@/features/outfits/composeState';
import { useIdSelection } from '@/shared/hooks/useIdSelection';
import { Button } from '@/shared/components/Button/Button';
import { Icon } from '@/shared/components/Icon/Icon';
import { ScreenHeader, screenHeaderStyles } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { ForgottenBanner } from '@/features/usage/components/ForgottenBanner';
import { GarmentFilters } from '../components/GarmentFilters';
import { GarmentGrid } from '../components/GarmentGrid';
import { SelectionBar } from '../components/SelectionBar';
import { useGarments, useLoadDemoGarments } from '../hooks';
import { useGarmentFilter } from '../useGarmentFilter';
import styles from './WardrobeScreen.module.css';

export function WardrobeScreen() {
  const navigate = useNavigate();
  const { data: garments = [], isLoading, isError } = useGarments();
  const loadDemo = useLoadDemoGarments();
  const filter = useGarmentFilter(garments);
  const selection = useIdSelection();
  const [selecting, setSelecting] = useState(false);
  const isEmpty = !isLoading && !isError && garments.length === 0;

  const toggleSelecting = () => {
    selection.clear();
    setSelecting((value) => !value);
  };

  const createOutfit = () => {
    const state: ComposeLocationState = { garmentIds: [...selection.ids] };
    navigate(ROUTES.outfitCompose, { state });
  };

  return (
    <>
      <ScreenHeader
        title={TEXTS.wardrobe.title}
        actions={
          <>
            {garments.length > 0 && (
              <button type="button" className={screenHeaderStyles.iconButton} onClick={toggleSelecting} aria-pressed={selecting} aria-label={selecting ? TEXTS.wardrobe.cancelSelect : TEXTS.wardrobe.select}>
                <Icon name={selecting ? 'close' : 'hanger'} />
              </button>
            )}
            <button type="button" className={screenHeaderStyles.iconButton} onClick={() => navigate(ROUTES.wardrobeAdd)} aria-label={TEXTS.wardrobe.addTitle}>
              <Icon name="plus" />
            </button>
          </>
        }
      />
      {isLoading && <ScreenMessage>{TEXTS.common.loading}</ScreenMessage>}
      {isError && <ScreenMessage>{TEXTS.common.error}</ScreenMessage>}
      {isEmpty && (
        <div className={styles.empty}>
          <Icon name="hanger" size={40} />
          <p>{TEXTS.wardrobe.empty}</p>
          <Button icon="plus" onClick={() => navigate(ROUTES.wardrobeAdd)}>{TEXTS.wardrobe.emptyCta}</Button>
          <Button variant="secondary" loading={loadDemo.isPending} onClick={() => loadDemo.mutate()}>{TEXTS.wardrobe.loadDemo}</Button>
        </div>
      )}
      {garments.length > 0 && (
        <>
          <GarmentFilters season={filter.season} onSeasonChange={filter.setSeason} category={filter.category} subcategory={filter.subcategory} onCategoryChange={filter.setCategory} onSubcategoryChange={filter.setSubcategory} />
          <ForgottenBanner />
          <div className={styles.meta}>
            <p className={styles.count}>{filter.visible.length} {TEXTS.wardrobe.piecesCount}</p>
            {filter.isFiltered && <button type="button" className={styles.reset} onClick={filter.reset}>{TEXTS.wardrobe.resetFilters}</button>}
          </div>
          {filter.visible.length === 0 && <ScreenMessage>{TEXTS.wardrobe.emptyFilter}</ScreenMessage>}
          <GarmentGrid
            garments={filter.visible}
            selectedIds={selecting ? selection.ids : undefined}
            onCreateOutfit={selecting ? undefined : (g) => navigate(ROUTES.outfitNew, { state: { focusId: g.id } satisfies FocusLocationState })}
            onSelect={(g) => (selecting ? selection.toggle(g.id) : navigate(garmentDetailPath(g.id)))}
          />
          {selecting && <SelectionBar selected={garments.filter((g) => selection.ids.has(g.id))} onRemove={(g) => selection.toggle(g.id)} onCreateOutfit={createOutfit} />}
        </>
      )}
    </>
  );
}

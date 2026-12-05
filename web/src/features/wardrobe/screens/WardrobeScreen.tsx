import { useNavigate } from 'react-router-dom';
import { garmentDetailPath, ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { Icon } from '@/shared/components/Icon/Icon';
import { ScreenHeader, screenHeaderStyles } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { GarmentFilters } from '../components/GarmentFilters';
import { GarmentGrid } from '../components/GarmentGrid';
import { useGarments, useLoadDemoGarments } from '../hooks';
import { useGarmentFilter } from '../useGarmentFilter';
import styles from './WardrobeScreen.module.css';

export function WardrobeScreen() {
  const navigate = useNavigate();
  const { data: garments = [], isLoading, isError } = useGarments();
  const loadDemo = useLoadDemoGarments();
  const filter = useGarmentFilter(garments);
  const isEmpty = !isLoading && !isError && garments.length === 0;

  return (
    <>
      <ScreenHeader
        title={TEXTS.wardrobe.title}
        actions={
          <button type="button" className={screenHeaderStyles.iconButton} onClick={() => navigate(ROUTES.wardrobeAdd)} aria-label={TEXTS.wardrobe.addTitle}>
            <Icon name="plus" />
          </button>
        }
      />
      {garments.length > 0 && <p className={styles.count}>{garments.length} {TEXTS.wardrobe.piecesCount}</p>}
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
          <div className={styles.spacer} />
          {filter.visible.length === 0 && <ScreenMessage>{TEXTS.wardrobe.emptyFilter}</ScreenMessage>}
          <GarmentGrid garments={filter.visible} onSelect={(g) => navigate(garmentDetailPath(g.id))} />
        </>
      )}
    </>
  );
}

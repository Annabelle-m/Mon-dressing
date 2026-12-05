import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { Icon } from '@/shared/components/Icon/Icon';
import { ScreenHeader, screenHeaderStyles } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { GarmentFilters } from '../components/GarmentFilters';
import { GarmentGrid } from '../components/GarmentGrid';
import { useDeleteGarment, useGarments } from '../hooks';
import { useGarmentFilter } from '../useGarmentFilter';
import type { Garment } from '../types';

export function WardrobeScreen() {
  const navigate = useNavigate();
  const { data: garments = [], isLoading, isError } = useGarments();
  const deleteGarment = useDeleteGarment();
  const filter = useGarmentFilter(garments);
  const { visible } = filter;

  const handleSelect = (garment: Garment) => {
    if (window.confirm(`${TEXTS.wardrobe.deleteConfirm}\n${garment.name}`)) deleteGarment.mutate(garment);
  };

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
      <GarmentFilters category={filter.category} subcategory={filter.subcategory} onCategoryChange={filter.setCategory} onSubcategoryChange={filter.setSubcategory} />
      <div style={{ height: 'var(--space-3)' }} />
      {isLoading && <ScreenMessage>{TEXTS.common.loading}</ScreenMessage>}
      {isError && <ScreenMessage>{TEXTS.common.error}</ScreenMessage>}
      {!isLoading && !isError && visible.length === 0 && <ScreenMessage>{TEXTS.wardrobe.empty}</ScreenMessage>}
      <GarmentGrid garments={visible} onSelect={handleSelect} />
    </>
  );
}

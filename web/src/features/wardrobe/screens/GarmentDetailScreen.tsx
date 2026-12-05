import { useNavigate, useParams } from 'react-router-dom';
import { SUBCATEGORY_LABELS } from '@/core/constants/garment';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { cx } from '@/core/utils/cx';
import { Icon } from '@/shared/components/Icon/Icon';
import { ScreenHeader, screenHeaderStyles } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { GarmentForm } from '../components/GarmentForm';
import { useDeleteGarment, useGarments, useUpdateGarment } from '../hooks';
import styles from './GarmentDetailScreen.module.css';

const SUBTITLE_SEPARATOR = ' · ';

/** Fiche d'un vêtement : modification des informations, activation, suppression. */
export function GarmentDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: garments = [], isLoading } = useGarments();
  const update = useUpdateGarment();
  const remove = useDeleteGarment();

  const garment = garments.find((g) => g.id === id);
  if (isLoading) return <ScreenMessage>{TEXTS.common.loading}</ScreenMessage>;
  if (!garment) return <ScreenMessage>{TEXTS.common.error}</ScreenMessage>;

  const subtitle = [garment.brand, garment.subcategory ? SUBCATEGORY_LABELS[garment.subcategory] : '', garment.size]
    .filter(Boolean)
    .join(SUBTITLE_SEPARATOR);

  const handleDelete = () => {
    if (window.confirm(`${TEXTS.wardrobe.deleteConfirm}\n${garment.name}`)) {
      remove.mutate(garment, { onSuccess: () => navigate(ROUTES.wardrobe, { replace: true }) });
    }
  };

  return (
    <>
      <ScreenHeader
        title={TEXTS.wardrobe.detailTitle}
        showBack
        actions={
          <button type="button" className={cx(screenHeaderStyles.iconButton, screenHeaderStyles.plain)} onClick={handleDelete} aria-label={TEXTS.common.delete}>
            <Icon name="trash" />
          </button>
        }
      />
      <div className={styles.heading}>
        <h2 className={styles.name}>{garment.name}</h2>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      <GarmentForm
        key={garment.id}
        previewUrl={garment.imageUrl}
        initial={garment}
        saving={update.isPending}
        submitLabel={TEXTS.wardrobe.saveChanges}
        onSubmit={(changes) => update.mutate({ id: garment.id, garment: changes }, { onSuccess: () => navigate(ROUTES.wardrobe) })}
        onCancel={() => navigate(ROUTES.wardrobe)}
      />
      {update.isError && <ScreenMessage>{TEXTS.common.error}</ScreenMessage>}
    </>
  );
}

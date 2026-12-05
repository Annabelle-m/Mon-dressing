import { useNavigate, useParams } from 'react-router-dom';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { GarmentForm } from '../components/GarmentForm';
import { useDeleteGarment, useGarments, useUpdateGarment } from '../hooks';
import type { Garment } from '../types';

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

  const handleDelete = (target: Garment) => {
    if (window.confirm(`${TEXTS.wardrobe.deleteConfirm}\n${target.name}`)) {
      remove.mutate(target, { onSuccess: () => navigate(ROUTES.wardrobe, { replace: true }) });
    }
  };

  return (
    <>
      <ScreenHeader title={TEXTS.wardrobe.detailTitle} showBack />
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
      <Button variant="ghost" icon="trash" fullWidth onClick={() => handleDelete(garment)}>{TEXTS.common.delete}</Button>
    </>
  );
}

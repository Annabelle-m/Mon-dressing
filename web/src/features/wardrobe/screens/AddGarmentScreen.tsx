import { useState, type ChangeEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FORMALITY_DEFAULT, GarmentCategory } from '@/core/constants/garment';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { resizeImage } from '@/core/utils/image';
import { LoadingPanel } from '@/shared/components/LoadingPanel/LoadingPanel';
import { Icon } from '@/shared/components/Icon/Icon';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { GarmentForm } from '../components/GarmentForm';
import { PhotoVersionPicker } from '../components/PhotoVersionPicker';
import { useAnalyzeGarment, useCreateGarment } from '../hooks';
import { usePhotoVersions } from '../photo/usePhotoVersions';
import type { GarmentDraft } from '@/features/stylist/types';
import type { NewGarment } from '../types';
import styles from './AddGarmentScreen.module.css';

const EMPTY_GARMENT: NewGarment = {
  name: '',
  brand: '',
  size: '',
  isActive: true,
  category: GarmentCategory.Tops,
  subcategory: null,
  colors: [],
  formality: FORMALITY_DEFAULT,
  seasons: [],
  occasions: [],
};

export function AddGarmentScreen() {
  const navigate = useNavigate();
  /** Pièce évoquée dans le chat : pré-remplit le formulaire (la photo reste à ajouter). */
  const chatDraft = (useLocation().state as { draft?: GarmentDraft } | null)?.draft;
  const analyze = useAnalyzeGarment();
  const create = useCreateGarment();
  const [original, setOriginal] = useState<Blob | null>(null);
  /** Version de la photo choisie (studio, détourée ou originale) : c'est elle qui est enregistrée. */
  const [image, setImage] = useState<Blob | null>(null);
  const photo = usePhotoVersions(original);

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const resized = await resizeImage(file);
    setOriginal(resized);
    setImage(resized);
    analyze.mutate(resized);
  };

  const handleSubmit = (garment: NewGarment) =>
    create.mutate({ garment, image: image ?? original! }, { onSuccess: () => navigate(ROUTES.wardrobe) });

  return (
    <>
      <ScreenHeader title={TEXTS.wardrobe.addTitle} showBack />
      {!original && (
        <label className={styles.picker}>
          <Icon name="camera" size={36} />
          <span>{TEXTS.wardrobe.pickPhoto}</span>
          <input className={styles.hidden} type="file" accept="image/*" capture="environment" onChange={handleFile} />
        </label>
      )}
      {original && analyze.isPending && <LoadingPanel imageUrl={photo.options.original?.url} steps={TEXTS.analysis.steps} reassurance={TEXTS.analysis.reassurance} />}
      {original && !analyze.isPending && (
        <>
          {analyze.isError && <p className={styles.notice}>{TEXTS.wardrobe.analyzeFailed}</p>}
          <GarmentForm
            renderPhoto={(draft) => <PhotoVersionPicker photo={photo} alt={draft.name} inactive={!draft.isActive} onChange={setImage} />}
            initial={{ ...EMPTY_GARMENT, ...chatDraft, ...analyze.data }}
            saving={create.isPending}
            onSubmit={handleSubmit}
            onCancel={() => navigate(ROUTES.wardrobe)}
          />
          {create.isError && <ScreenMessage>{TEXTS.common.error}</ScreenMessage>}
        </>
      )}
    </>
  );
}

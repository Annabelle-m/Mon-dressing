import { useEffect, useState, type ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { FORMALITY_DEFAULT, GarmentCategory } from '@/core/constants/garment';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { resizeImage } from '@/core/utils/image';
import { Icon } from '@/shared/components/Icon/Icon';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { GarmentForm } from '../components/GarmentForm';
import { useAnalyzeGarment, useCreateGarment } from '../hooks';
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

interface Picked {
  image: Blob;
  previewUrl: string;
}

export function AddGarmentScreen() {
  const navigate = useNavigate();
  const analyze = useAnalyzeGarment();
  const create = useCreateGarment();
  const [picked, setPicked] = useState<Picked | null>(null);

  useEffect(() => () => { if (picked) URL.revokeObjectURL(picked.previewUrl); }, [picked]);

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const image = await resizeImage(file);
    setPicked({ image, previewUrl: URL.createObjectURL(image) });
    analyze.mutate(image);
  };

  const handleSubmit = (garment: NewGarment) =>
    create.mutate({ garment, image: picked!.image }, { onSuccess: () => navigate(ROUTES.wardrobe) });

  return (
    <>
      <ScreenHeader title={TEXTS.wardrobe.addTitle} showBack />
      {!picked && (
        <label className={styles.picker}>
          <Icon name="camera" size={36} />
          <span>{TEXTS.wardrobe.pickPhoto}</span>
          <input className={styles.hidden} type="file" accept="image/*" capture="environment" onChange={handleFile} />
        </label>
      )}
      {picked && analyze.isPending && <ScreenMessage>{TEXTS.wardrobe.analyzing}</ScreenMessage>}
      {picked && !analyze.isPending && (
        <>
          {analyze.isError && <p className={styles.notice}>{TEXTS.wardrobe.analyzeFailed}</p>}
          <GarmentForm
            previewUrl={picked.previewUrl}
            initial={{ ...EMPTY_GARMENT, ...analyze.data }}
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

import { useNavigate } from 'react-router-dom';
import { garmentDetailPath } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { GarmentGrid } from '@/features/wardrobe/components/GarmentGrid';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { useForgottenGarments } from '../hooks';
import styles from './ForgottenScreen.module.css';

export function ForgottenScreen() {
  const navigate = useNavigate();
  const forgotten = useForgottenGarments();
  return (
    <>
      <ScreenHeader title={TEXTS.forgotten.title} showBack />
      {forgotten.length === 0 ? (
        <ScreenMessage>{TEXTS.forgotten.empty}</ScreenMessage>
      ) : (
        <>
          <p className={styles.hint}>{TEXTS.forgotten.hint}</p>
          <GarmentGrid garments={forgotten.map((item) => item.garment)} onSelect={(g) => navigate(garmentDetailPath(g.id))} />
        </>
      )}
    </>
  );
}

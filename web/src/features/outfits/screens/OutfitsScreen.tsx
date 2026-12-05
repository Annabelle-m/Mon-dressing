import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { SavedOutfitList } from '../components/SavedOutfitList';
import { useOutfits } from '../hooks';
import styles from './OutfitsScreen.module.css';

export function OutfitsScreen() {
  const navigate = useNavigate();
  const { data: outfits = [], isLoading } = useOutfits();
  return (
    <>
      <ScreenHeader title={TEXTS.outfits.title} />
      <div className={styles.actions}>
        <Button variant="secondary" icon="plus" fullWidth onClick={() => navigate(ROUTES.outfitCompose)}>{TEXTS.outfits.compose}</Button>
        <Button icon="sparkle" fullWidth onClick={() => navigate(ROUTES.outfitNew)}>{TEXTS.outfits.generateAi}</Button>
      </div>
      {isLoading ? <ScreenMessage>{TEXTS.common.loading}</ScreenMessage> : <SavedOutfitList outfits={outfits} emptyText={TEXTS.outfits.empty} />}
    </>
  );
}

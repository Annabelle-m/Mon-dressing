import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { Icon } from '@/shared/components/Icon/Icon';
import { ScreenHeader, screenHeaderStyles } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { SavedOutfitList } from '../components/SavedOutfitList';
import { useOutfits } from '../hooks';

export function OutfitsScreen() {
  const navigate = useNavigate();
  const { data: outfits = [], isLoading } = useOutfits();
  return (
    <>
      <ScreenHeader
        title={TEXTS.outfits.title}
        actions={
          <button type="button" className={screenHeaderStyles.iconButton} onClick={() => navigate(ROUTES.outfitNew)} aria-label={TEXTS.outfits.newTitle}>
            <Icon name="plus" />
          </button>
        }
      />
      {isLoading ? <ScreenMessage>{TEXTS.common.loading}</ScreenMessage> : <SavedOutfitList outfits={outfits} emptyText={TEXTS.outfits.empty} />}
    </>
  );
}

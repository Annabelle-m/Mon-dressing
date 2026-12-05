import { TEXTS } from '@/core/constants/texts';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { SavedOutfitList } from '@/features/outfits/components/SavedOutfitList';
import { useOutfits } from '@/features/outfits/hooks';

export function FavoritesScreen() {
  const { data: outfits = [], isLoading } = useOutfits();
  return (
    <>
      <ScreenHeader title={TEXTS.favorites.title} />
      {isLoading ? (
        <ScreenMessage>{TEXTS.common.loading}</ScreenMessage>
      ) : (
        <SavedOutfitList outfits={outfits.filter((o) => o.isFavorite)} emptyText={TEXTS.favorites.empty} />
      )}
    </>
  );
}

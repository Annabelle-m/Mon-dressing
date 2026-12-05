import { outfitDetailPath } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { Button } from '@/shared/components/Button/Button';
import { useGarments } from '@/features/wardrobe/hooks';
import { useDeleteOutfit, useSetFavorite } from '../hooks';
import { resolveGarments } from '../garmentLookup';
import type { Outfit } from '../types';
import { FavoriteButton } from './FavoriteButton';
import { useOutfitFilter } from '../useOutfitFilter';
import { OutfitCard } from './OutfitCard';
import { OutfitFilters } from './OutfitFilters';

interface SavedOutfitListProps {
  outfits: Outfit[];
  emptyText: string;
}

export function SavedOutfitList({ outfits, emptyText }: SavedOutfitListProps) {
  const { data: garments = [] } = useGarments();
  const setFavorite = useSetFavorite();
  const remove = useDeleteOutfit();
  const filter = useOutfitFilter(outfits, garments);

  if (outfits.length === 0) return <ScreenMessage>{emptyText}</ScreenMessage>;
  return (
    <>
      <OutfitFilters season={filter.season} occasion={filter.occasion} onSeasonChange={filter.setSeason} onOccasionChange={filter.setOccasion} />
      {filter.visible.length === 0 && <ScreenMessage>{TEXTS.outfits.noMatch}</ScreenMessage>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      {filter.visible.map((outfit) => (
        <OutfitCard
          key={outfit.id}
          outfit={outfit}
          garments={resolveGarments(outfit.garmentIds, garments)}
          to={outfitDetailPath(outfit.id)}
          actions={
            <>
              <Button variant="ghost" icon="trash" onClick={() => remove.mutate(outfit.id)}>{TEXTS.common.delete}</Button>
              <FavoriteButton active={outfit.isFavorite} label={TEXTS.nav.favorites} onClick={() => setFavorite.mutate({ id: outfit.id, isFavorite: !outfit.isFavorite })} />
            </>
          }
        />
      ))}
      </div>
    </>
  );
}

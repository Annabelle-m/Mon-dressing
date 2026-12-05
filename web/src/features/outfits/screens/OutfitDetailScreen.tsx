import { useParams } from 'react-router-dom';
import { TEXTS } from '@/core/constants/texts';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { useGarments } from '@/features/wardrobe/hooks';
import { FavoriteButton } from '../components/FavoriteButton';
import { resolveGarments } from '../garmentLookup';
import { useOutfits, useSetFavorite } from '../hooks';
import styles from './OutfitDetailScreen.module.css';

export function OutfitDetailScreen() {
  const { id } = useParams();
  const { data: outfits = [], isLoading } = useOutfits();
  const { data: garments = [] } = useGarments();
  const setFavorite = useSetFavorite();

  const outfit = outfits.find((o) => o.id === id);
  if (isLoading) return <ScreenMessage>{TEXTS.common.loading}</ScreenMessage>;
  if (!outfit) return <ScreenMessage>{TEXTS.common.error}</ScreenMessage>;

  return (
    <>
      <ScreenHeader
        title={TEXTS.outfits.detailTitle}
        showBack
        actions={<FavoriteButton active={outfit.isFavorite} label={TEXTS.nav.favorites} onClick={() => setFavorite.mutate({ id: outfit.id, isFavorite: !outfit.isFavorite })} />}
      />
      <div className={styles.layout}>
        {resolveGarments(outfit.garmentIds, garments).map((g) => (
          <img key={g.id} className={styles.piece} src={g.imageUrl} alt={g.name} />
        ))}
      </div>
      <h2 className={styles.title}>{outfit.title}</h2>
      <p className={styles.description}>{outfit.description}</p>
    </>
  );
}

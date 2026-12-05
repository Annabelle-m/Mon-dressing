import { useParams } from 'react-router-dom';
import { TEXTS } from '@/core/constants/texts';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { useGarments } from '@/features/wardrobe/hooks';
import { OCCASION_LABELS, SEASON_LABELS } from '@/core/constants/garment';
import { EditableTitle } from '../components/EditableTitle';
import { FavoriteButton } from '../components/FavoriteButton';
import { OutfitCollage } from '../components/OutfitCollage';
import { OutfitPieces } from '../components/OutfitPieces';
import { OptionGroup } from '../components/OptionGroup';
import { resolveGarments } from '../garmentLookup';
import { useOutfits, useRenameOutfit, useSetFavorite, useUpdateOutfitMeta } from '../hooks';
import styles from './OutfitDetailScreen.module.css';

export function OutfitDetailScreen() {
  const { id } = useParams();
  const { data: outfits = [], isLoading } = useOutfits();
  const { data: garments = [] } = useGarments();
  const setFavorite = useSetFavorite();
  const rename = useRenameOutfit();
  const updateMeta = useUpdateOutfitMeta();

  const outfit = outfits.find((o) => o.id === id);
  const pieces = outfit ? resolveGarments(outfit.garmentIds, garments) : [];
  if (isLoading) return <ScreenMessage>{TEXTS.common.loading}</ScreenMessage>;
  if (!outfit) return <ScreenMessage>{TEXTS.common.error}</ScreenMessage>;

  return (
    <>
      <ScreenHeader
        title={TEXTS.outfits.detailTitle}
        showBack
        actions={<FavoriteButton active={outfit.isFavorite} label={TEXTS.nav.favorites} onClick={() => setFavorite.mutate({ id: outfit.id, isFavorite: !outfit.isFavorite })} />}
      />
      <OutfitCollage garments={pieces} />
      <div className={styles.titleRow}>
        <EditableTitle title={outfit.title} saving={rename.isPending} onSave={(title) => rename.mutate({ id: outfit.id, title })} />
      </div>
      {outfit.description && <p className={styles.description}>{outfit.description}</p>}
      <OutfitPieces garments={pieces} />
      <section className={styles.meta}>
        <h3 className={styles.metaTitle}>{TEXTS.outfits.metaTitle}</h3>
        <OptionGroup label={TEXTS.outfits.season} labels={SEASON_LABELS} value={outfit.season} onChange={(season) => updateMeta.mutate({ id: outfit.id, season, occasion: outfit.occasion })} />
        <OptionGroup label={TEXTS.outfits.style} labels={OCCASION_LABELS} value={outfit.occasion} onChange={(occasion) => updateMeta.mutate({ id: outfit.id, season: outfit.season, occasion })} />
      </section>
    </>
  );
}

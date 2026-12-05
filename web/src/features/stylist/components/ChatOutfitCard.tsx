import { TEXTS } from '@/core/constants/texts';
import { FavoriteButton } from '@/features/outfits/components/FavoriteButton';
import { OutfitCollage } from '@/features/outfits/components/OutfitCollage';
import { useOutfits, useSaveOutfit } from '@/features/outfits/hooks';
import type { Garment } from '@/features/wardrobe/types';
import type { ChatOutfit } from '../types';
import styles from './ChatOutfitCard.module.css';

const compositionKey = (ids: string[]): string => [...ids].sort().join();

/** Tenue du chat : planche + bouton pour la garder en favori. */
export function ChatOutfitCard({ outfit, garments }: { outfit: ChatOutfit; garments: Garment[] }) {
  const { data: saved = [] } = useOutfits();
  const save = useSaveOutfit();
  const isSaved = saved.some((s) => s.isFavorite && compositionKey(s.garmentIds) === compositionKey(outfit.garmentIds));

  const handleSave = () =>
    save.mutate({
      draft: { title: TEXTS.stylist.outfitTitle, description: '', garmentIds: outfit.garmentIds, occasion: null, season: null, score: outfit.score, source: 'ai' },
      isFavorite: true,
    });

  return (
    <div className={styles.card}>
      <OutfitCollage garments={garments} />
      <div className={styles.actions}>
        <span className={styles.label}>{TEXTS.stylist.keepOutfit}</span>
        <FavoriteButton active={isSaved} onClick={isSaved ? () => undefined : handleSave} label={TEXTS.stylist.keepOutfit} />
      </div>
    </div>
  );
}

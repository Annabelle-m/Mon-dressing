import { TEXTS } from '@/core/constants/texts';
import type { Garment } from '@/features/wardrobe/types';
import styles from './SelectedPiecesTray.module.css';

interface SelectedPiecesTrayProps {
  garments: Garment[];
  onRemove: (garment: Garment) => void;
}

/** Pièces déjà choisies, en miniatures : toucher une miniature la retire de la tenue. */
export function SelectedPiecesTray({ garments, onRemove }: SelectedPiecesTrayProps) {
  return (
    <div className={styles.tray}>
      {garments.map((garment) => (
        <button key={garment.id} type="button" className={styles.thumb} onClick={() => onRemove(garment)} aria-label={`${TEXTS.outfits.removePiece} ${garment.name}`}>
          <img src={garment.imageUrl} alt="" />
        </button>
      ))}
    </div>
  );
}

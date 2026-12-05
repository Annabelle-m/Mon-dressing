import { MIN_OUTFIT_PIECES } from '@/core/constants/limits';
import { TEXTS } from '@/core/constants/texts';
import { SelectedPiecesTray } from '@/features/outfits/components/SelectedPiecesTray';
import { Button } from '@/shared/components/Button/Button';
import type { Garment } from '../types';
import styles from './SelectionBar.module.css';

interface SelectionBarProps {
  selected: Garment[];
  onRemove: (garment: Garment) => void;
  onCreateOutfit: () => void;
}

/** Barre d'action du mode sélection : compteur + création d'une tenue. */
export function SelectionBar({ selected, onRemove, onCreateOutfit }: SelectionBarProps) {
  const count = selected.length;
  return (
    <div className={styles.bar}>
      {count > 0 && <SelectedPiecesTray garments={selected} onRemove={onRemove} />}
      <div className={styles.row}>
        <span className={styles.count}>{count} {TEXTS.outfits.selectedCount}</span>
        <Button icon="hanger" disabled={count < MIN_OUTFIT_PIECES} onClick={onCreateOutfit}>{TEXTS.wardrobe.createOutfit}</Button>
      </div>
    </div>
  );
}

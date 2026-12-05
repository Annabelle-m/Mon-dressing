import { MIN_OUTFIT_PIECES } from '@/core/constants/limits';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import styles from './SelectionBar.module.css';

interface SelectionBarProps {
  count: number;
  onCreateOutfit: () => void;
}

/** Barre d'action du mode sélection : compteur + création d'une tenue. */
export function SelectionBar({ count, onCreateOutfit }: SelectionBarProps) {
  return (
    <div className={styles.bar}>
      <span className={styles.count}>{count} {TEXTS.outfits.selectedCount}</span>
      <Button icon="outfit" disabled={count < MIN_OUTFIT_PIECES} onClick={onCreateOutfit}>{TEXTS.wardrobe.createOutfit}</Button>
    </div>
  );
}

import { cx } from '@/core/utils/cx';
import type { Garment } from '../types';
import styles from './GarmentGrid.module.css';

interface GarmentGridProps {
  garments: Garment[];
  onSelect?: (garment: Garment) => void;
  /** Identifiants mis en évidence (mode sélection). */
  selectedIds?: ReadonlySet<string>;
}

export function GarmentGrid({ garments, onSelect, selectedIds }: GarmentGridProps) {
  return (
    <div className={styles.grid}>
      {garments.map((garment) => (
        <button
          key={garment.id}
          type="button"
          className={cx(styles.card, selectedIds?.has(garment.id) && styles.selected)}
          aria-pressed={selectedIds ? selectedIds.has(garment.id) : undefined}
          onClick={() => onSelect?.(garment)}
        >
          <img className={styles.image} src={garment.imageUrl} alt={garment.name} loading="lazy" />
        </button>
      ))}
    </div>
  );
}

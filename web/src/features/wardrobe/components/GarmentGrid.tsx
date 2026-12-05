import type { Garment } from '../types';
import styles from './GarmentGrid.module.css';

interface GarmentGridProps {
  garments: Garment[];
  onSelect?: (garment: Garment) => void;
}

export function GarmentGrid({ garments, onSelect }: GarmentGridProps) {
  return (
    <div className={styles.grid}>
      {garments.map((garment) => (
        <button key={garment.id} type="button" className={styles.card} onClick={() => onSelect?.(garment)}>
          <img className={styles.image} src={garment.imageUrl} alt={garment.name} loading="lazy" />
        </button>
      ))}
    </div>
  );
}

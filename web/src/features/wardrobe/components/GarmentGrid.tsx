import { SUBCATEGORY_LABELS } from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { cx } from '@/core/utils/cx';
import { Icon } from '@/shared/components/Icon/Icon';
import type { Garment } from '../types';
import styles from './GarmentGrid.module.css';

interface GarmentGridProps {
  garments: Garment[];
  onSelect?: (garment: Garment) => void;
  /** Identifiants mis en évidence (mode sélection). */
  selectedIds?: ReadonlySet<string>;
  /** Si fourni, un bouton en haut à droite de chaque pièce lance la génération de tenues autour d'elle. */
  onCreateOutfit?: (garment: Garment) => void;
}

const caption = (g: Garment): string => g.brand || (g.subcategory ? SUBCATEGORY_LABELS[g.subcategory] : '') || g.name;

export function GarmentGrid({ garments, onSelect, selectedIds, onCreateOutfit }: GarmentGridProps) {
  return (
    <div className={styles.grid}>
      {garments.map((garment) => (
        <div key={garment.id} className={styles.item}>
          <button
            type="button"
            className={cx(styles.card, selectedIds?.has(garment.id) && styles.selected, !garment.isActive && styles.inactive)}
            aria-pressed={selectedIds ? selectedIds.has(garment.id) : undefined}
            onClick={() => onSelect?.(garment)}
          >
            <img className={styles.image} src={garment.imageUrl} alt={garment.name} loading="lazy" />
            {!garment.isActive && <span className={styles.badge}>{TEXTS.wardrobe.inactive}</span>}
            <span className={styles.caption}>{caption(garment)}</span>
          </button>
          {onCreateOutfit && (
            <button type="button" className={styles.outfitButton} aria-label={TEXTS.outfits.createAround} onClick={() => onCreateOutfit(garment)}>
              <Icon name="sparkle" size={18} />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

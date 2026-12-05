import { useMemo } from 'react';
import type { Garment } from '@/features/wardrobe/types';
import { boardAspectRatio, layoutCollage } from '../collageLayout';
import styles from './OutfitCollage.module.css';

/** Visuel de la tenue façon planche de tendance, pour mieux se projeter. */
export function OutfitCollage({ garments }: { garments: Garment[] }) {
  const placements = useMemo(() => layoutCollage(garments), [garments]);
  return (
    <div className={styles.board} style={{ aspectRatio: boardAspectRatio(placements.length) }}>
      {placements.map(({ garment, rect }) => (
        <img
          key={garment.id}
          className={styles.piece}
          src={garment.imageUrl}
          alt={garment.name}
          style={{ left: `${rect.x}%`, top: `${rect.y}%`, width: `${rect.w}%`, height: `${rect.h}%`, zIndex: rect.z }}
        />
      ))}
    </div>
  );
}

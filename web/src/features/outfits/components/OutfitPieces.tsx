import { Link } from 'react-router-dom';
import { garmentDetailPath } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import type { Garment } from '@/features/wardrobe/types';
import styles from './OutfitPieces.module.css';

/** Les pièces de la tenue, en petit sous le visuel (touchez une pièce pour ouvrir sa fiche). */
export function OutfitPieces({ garments }: { garments: Garment[] }) {
  return (
    <section className={styles.section}>
      <h3 className={styles.title}>{TEXTS.outfits.pieces}</h3>
      <div className={styles.grid}>
        {garments.map((garment) => (
          <Link key={garment.id} to={garmentDetailPath(garment.id)} className={styles.tile}>
            <img className={styles.image} src={garment.imageUrl} alt="" loading="lazy" />
            <span className={styles.name}>{garment.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

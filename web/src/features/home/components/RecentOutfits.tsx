import { Link } from 'react-router-dom';
import { outfitDetailPath } from '@/core/constants/routes';
import { resolveGarments } from '@/features/outfits/garmentLookup';
import type { Outfit } from '@/features/outfits/types';
import type { Garment } from '@/features/wardrobe/types';
import styles from './Recent.module.css';

const THUMBS = 3;

export function RecentOutfits({ outfits, garments }: { outfits: Outfit[]; garments: Garment[] }) {
  return (
    <div className={styles.strip}>
      {outfits.map((outfit) => (
        <Link key={outfit.id} to={outfitDetailPath(outfit.id)} className={styles.outfit}>
          <div className={styles.thumbs}>
            {resolveGarments(outfit.garmentIds, garments).slice(0, THUMBS).map((g) => (
              <img key={g.id} src={g.imageUrl} alt={g.name} loading="lazy" />
            ))}
          </div>
          <span className={styles.name}>{outfit.title}</span>
        </Link>
      ))}
    </div>
  );
}

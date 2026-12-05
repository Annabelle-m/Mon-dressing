import { Link } from 'react-router-dom';
import { garmentDetailPath } from '@/core/constants/routes';
import type { Garment } from '@/features/wardrobe/types';
import styles from './Recent.module.css';

export const RecentGarments = ({ garments }: { garments: Garment[] }) => (
  <div className={styles.strip}>
    {garments.map((g) => (
      <Link key={g.id} to={garmentDetailPath(g.id)} className={styles.garment}>
        <img src={g.imageUrl} alt={g.name} loading="lazy" />
      </Link>
    ))}
  </div>
);

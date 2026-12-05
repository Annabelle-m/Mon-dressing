import { Link } from 'react-router-dom';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import styles from './StatsRow.module.css';

interface StatsRowProps {
  garments: number;
  outfits: number;
  favorites: number;
}

export function StatsRow({ garments, outfits, favorites }: StatsRowProps) {
  const items = [
    { to: ROUTES.wardrobe, value: garments, label: TEXTS.home.stats.garments },
    { to: ROUTES.outfits, value: outfits, label: TEXTS.home.stats.outfits },
    { to: ROUTES.favorites, value: favorites, label: TEXTS.home.stats.favorites },
  ];
  return (
    <div className={styles.row}>
      {items.map((item) => (
        <Link key={item.to} to={item.to} className={styles.item}>
          <span className={styles.value}>{item.value}</span>
          <span className={styles.label}>{item.label}</span>
        </Link>
      ))}
    </div>
  );
}

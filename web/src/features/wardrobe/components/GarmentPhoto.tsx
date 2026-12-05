import { TEXTS } from '@/core/constants/texts';
import { cx } from '@/core/utils/cx';
import styles from './GarmentPhoto.module.css';

interface GarmentPhotoProps {
  url: string;
  alt: string;
  inactive?: boolean;
}

export function GarmentPhoto({ url, alt, inactive = false }: GarmentPhotoProps) {
  return (
    <div className={styles.frame}>
      <img className={cx(styles.image, inactive && styles.dim)} src={url} alt={alt} />
      {inactive && <span className={styles.badge}>{TEXTS.wardrobe.inactive}</span>}
    </div>
  );
}

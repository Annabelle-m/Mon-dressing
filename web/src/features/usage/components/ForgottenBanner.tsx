import { Link } from 'react-router-dom';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { Icon } from '@/shared/components/Icon/Icon';
import { useForgottenGarments } from '../hooks';
import styles from './ForgottenBanner.module.css';

/** Lien discret vers les pièces oubliées, affiché seulement s'il y en a. */
export function ForgottenBanner() {
  const forgotten = useForgottenGarments();
  if (forgotten.length === 0) return null;
  return (
    <Link to={ROUTES.wardrobeForgotten} className={styles.banner}>
      <Icon name="hanger" size={18} />
      <span>{forgotten.length} {TEXTS.forgotten.link}</span>
    </Link>
  );
}

import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import styles from './HomeScreen.module.css';

export function HomeScreen() {
  const navigate = useNavigate();
  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>{TEXTS.home.heroTitle}</h1>
      <p>{TEXTS.home.heroText}</p>
      <div className={styles.actions}>
        <Button icon="sparkle" fullWidth onClick={() => navigate(ROUTES.outfitNew)}>{TEXTS.home.cta}</Button>
        <Button icon="plus" variant="secondary" fullWidth onClick={() => navigate(ROUTES.wardrobeAdd)}>{TEXTS.home.addGarment}</Button>
      </div>
    </section>
  );
}

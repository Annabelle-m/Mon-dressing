import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { Icon } from '@/shared/components/Icon/Icon';
import type { IconName } from '@/shared/components/Icon/icons';
import styles from './HomeScreen.module.css';

const SHORTCUTS: Array<{ to: string; icon: IconName; label: string }> = [
  { to: ROUTES.wardrobe, icon: 'hanger', label: TEXTS.home.shortcuts.wardrobe },
  { to: ROUTES.outfits, icon: 'calendar', label: TEXTS.home.shortcuts.outfits },
  { to: ROUTES.stylist, icon: 'chat', label: TEXTS.home.shortcuts.stylist },
  { to: ROUTES.favorites, icon: 'heart', label: TEXTS.home.shortcuts.favorites },
];

export function HomeScreen() {
  const navigate = useNavigate();
  return (
    <>
      <section className={styles.hero}>
        <h1 className={styles.title}>{TEXTS.home.heroTitle}</h1>
        <p>{TEXTS.home.heroText}</p>
        <Button icon="sparkle" onClick={() => navigate(ROUTES.outfitNew)}>{TEXTS.home.cta}</Button>
      </section>
      <nav className={styles.shortcuts}>
        {SHORTCUTS.map(({ to, icon, label }) => (
          <Link key={to} to={to} className={styles.shortcut}>
            <Icon name={icon} />
            {label}
          </Link>
        ))}
      </nav>
    </>
  );
}

import { NavLink } from 'react-router-dom';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { cx } from '@/core/utils/cx';
import { Icon } from '../Icon/Icon';
import type { IconName } from '../Icon/icons';
import styles from './BottomNav.module.css';

const NAV_ITEMS: Array<{ to: string; icon: IconName; label: string; end?: boolean }> = [
  { to: ROUTES.home, icon: 'home', label: TEXTS.nav.home, end: true },
  { to: ROUTES.wardrobe, icon: 'hanger', label: TEXTS.nav.wardrobe },
  { to: ROUTES.stylist, icon: 'sparkle', label: TEXTS.nav.stylist },
  { to: ROUTES.favorites, icon: 'heart', label: TEXTS.nav.favorites },
  { to: ROUTES.profile, icon: 'user', label: TEXTS.nav.profile },
];

export function BottomNav() {
  return (
    <nav className={styles.nav}>
      {NAV_ITEMS.map(({ to, icon, label, end }) => (
        <NavLink key={to} to={to} end={end} aria-label={label} className={({ isActive }) => cx(styles.link, isActive && styles.active)}>
          <Icon name={icon} />
        </NavLink>
      ))}
    </nav>
  );
}

import { Link } from 'react-router-dom';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { Icon } from '@/shared/components/Icon/Icon';
import type { IconName } from '@/shared/components/Icon/icons';
import styles from './QuickActions.module.css';

const A = TEXTS.home.actions;
const ACTIONS: Array<{ to: string; icon: IconName; title: string; hint: string; primary?: boolean }> = [
  { to: ROUTES.outfitNew, icon: 'sparkle', title: A.ai.title, hint: A.ai.hint, primary: true },
  { to: ROUTES.outfitCompose, icon: 'hanger', title: A.manual.title, hint: A.manual.hint },
  { to: ROUTES.wardrobeAdd, icon: 'plus', title: A.add.title, hint: A.add.hint },
];

export function QuickActions() {
  return (
    <nav className={styles.grid}>
      {ACTIONS.map(({ to, icon, title, hint, primary }) => (
        <Link key={to} to={to} className={primary ? styles.primary : styles.card}>
          <Icon name={icon} size={26} />
          <strong>{title}</strong>
          <span className={styles.hint}>{hint}</span>
        </Link>
      ))}
    </nav>
  );
}

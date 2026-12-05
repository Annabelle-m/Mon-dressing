import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { TEXTS } from '@/core/constants/texts';
import { cx } from '@/core/utils/cx';
import { Icon } from '../Icon/Icon';
import styles from './ScreenHeader.module.css';

interface ScreenHeaderProps {
  title: string;
  showBack?: boolean;
  actions?: ReactNode;
}

export function ScreenHeader({ title, showBack = false, actions }: ScreenHeaderProps) {
  const navigate = useNavigate();
  return (
    <header className={styles.header}>
      <div className={styles.side}>
        {showBack && (
          <button type="button" className={cx(styles.iconButton, styles.plain)} onClick={() => navigate(-1)} aria-label={TEXTS.common.back}>
            <Icon name="back" />
          </button>
        )}
      </div>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.side}>{actions}</div>
    </header>
  );
}

export { styles as screenHeaderStyles };

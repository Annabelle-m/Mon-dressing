import type { ReactNode } from 'react';
import { cx } from '@/core/utils/cx';
import { Icon } from '@/shared/components/Icon/Icon';
import styles from './Settings.module.css';

interface SettingsRowProps {
  label: string;
  value?: string;
  onClick?: () => void;
  danger?: boolean;
  /** Contenu libre sous le libellé (ex. choix du thème). */
  children?: ReactNode;
}

/** Ligne de réglage : libellé, valeur actuelle et flèche si elle est cliquable. */
export function SettingsRow({ label, value, onClick, danger = false, children }: SettingsRowProps) {
  const content = (
    <>
      <span className={styles.rowMain}>
        <span className={cx(styles.label, danger && styles.danger)}>{label}</span>
        {value && <span className={styles.value}>{value}</span>}
      </span>
      {onClick && <span className={styles.arrow}><Icon name="chevron" size={18} /></span>}
    </>
  );
  return (
    <div className={styles.row}>
      {onClick ? <button type="button" className={styles.rowButton} onClick={onClick}>{content}</button> : <div className={styles.rowButton}>{content}</div>}
      {children && <div className={styles.rowExtra}>{children}</div>}
    </div>
  );
}

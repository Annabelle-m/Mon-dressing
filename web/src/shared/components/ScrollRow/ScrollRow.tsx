import type { HTMLAttributes } from 'react';
import { cx } from '@/core/utils/cx';
import styles from './ScrollRow.module.css';

/** Ligne unique de bulles à faire défiler horizontalement (au lieu de passer à la ligne). */
export function ScrollRow({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx(styles.row, className)} {...rest} />;
}

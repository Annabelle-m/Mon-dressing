import type { ReactNode } from 'react';
import styles from './ScreenMessage.module.css';

export function ScreenMessage({ children }: { children: ReactNode }) {
  return <div className={styles.message}>{children}</div>;
}

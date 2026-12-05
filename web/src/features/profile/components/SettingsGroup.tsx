import type { ReactNode } from 'react';
import styles from './Settings.module.css';

interface SettingsGroupProps {
  title: string;
  children: ReactNode;
}

/** Catégorie du profil : un titre et une carte regroupant ses lignes. */
export function SettingsGroup({ title, children }: SettingsGroupProps) {
  return (
    <section className={styles.group}>
      <h2 className={styles.groupTitle}>{title}</h2>
      <div className={styles.card}>{children}</div>
    </section>
  );
}

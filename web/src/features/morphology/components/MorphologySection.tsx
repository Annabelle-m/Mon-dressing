import type { ReactNode } from 'react';
import styles from './MorphologySection.module.css';

interface MorphologySectionProps {
  title: string;
  hint?: string;
  children: ReactNode;
}

export function MorphologySection({ title, hint, children }: MorphologySectionProps) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{title}</h2>
      {hint && <p className={styles.hint}>{hint}</p>}
      {children}
    </section>
  );
}

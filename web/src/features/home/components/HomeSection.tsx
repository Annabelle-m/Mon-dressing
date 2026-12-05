import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { TEXTS } from '@/core/constants/texts';
import styles from './HomeSection.module.css';

interface HomeSectionProps {
  title: string;
  to: string;
  children: ReactNode;
}

export function HomeSection({ title, to, children }: HomeSectionProps) {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <Link to={to} className={styles.link}>{TEXTS.home.seeAll}</Link>
      </div>
      {children}
    </section>
  );
}

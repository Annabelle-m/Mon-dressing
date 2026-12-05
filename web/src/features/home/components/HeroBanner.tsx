import { HERO_IMAGE_CREDIT, HERO_IMAGE_URL } from '@/core/constants/images';
import { TEXTS } from '@/core/constants/texts';
import styles from './HeroBanner.module.css';

export function HeroBanner() {
  return (
    <section className={styles.hero} style={{ backgroundImage: `linear-gradient(180deg, rgba(74,44,35,0.1), rgba(74,44,35,0.75)), url(${HERO_IMAGE_URL})` }}>
      <span className={styles.kicker}>{TEXTS.home.heroKicker}</span>
      <h1 className={styles.title}>{TEXTS.home.heroTitle}</h1>
      <p className={styles.text}>{TEXTS.home.heroText}</p>
      <span className={styles.credit}>{HERO_IMAGE_CREDIT}</span>
    </section>
  );
}

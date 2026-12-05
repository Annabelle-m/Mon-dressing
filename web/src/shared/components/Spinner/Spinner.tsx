import styles from './Spinner.module.css';

/** Petit anneau animé indiquant qu'un traitement est en cours. */
export function Spinner({ size = 20 }: { size?: number }) {
  return <span className={styles.spinner} style={{ width: size, height: size }} role="status" aria-hidden="true" />;
}

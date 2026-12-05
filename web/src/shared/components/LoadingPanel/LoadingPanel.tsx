import { LOADING_STEP_INTERVAL_MS } from '@/core/constants/limits';
import { useRotatingIndex } from '@/shared/hooks/useRotatingIndex';
import { Spinner } from '../Spinner/Spinner';
import styles from './LoadingPanel.module.css';

interface LoadingPanelProps {
  /** Photo affichée sous un balayage lumineux. */
  imageUrl?: string;
  /** Messages affichés l'un après l'autre pour montrer que le travail avance. */
  steps: readonly string[];
  reassurance: string;
}

export function LoadingPanel({ imageUrl, steps, reassurance }: LoadingPanelProps) {
  const index = useRotatingIndex(steps.length, LOADING_STEP_INTERVAL_MS);
  return (
    <div className={styles.panel} role="status" aria-live="polite">
      {imageUrl && (
        <div className={styles.frame}>
          <img className={styles.image} src={imageUrl} alt="" />
          <span className={styles.scan} />
        </div>
      )}
      <p key={index} className={styles.step}><Spinner size={16} />{steps[index]}</p>
      <p className={styles.reassurance}>{reassurance}</p>
    </div>
  );
}

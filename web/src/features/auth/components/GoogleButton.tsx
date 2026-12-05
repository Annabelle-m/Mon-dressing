import { ENV } from '@/core/config/env';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { signInWithGoogle } from '../auth.service';
import { useAuthAction } from '../useAuthAction';
import styles from './AuthPanel.module.css';

/** Affiché uniquement si le fournisseur Google est activé (VITE_GOOGLE_AUTH_ENABLED). */
export function GoogleButton() {
  const { busy, error, run } = useAuthAction();
  if (!ENV.googleAuthEnabled) return null;
  return (
    <div className={styles.panel}>
      <p className={styles.hint}>{TEXTS.auth.or}</p>
      <Button variant="secondary" fullWidth loading={busy} onClick={() => void run(signInWithGoogle)}>{TEXTS.auth.google}</Button>
      {error && <p className={styles.error}>{TEXTS.auth.errors.google}</p>}
    </div>
  );
}

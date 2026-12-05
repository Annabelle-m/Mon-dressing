import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { MIN_PASSWORD_LENGTH } from '@/core/constants/limits';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { Field } from '@/shared/components/Field/Field';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { updatePassword } from '../auth.service';
import styles from '../components/AuthPanel.module.css';
import { useAuth } from '../useAuth';
import { useAuthAction } from '../useAuthAction';
import screen from './LoginScreen.module.css';

/** Atteinte via le lien de l'email « mot de passe oublié » (session de récupération). */
export function ResetPasswordScreen() {
  const { session, loading } = useAuth();
  const navigate = useNavigate();
  const { busy, error, setError, run } = useAuthAction();
  const [password, setPassword] = useState('');
  const T = TEXTS.auth;

  if (loading) return <ScreenMessage>{TEXTS.common.loading}</ScreenMessage>;
  if (!session) {
    return (
      <main className={screen.screen}>
        <div className={styles.panel}>
          <p className={styles.error}>{T.resetInvalidLink}</p>
          <Button onClick={() => navigate(ROUTES.login)}>{T.backToSignIn}</Button>
        </div>
      </main>
    );
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (password.length < MIN_PASSWORD_LENGTH) return setError(T.passwordTooShort);
    if (await run(() => updatePassword(password))) navigate(ROUTES.home, { replace: true });
  };

  return (
    <main className={screen.screen}>
      <form className={styles.panel} onSubmit={(e) => void handleSubmit(e)}>
        <h2 className={styles.title}>{T.resetTitle}</h2>
        <Field label={T.newPassword} type="password" autoComplete="new-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <p className={styles.hint}>{T.passwordHint}</p>
        {error && <p className={styles.error}>{error}</p>}
        <Button type="submit" fullWidth loading={busy}>{T.resetSubmit}</Button>
      </form>
    </main>
  );
}

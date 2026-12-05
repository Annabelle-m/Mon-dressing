import { useState, type FormEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { ROUTES } from '@/core/constants/routes';
import { MIN_PASSWORD_LENGTH } from '@/core/constants/limits';
import { TEXTS } from '@/core/constants/texts';
import { cx } from '@/core/utils/cx';
import { Button } from '@/shared/components/Button/Button';
import { Field } from '@/shared/components/Field/Field';
import { signInWithEmail, signInWithGoogle, signUpWithEmail } from '../auth.service';
import { useAuth } from '../useAuth';
import styles from './LoginScreen.module.css';

export function LoginScreen() {
  const { session } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  if (session) return <Navigate to={ROUTES.home} replace />;

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    setInfo(null);
    try {
      await action();
    } catch (e) {
      setError(e instanceof Error ? e.message : TEXTS.common.error);
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (password.length < MIN_PASSWORD_LENGTH) return setError(TEXTS.auth.passwordTooShort);
    void run(async () => {
      if (isSignUp) {
        const needsConfirmation = await signUpWithEmail(email, password);
        if (needsConfirmation) setInfo(TEXTS.auth.checkEmail);
      } else {
        await signInWithEmail(email, password);
      }
    });
  };

  return (
    <main className={styles.screen}>
      <h1 className={styles.brand}>{TEXTS.appName}</h1>
      <p className={styles.tagline}>{TEXTS.auth.tagline}</p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <Field label={TEXTS.auth.email} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field label={TEXTS.auth.password} type="password" autoComplete={isSignUp ? 'new-password' : 'current-password'} required value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit" fullWidth loading={busy}>{isSignUp ? TEXTS.auth.signUp : TEXTS.auth.signIn}</Button>
      </form>

      <p className={styles.separator}>{TEXTS.auth.or}</p>
      <Button variant="secondary" fullWidth disabled={busy} onClick={() => void run(signInWithGoogle)}>{TEXTS.auth.google}</Button>

      {error && <p className={cx(styles.message, styles.error)}>{error}</p>}
      {info && <p className={styles.message}>{info}</p>}
      <Button variant="ghost" onClick={() => setIsSignUp((v) => !v)}>{isSignUp ? TEXTS.auth.toSignIn : TEXTS.auth.toSignUp}</Button>
    </main>
  );
}

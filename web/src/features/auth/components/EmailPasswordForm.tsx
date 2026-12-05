import { useState, type FormEvent } from 'react';
import { MIN_PASSWORD_LENGTH } from '@/core/constants/limits';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { Field } from '@/shared/components/Field/Field';
import { signInWithEmail, signUpWithEmail } from '../auth.service';
import { useAuthAction } from '../useAuthAction';
import styles from './AuthPanel.module.css';

interface Props {
  isSignUp: boolean;
  email: string;
  onEmailChange: (email: string) => void;
  onConfirmationSent: () => void;
  onForgot: () => void;
}

export function EmailPasswordForm({ isSignUp, email, onEmailChange, onConfirmationSent, onForgot }: Props) {
  const { busy, error, setError, run } = useAuthAction();
  const [password, setPassword] = useState('');
  const T = TEXTS.auth;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSignUp && password.length < MIN_PASSWORD_LENGTH) return setError(T.passwordTooShort);
    await run(async () => {
      if (!isSignUp) return signInWithEmail(email, password);
      if (await signUpWithEmail(email, password)) onConfirmationSent();
    });
  };

  return (
    <form className={styles.panel} onSubmit={(e) => void handleSubmit(e)}>
      <Field label={T.email} type="email" autoComplete="email" required value={email} onChange={(e) => onEmailChange(e.target.value)} />
      <Field label={T.password} type="password" autoComplete={isSignUp ? 'new-password' : 'current-password'} required value={password} onChange={(e) => setPassword(e.target.value)} />
      {isSignUp && <p className={styles.hint}>{T.passwordHint}</p>}
      {error && <p className={styles.error}>{error}</p>}
      <Button type="submit" fullWidth loading={busy}>{isSignUp ? T.signUp : T.signIn}</Button>
      {!isSignUp && <Button variant="ghost" onClick={onForgot}>{T.forgot}</Button>}
    </form>
  );
}

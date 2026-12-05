import { useState, type FormEvent } from 'react';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { Field } from '@/shared/components/Field/Field';
import { requestPasswordReset } from '../auth.service';
import { useAuthAction } from '../useAuthAction';
import styles from './AuthPanel.module.css';

interface Props {
  initialEmail: string;
  onSent: (email: string) => void;
  onBack: () => void;
}

export function ForgotPasswordForm({ initialEmail, onSent, onBack }: Props) {
  const { busy, error, run } = useAuthAction();
  const [email, setEmail] = useState(initialEmail);
  const T = TEXTS.auth;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (await run(() => requestPasswordReset(email))) onSent(email);
  };

  return (
    <form className={styles.panel} onSubmit={(e) => void handleSubmit(e)}>
      <h2 className={styles.title}>{T.forgotTitle}</h2>
      <p className={styles.hint}>{T.forgotText}</p>
      <Field label={T.email} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      {error && <p className={styles.error}>{error}</p>}
      <Button type="submit" fullWidth loading={busy}>{T.forgotSubmit}</Button>
      <Button variant="ghost" onClick={onBack}>{T.backToSignIn}</Button>
    </form>
  );
}

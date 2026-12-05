import { useState } from 'react';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { resendConfirmation } from '../auth.service';
import { useAuthAction } from '../useAuthAction';
import styles from './AuthPanel.module.css';

interface Props {
  kind: 'signUp' | 'reset';
  email: string;
  onBack: () => void;
}

export function CheckEmailPanel({ kind, email, onBack }: Props) {
  const { busy, error, run } = useAuthAction();
  const [resent, setResent] = useState(false);
  const T = TEXTS.auth;

  const handleResend = async () => setResent(await run(() => resendConfirmation(email)));

  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>{T.checkEmailTitle}</h2>
      {kind === 'signUp' ? (
        <p>{T.checkEmailSignUp} <strong>{email}</strong>.</p>
      ) : (
        <p>{T.checkEmailReset} <strong>{email}</strong> {T.checkEmailResetEnd}</p>
      )}
      <p className={styles.hint}>{T.checkSpam}</p>
      {kind === 'signUp' && (
        <Button variant="secondary" fullWidth loading={busy} onClick={() => void handleResend()}>{T.resend}</Button>
      )}
      {resent && <p className={styles.hint}>{T.resent}</p>}
      {error && <p className={styles.error}>{error}</p>}
      <Button variant="ghost" onClick={onBack}>{T.backToSignIn}</Button>
    </div>
  );
}

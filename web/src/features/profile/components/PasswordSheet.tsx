import { useState } from 'react';
import { MIN_PASSWORD_LENGTH } from '@/core/constants/limits';
import { TEXTS } from '@/core/constants/texts';
import { updatePassword } from '@/features/auth/auth.service';
import { useAuthAction } from '@/features/auth/useAuthAction';
import { Field } from '@/shared/components/Field/Field';
import { FormSheet } from './FormSheet';

export function PasswordSheet({ onClose }: { onClose: () => void }) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [done, setDone] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const { busy, error, run } = useAuthAction();
  const T = TEXTS.profile;

  const submit = () => {
    if (password.length < MIN_PASSWORD_LENGTH) return setLocalError(TEXTS.auth.passwordTooShort);
    if (password !== confirm) return setLocalError(T.passwordMismatch);
    setLocalError(null);
    void run(() => updatePassword(password)).then((ok) => ok && setDone(true));
  };

  return (
    <FormSheet
      title={T.editPassword}
      submitLabel={TEXTS.common.save}
      busy={busy}
      error={localError ?? error}
      doneMessage={done ? T.passwordUpdated : null}
      onClose={onClose}
      onSubmit={submit}
    >
      <Field label={TEXTS.auth.newPassword} type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <Field label={T.confirmPassword} type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
    </FormSheet>
  );
}

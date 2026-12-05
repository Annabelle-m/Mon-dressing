import { useState } from 'react';
import { TEXTS } from '@/core/constants/texts';
import { useAuthAction } from '@/features/auth/useAuthAction';
import { Field } from '@/shared/components/Field/Field';
import { updateEmail } from '../account.service';
import { FormSheet } from './FormSheet';

export function EmailSheet({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const { busy, error, run } = useAuthAction();
  const T = TEXTS.profile;

  return (
    <FormSheet
      title={T.editEmail}
      submitLabel={TEXTS.common.save}
      busy={busy}
      error={error}
      disabled={!email.trim()}
      doneMessage={done ? T.emailPending : null}
      onClose={onClose}
      onSubmit={() => void run(() => updateEmail(email)).then((ok) => ok && setDone(true))}
    >
      <Field label={T.newEmail} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
    </FormSheet>
  );
}

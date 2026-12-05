import { useState } from 'react';
import { TEXTS } from '@/core/constants/texts';
import { useAuthAction } from '@/features/auth/useAuthAction';
import { Field } from '@/shared/components/Field/Field';
import { updateName, type PersonName } from '../account.service';
import { FormSheet } from './FormSheet';

interface NameSheetProps {
  initial: PersonName;
  onClose: () => void;
}

export function NameSheet({ initial, onClose }: NameSheetProps) {
  const [name, setName] = useState(initial);
  const [done, setDone] = useState(false);
  const { busy, error, run } = useAuthAction();
  const T = TEXTS.profile;

  return (
    <FormSheet
      title={T.editName}
      submitLabel={TEXTS.common.save}
      busy={busy}
      error={error}
      doneMessage={done ? T.saved : null}
      onClose={onClose}
      onSubmit={() => void run(() => updateName(name)).then((ok) => ok && setDone(true))}
    >
      <Field label={T.firstName} autoComplete="given-name" value={name.firstName} onChange={(e) => setName({ ...name, firstName: e.target.value })} />
      <Field label={T.lastName} autoComplete="family-name" value={name.lastName} onChange={(e) => setName({ ...name, lastName: e.target.value })} />
    </FormSheet>
  );
}

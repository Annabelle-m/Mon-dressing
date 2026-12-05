import { useState } from 'react';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { BottomSheet } from '@/shared/components/BottomSheet/BottomSheet';
import { Field } from '@/shared/components/Field/Field';
import { deleteAccount } from '../account.service';
import styles from './Sheet.module.css';

export function DeleteAccountSheet({ onClose }: { onClose: () => void }) {
  const [typed, setTyped] = useState('');
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const T = TEXTS.profile;
  const confirmed = typed.trim().toLowerCase() === T.deleteConfirmWord.toLowerCase();

  const submit = async () => {
    setBusy(true);
    setFailed(false);
    try {
      await deleteAccount();
    } catch {
      setFailed(true);
      setBusy(false);
    }
  };

  return (
    <BottomSheet title={T.deleteTitle} onClose={onClose}>
      <div className={styles.form}>
        <p className={styles.info}>{T.deleteText}</p>
        <Field label={T.deleteConfirmLabel} value={typed} autoComplete="off" onChange={(e) => setTyped(e.target.value)} />
        {failed && <p className={styles.error} role="alert">{T.deleteFailed}</p>}
        <Button variant="danger" fullWidth icon="trash" loading={busy} disabled={!confirmed} onClick={() => void submit()}>{T.deleteSubmit}</Button>
      </div>
    </BottomSheet>
  );
}

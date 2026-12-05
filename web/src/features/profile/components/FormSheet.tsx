import type { FormEvent, ReactNode } from 'react';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { BottomSheet } from '@/shared/components/BottomSheet/BottomSheet';
import styles from './Sheet.module.css';

interface FormSheetProps {
  title: string;
  submitLabel: string;
  busy: boolean;
  error: string | null;
  /** Message affiché à la place du formulaire une fois l'action réussie. */
  doneMessage: string | null;
  disabled?: boolean;
  onSubmit: () => void;
  onClose: () => void;
  children: ReactNode;
}

/** Panneau de formulaire du profil : champs, erreur, validation, puis message de succès. */
export function FormSheet({ title, submitLabel, busy, error, doneMessage, disabled = false, onSubmit, onClose, children }: FormSheetProps) {
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit();
  };
  return (
    <BottomSheet title={title} onClose={onClose}>
      {doneMessage ? (
        <div className={styles.form}>
          <p className={styles.info}>{doneMessage}</p>
          <Button fullWidth onClick={onClose}>{TEXTS.common.close}</Button>
        </div>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit}>
          {children}
          {error && <p className={styles.error} role="alert">{error}</p>}
          <Button fullWidth loading={busy} disabled={disabled} type="submit">{submitLabel}</Button>
        </form>
      )}
    </BottomSheet>
  );
}

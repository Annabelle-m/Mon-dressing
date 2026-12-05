import { useState, type FormEvent } from 'react';
import { OUTFIT_TITLE_MAX_LENGTH } from '@/core/constants/limits';
import { TEXTS } from '@/core/constants/texts';
import { cx } from '@/core/utils/cx';
import { Icon } from '@/shared/components/Icon/Icon';
import { screenHeaderStyles } from '@/shared/components/ScreenHeader/ScreenHeader';
import styles from './EditableTitle.module.css';

interface EditableTitleProps {
  title: string;
  saving?: boolean;
  onSave: (title: string) => void;
}

/** Titre affiché avec un crayon : un clic le transforme en champ de saisie. */
export function EditableTitle({ title, saving = false, onSave }: EditableTitleProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(title);

  const start = () => {
    setDraft(title);
    setEditing(true);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next = draft.trim();
    if (next && next !== title) onSave(next);
    setEditing(false);
  };

  if (!editing) {
    return (
      <div className={styles.row}>
        <h2 className={styles.title}>{title}</h2>
        <button type="button" className={cx(screenHeaderStyles.iconButton, screenHeaderStyles.plain)} onClick={start} aria-label={TEXTS.outfits.rename}>
          <Icon name="edit" />
        </button>
      </div>
    );
  }
  return (
    <form className={styles.row} onSubmit={submit}>
      <input
        className={styles.input}
        value={draft}
        maxLength={OUTFIT_TITLE_MAX_LENGTH}
        autoFocus
        aria-label={TEXTS.outfits.titleLabel}
        onChange={(e) => setDraft(e.target.value)}
      />
      <button type="submit" className={screenHeaderStyles.iconButton} disabled={saving || !draft.trim()} aria-label={TEXTS.outfits.renameConfirm}>
        <Icon name="check" />
      </button>
    </form>
  );
}

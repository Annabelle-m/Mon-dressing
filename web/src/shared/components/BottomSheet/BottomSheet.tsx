import { useEffect, type ReactNode } from 'react';
import { TEXTS } from '@/core/constants/texts';
import { Icon } from '../Icon/Icon';
import styles from './BottomSheet.module.css';

interface BottomSheetProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/** Panneau modal qui remonte du bas de l'écran (mobile first). */
export function BottomSheet({ title, onClose, children }: BottomSheetProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className={styles.overlay}>
      <button type="button" className={styles.backdrop} onClick={onClose} aria-label={TEXTS.common.close} />
      <section className={styles.panel} role="dialog" aria-modal="true" aria-label={title}>
        <header className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <button type="button" className={styles.close} onClick={onClose} aria-label={TEXTS.common.close}>
            <Icon name="close" />
          </button>
        </header>
        {children}
      </section>
    </div>
  );
}

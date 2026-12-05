import type { ReactNode } from 'react';
import { cx } from '@/core/utils/cx';
import styles from './ChoiceGrid.module.css';

export interface ChoiceOption<T extends string> {
  value: T;
  label: string;
  hint?: string;
  icon?: ReactNode;
}

interface ChoiceGridProps<T extends string> {
  options: ChoiceOption<T>[];
  value: T | null;
  onChange: (value: T | null) => void;
  columns?: 1 | 2;
}

/** Cartes à choix unique ; toucher le choix actuel le retire (tout est facultatif). */
export function ChoiceGrid<T extends string>({ options, value, onChange, columns = 2 }: ChoiceGridProps<T>) {
  return (
    <div className={cx(styles.grid, columns === 1 && styles.single)} role="radiogroup">
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            className={cx(styles.card, selected && styles.selected)}
            onClick={() => onChange(selected ? null : option.value)}
          >
            {option.icon && <span className={styles.icon}>{option.icon}</span>}
            <span className={styles.label}>{option.label}</span>
            {option.hint && <span className={styles.hint}>{option.hint}</span>}
          </button>
        );
      })}
    </div>
  );
}

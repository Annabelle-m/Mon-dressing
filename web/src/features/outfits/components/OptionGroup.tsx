import { Chip } from '@/shared/components/Chip/Chip';
import { ScrollRow } from '@/shared/components/ScrollRow/ScrollRow';
import styles from './OptionGroup.module.css';

interface OptionGroupProps<T extends string> {
  label: string;
  labels: Record<T, string>;
  value: T | null;
  onChange: (value: T | null) => void;
}

/** Choix unique optionnel : re-toucher la valeur choisie la désélectionne. */
export function OptionGroup<T extends string>({ label, labels, value, onChange }: OptionGroupProps<T>) {
  return (
    <div className={styles.group}>
      <span className={styles.label}>{label}</span>
      <ScrollRow>
        {(Object.keys(labels) as T[]).map((key) => (
          <Chip key={key} label={labels[key]} selected={value === key} onClick={() => onChange(value === key ? null : key)} />
        ))}
      </ScrollRow>
    </div>
  );
}

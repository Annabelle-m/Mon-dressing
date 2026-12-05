import { Chip } from '@/shared/components/Chip/Chip';
import styles from './GarmentForm.module.css';

interface ChipGroupProps<T extends string | number> {
  label: string;
  options: Array<{ value: T; label: string }>;
  isSelected: (value: T) => boolean;
  onToggle: (value: T) => void;
}

export function ChipGroup<T extends string | number>({ label, options, isSelected, onToggle }: ChipGroupProps<T>) {
  return (
    <div className={styles.group}>
      {label && <span className={styles.label}>{label}</span>}
      <div className={styles.chips}>
        {options.map((option) => (
          <Chip key={option.value} label={option.label} selected={isSelected(option.value)} onClick={() => onToggle(option.value)} />
        ))}
      </div>
    </div>
  );
}

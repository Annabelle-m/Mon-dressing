import { cx } from '@/core/utils/cx';
import styles from './Chip.module.css';

interface ChipProps {
  label: string;
  selected?: boolean;
  onClick?: () => void;
}

export function Chip({ label, selected = false, onClick }: ChipProps) {
  return (
    <button type="button" className={cx(styles.chip, onClick && styles.interactive, selected && styles.selected)} onClick={onClick}>
      {label}
    </button>
  );
}

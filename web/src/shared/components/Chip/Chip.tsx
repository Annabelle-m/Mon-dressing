import { cx } from '@/core/utils/cx';
import styles from './Chip.module.css';

interface ChipProps {
  label: string;
  selected?: boolean;
  small?: boolean;
  onClick?: () => void;
}

export function Chip({ label, selected = false, small = false, onClick }: ChipProps) {
  return (
    <button type="button" className={cx(styles.chip, onClick && styles.interactive, selected && styles.selected, small && styles.small)} onClick={onClick}>
      {label}
    </button>
  );
}

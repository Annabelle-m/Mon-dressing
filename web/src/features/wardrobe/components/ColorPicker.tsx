import { COLOR_OPTIONS } from '@/core/constants/garment';
import { cx } from '@/core/utils/cx';
import styles from './ColorPicker.module.css';

interface ColorPickerProps {
  value: string[];
  onToggle: (color: string) => void;
}

export function ColorPicker({ value, onToggle }: ColorPickerProps) {
  return (
    <div className={styles.grid}>
      {COLOR_OPTIONS.map((color) => {
        const selected = value.includes(color.value);
        return (
          <button key={color.value} type="button" className={cx(styles.item, selected && styles.selected)} aria-pressed={selected} onClick={() => onToggle(color.value)}>
            <span className={styles.swatch} style={{ background: color.hex }} />
            <span className={styles.label}>{color.label}</span>
          </button>
        );
      })}
    </div>
  );
}

import { cx } from '@/core/utils/cx';
import { Icon } from '../Icon/Icon';
import styles from './SelectPill.module.css';

interface SelectPillProps {
  /** Nom du filtre, affiché tant qu'aucune valeur n'est choisie. */
  label: string;
  value: string;
  /** Valeur qui signifie « pas de filtre ». */
  emptyValue: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
}

/** Filtre compact en forme de pastille : un seul contrôle, le choix se fait dans la liste native du téléphone. */
export function SelectPill({ label, value, emptyValue, options, onChange }: SelectPillProps) {
  const active = value !== emptyValue;
  const shown = active ? options.find((option) => option.value === value)?.label ?? label : label;

  return (
    <label className={cx(styles.pill, active && styles.active)}>
      <span className={styles.text}>{shown}</span>
      <Icon name="chevron" size={16} />
      <select className={styles.native} aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}

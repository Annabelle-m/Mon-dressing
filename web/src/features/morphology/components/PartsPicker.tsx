import { TEXTS } from '@/core/constants/texts';
import { Chip } from '@/shared/components/Chip/Chip';
import { BODY_PARTS } from '../constants';
import type { BodyPart } from '../types';
import styles from './PartsPicker.module.css';

interface PartsPickerProps {
  selected: BodyPart[];
  onToggle: (part: BodyPart) => void;
}

/** Choix multiple de parties du corps, en bulles. */
export function PartsPicker({ selected, onToggle }: PartsPickerProps) {
  return (
    <div className={styles.parts}>
      {BODY_PARTS.map((part) => (
        <Chip key={part} label={TEXTS.morphology.parts[part]} selected={selected.includes(part)} onClick={() => onToggle(part)} />
      ))}
    </div>
  );
}

import { useId, useMemo, useState } from 'react';
import { TEXTS } from '@/core/constants/texts';
import { suggestBrands } from '../brandSuggestions';
import styles from './BrandField.module.css';

interface BrandFieldProps {
  value: string;
  wardrobeBrands: string[];
  onChange: (value: string) => void;
}

/** Champ marque avec suggestions dès 2 lettres (marques du dressing puis marques connues). */
export function BrandField({ value, wardrobeBrands, onChange }: BrandFieldProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const suggestions = useMemo(() => suggestBrands(value, wardrobeBrands), [value, wardrobeBrands]);
  const showList = open && suggestions.length > 0;

  const choose = (name: string) => {
    onChange(name);
    setOpen(false);
  };

  return (
    <div className={styles.wrapper}>
      <label htmlFor={id} className={styles.label}>{TEXTS.wardrobe.brand}</label>
      <input
        id={id}
        className={styles.input}
        value={value}
        autoComplete="off"
        role="combobox"
        aria-expanded={showList}
        aria-controls={`${id}-list`}
        onChange={(e) => { onChange(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      />
      {showList && (
        <ul id={`${id}-list`} role="listbox" className={styles.list}>
          {suggestions.map((s) => (
            <li key={s.name} role="option" aria-selected={false}>
              {/* onMouseDown : le choix doit passer avant le blur du champ */}
              <button type="button" className={styles.option} onMouseDown={(e) => { e.preventDefault(); choose(s.name); }}>
                <span>{s.name}</span>
                {s.fromWardrobe && <span className={styles.tag}>{TEXTS.wardrobe.brandFromWardrobe}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { BOTTOM_NAV_HEIGHT_PX, BRAND_BLUR_CLOSE_DELAY_MS, BRAND_LIST_PADDING_PX, BRAND_OPTION_HEIGHT_PX } from '@/core/constants/brands';
import { cx } from '@/core/utils/cx';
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
  const [openUp, setOpenUp] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>();
  const suggestions = useMemo(() => suggestBrands(value, wardrobeBrands), [value, wardrobeBrands]);
  const showList = open && suggestions.length > 0;

  // Sur téléphone le clavier masque le bas de l'écran : s'il manque de la place sous le champ, la liste s'ouvre au-dessus.
  useLayoutEffect(() => {
    if (!showList || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const viewportHeight = window.visualViewport?.height ?? window.innerHeight;
    const listHeight = suggestions.length * BRAND_OPTION_HEIGHT_PX + BRAND_LIST_PADDING_PX;
    setOpenUp(viewportHeight - rect.bottom - BOTTOM_NAV_HEIGHT_PX < listHeight && rect.top > listHeight);
  }, [showList, suggestions.length]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const choose = (name: string) => {
    onChange(name);
    setOpen(false);
  };

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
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
        onFocus={() => { clearTimeout(closeTimer.current); setOpen(true); }}
        onBlur={() => { closeTimer.current = setTimeout(() => setOpen(false), BRAND_BLUR_CLOSE_DELAY_MS); }}
      />
      {showList && (
        <ul id={`${id}-list`} role="listbox" className={cx(styles.list, openUp && styles.up)}>
          {suggestions.map((s) => (
            <li key={s.name} role="option" aria-selected={false}>
              <button type="button" className={styles.option} onMouseDown={(e) => e.preventDefault()} onClick={() => choose(s.name)}>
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

import { useState } from 'react';
import { TEXTS } from '@/core/constants/texts';
import { ScrollRow } from '@/shared/components/ScrollRow/ScrollRow';
import { Chip } from '@/shared/components/Chip/Chip';
import { getStoredTheme, setTheme, THEMES, type Theme } from '@/core/theme/theme';

/** Choix clair / sombre / automatique, appliqué immédiatement. */
export function ThemePicker() {
  const [theme, setCurrent] = useState<Theme>(getStoredTheme);
  const choose = (next: Theme) => {
    setTheme(next);
    setCurrent(next);
  };
  return (
    <ScrollRow role="group" aria-label={TEXTS.profile.theme}>
      {THEMES.map((value) => (
        <Chip key={value} label={TEXTS.profile.themes[value]} selected={theme === value} onClick={() => choose(value)} />
      ))}
    </ScrollRow>
  );
}

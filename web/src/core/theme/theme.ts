import { STORAGE_KEYS } from '../constants/storageKeys';

export const Theme = { Light: 'light', Dark: 'dark', System: 'system' } as const;
export type Theme = (typeof Theme)[keyof typeof Theme];

export const THEMES: readonly Theme[] = [Theme.Light, Theme.Dark, Theme.System];

const DARK_QUERY = '(prefers-color-scheme: dark)';
const THEME_ATTRIBUTE = 'data-theme';

const isTheme = (value: string | null): value is Theme => THEMES.includes(value as Theme);

export function getStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.theme);
    return isTheme(stored) ? stored : Theme.System;
  } catch {
    return Theme.System;
  }
}

const resolve = (theme: Theme): 'light' | 'dark' =>
  theme === Theme.System ? (window.matchMedia(DARK_QUERY).matches ? Theme.Dark : Theme.Light) : theme;

/** Applique le thème au document ; « automatique » suit le réglage du téléphone en direct. */
export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute(THEME_ATTRIBUTE, resolve(theme));
}

export function setTheme(theme: Theme): void {
  try {
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  } catch {
    /* stockage indisponible : le choix s'applique pour cette session */
  }
  applyTheme(theme);
}

/** À appeler une fois au démarrage. */
export function initTheme(): void {
  applyTheme(getStoredTheme());
  window.matchMedia(DARK_QUERY).addEventListener('change', () => {
    if (getStoredTheme() === Theme.System) applyTheme(Theme.System);
  });
}

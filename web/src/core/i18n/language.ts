import { STORAGE_KEYS } from '../constants/storageKeys';

export const Language = { Fr: 'fr', En: 'en', Es: 'es', De: 'de', Ja: 'ja' } as const;
export type Language = (typeof Language)[keyof typeof Language];

export const DEFAULT_LANGUAGE: Language = Language.Fr;

/** Chaque langue s'écrit dans sa propre langue pour être reconnaissable. */
export const LANGUAGE_NAMES: Record<Language, string> = {
  fr: 'Français',
  en: 'English',
  es: 'Español',
  de: 'Deutsch',
  ja: '日本語',
};

export const LANGUAGES = Object.keys(LANGUAGE_NAMES) as Language[];

const isLanguage = (value: string | null | undefined): value is Language => LANGUAGES.includes(value as Language);

/** Langue choisie, sinon celle du téléphone, sinon le français. */
export function getLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.language);
    if (isLanguage(stored)) return stored;
  } catch {
    /* stockage indisponible */
  }
  const browser = typeof navigator === 'undefined' ? undefined : navigator.language?.slice(0, 2).toLowerCase();
  return isLanguage(browser) ? browser : DEFAULT_LANGUAGE;
}

/** Les textes sont lus au démarrage : on enregistre le choix puis on recharge l'application. */
export function setLanguage(language: Language): void {
  try {
    localStorage.setItem(STORAGE_KEYS.language, language);
  } catch {
    /* stockage indisponible */
  }
  window.location.reload();
}

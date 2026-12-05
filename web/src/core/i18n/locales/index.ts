import type { Language } from '../language';
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr, type Locale } from './fr';
import { ja } from './ja';

export const LOCALES: Record<Language, Locale> = { fr, en, es, de, ja };

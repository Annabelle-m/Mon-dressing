import { getLanguage } from './language';
import { LOCALES } from './locales';

/** Langue active et ses textes, figés au démarrage (changer de langue recharge l'application). */
export const CURRENT_LANGUAGE = getLanguage();
export const CURRENT_LOCALE = LOCALES[CURRENT_LANGUAGE];

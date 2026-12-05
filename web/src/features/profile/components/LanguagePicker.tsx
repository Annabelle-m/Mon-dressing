import { CURRENT_LANGUAGE } from '@/core/i18n/current';
import { LANGUAGE_NAMES, LANGUAGES, setLanguage } from '@/core/i18n/language';
import { TEXTS } from '@/core/constants/texts';
import { Chip } from '@/shared/components/Chip/Chip';
import { ScrollRow } from '@/shared/components/ScrollRow/ScrollRow';

/** Choix de la langue ; l'application se recharge pour appliquer tous les textes. */
export function LanguagePicker() {
  return (
    <ScrollRow role="group" aria-label={TEXTS.profile.language}>
      {LANGUAGES.map((language) => (
        <Chip key={language} label={LANGUAGE_NAMES[language]} selected={language === CURRENT_LANGUAGE} onClick={() => language !== CURRENT_LANGUAGE && setLanguage(language)} />
      ))}
    </ScrollRow>
  );
}

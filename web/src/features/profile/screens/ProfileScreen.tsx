import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LegalDoc, ROUTES, legalPath } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import type { Morphology } from '@/features/morphology/types';
import { useMorphology } from '@/features/morphology/hooks';
import { isMorphologyEmpty } from '@/features/morphology/morphology.mapper';
import { signOut } from '@/features/auth/auth.service';
import { useAuth } from '@/features/auth/useAuth';
import { useVisibility } from '@/features/visibility/hooks';
import { hiddenCount, NOTHING_HIDDEN } from '@/features/visibility/types';
import { useGarments, useLoadDemoGarments, useRemoveDemoGarments } from '@/features/wardrobe/hooks';
import { Button } from '@/shared/components/Button/Button';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { readName } from '../account.service';
import { DeleteAccountSheet } from '../components/DeleteAccountSheet';
import { EmailSheet } from '../components/EmailSheet';
import { LanguagePicker } from '../components/LanguagePicker';
import { NameSheet } from '../components/NameSheet';
import { PasswordSheet } from '../components/PasswordSheet';
import { ProfileIdentity } from '../components/ProfileIdentity';
import { SettingsGroup } from '../components/SettingsGroup';
import { SettingsRow } from '../components/SettingsRow';
import { ThemePicker } from '../components/ThemePicker';
import styles from './ProfileScreen.module.css';

const PASSWORD_MASK = '••••••••';

/** Résumé court affiché sur la ligne : taille, gabarit et forme choisis. */
const morphologySummary = (m: Morphology): string =>
  [m.height && TEXTS.morphology.height.options[m.height].label, m.build && TEXTS.morphology.build.options[m.build].label, m.bodyShape && TEXTS.morphology.shape.options[m.bodyShape].label]
    .filter(Boolean)
    .join(' · ') || TEXTS.morphology.title;

type SheetName = 'name' | 'email' | 'password' | 'delete';

export function ProfileScreen() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: garments = [] } = useGarments();
  const loadDemo = useLoadDemoGarments();
  const removeDemo = useRemoveDemoGarments();
  const { data: morphology } = useMorphology();
  const { data: visibility = NOTHING_HIDDEN } = useVisibility();
  const hidden = hiddenCount(visibility);
  const [sheet, setSheet] = useState<SheetName | null>(null);
  const T = TEXTS.profile;
  const name = readName(user);
  const fullName = `${name.firstName} ${name.lastName}`.trim();
  const hasDemo = garments.some((g) => g.imagePath.startsWith('/demo/'));
  const close = () => setSheet(null);

  return (
    <>
      <ScreenHeader title={T.title} />
      <ProfileIdentity name={name} email={user?.email ?? ''} />

      <SettingsGroup title={T.sections.style}>
        <SettingsRow label={TEXTS.morphology.title} value={morphology && !isMorphologyEmpty(morphology) ? morphologySummary(morphology) : TEXTS.morphology.summaryEmpty} onClick={() => navigate(ROUTES.morphology)} />
        <SettingsRow label={TEXTS.visibility.title} value={hidden > 0 ? `${hidden} ${TEXTS.visibility.hiddenCount}` : TEXTS.visibility.noneHidden} onClick={() => navigate(ROUTES.hiddenCategories)} />
      </SettingsGroup>

      <SettingsGroup title={T.sections.account}>
        <SettingsRow label={T.name} value={fullName || T.notSet} onClick={() => setSheet('name')} />
        <SettingsRow label={T.email} value={user?.email} onClick={() => setSheet('email')} />
        <SettingsRow label={T.password} value={PASSWORD_MASK} onClick={() => setSheet('password')} />
      </SettingsGroup>

      <SettingsGroup title={T.sections.preferences}>
        <SettingsRow label={T.theme}><ThemePicker /></SettingsRow>
        <SettingsRow label={T.language}><LanguagePicker /></SettingsRow>
      </SettingsGroup>

      <SettingsGroup title={T.sections.info}>
        <SettingsRow label={T.terms} onClick={() => navigate(legalPath(LegalDoc.Terms))} />
        <SettingsRow label={T.privacy} onClick={() => navigate(legalPath(LegalDoc.Privacy))} />
      </SettingsGroup>

      <SettingsGroup title={T.sections.demo}>
        <SettingsRow label={T.demoTitle}>
          <p className={styles.hint}>{T.demoText}</p>
          {hasDemo ? (
            <Button variant="secondary" fullWidth loading={removeDemo.isPending} onClick={() => removeDemo.mutate()}>{T.removeDemo}</Button>
          ) : (
            <Button variant="secondary" fullWidth loading={loadDemo.isPending} onClick={() => loadDemo.mutate()}>{T.loadDemo}</Button>
          )}
        </SettingsRow>
      </SettingsGroup>

      <SettingsGroup title={T.sections.session}>
        <SettingsRow label={T.signOut} onClick={() => void signOut()} />
        <SettingsRow label={T.deleteAccount} danger onClick={() => setSheet('delete')} />
      </SettingsGroup>

      {sheet === 'name' && <NameSheet initial={name} onClose={close} />}
      {sheet === 'email' && <EmailSheet onClose={close} />}
      {sheet === 'password' && <PasswordSheet onClose={close} />}
      {sheet === 'delete' && <DeleteAccountSheet onClose={close} />}
    </>
  );
}

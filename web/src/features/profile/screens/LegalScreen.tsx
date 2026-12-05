import { Navigate, useParams } from 'react-router-dom';
import { LegalDoc, ROUTES } from '@/core/constants/routes';
import { LEGAL } from '@/core/constants/texts';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import styles from './LegalScreen.module.css';

const isLegalDoc = (value: string | undefined): value is LegalDoc => Object.values(LegalDoc).includes(value as LegalDoc);

/** Affiche un document juridique (CGU ou confidentialité/RGPD) dans la langue active. */
export function LegalScreen() {
  const { doc } = useParams();
  if (!isLegalDoc(doc)) return <Navigate to={ROUTES.profile} replace />;
  const document = LEGAL[doc];

  return (
    <>
      <ScreenHeader title={document.title} showBack />
      <p className={styles.updated}>{document.updated}</p>
      {document.sections.map((section) => (
        <section key={section.heading} className={styles.section}>
          <h2 className={styles.heading}>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph} className={styles.text}>{paragraph}</p>)}
        </section>
      ))}
    </>
  );
}

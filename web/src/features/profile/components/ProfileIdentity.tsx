import { TEXTS } from '@/core/constants/texts';
import type { PersonName } from '../account.service';
import styles from './ProfileIdentity.module.css';

interface ProfileIdentityProps {
  name: PersonName;
  email: string;
}

const initialsOf = ({ firstName, lastName }: PersonName, email: string): string =>
  (`${firstName.charAt(0)}${lastName.charAt(0)}` || email.charAt(0)).toUpperCase();

/** Pastille d'initiales, nom et adresse email en haut du profil. */
export function ProfileIdentity({ name, email }: ProfileIdentityProps) {
  const fullName = `${name.firstName} ${name.lastName}`.trim();
  return (
    <div className={styles.identity}>
      <div className={styles.avatar} aria-hidden="true">{initialsOf(name, email)}</div>
      <div className={styles.text}>
        <p className={styles.name}>{fullName || TEXTS.profile.guest}</p>
        <p className={styles.email}>{email}</p>
      </div>
    </div>
  );
}

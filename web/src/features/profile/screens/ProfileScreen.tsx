import { signOut } from '@/features/auth/auth.service';
import { useAuth } from '@/features/auth/useAuth';
import { useGarments, useLoadDemoGarments, useRemoveDemoGarments } from '@/features/wardrobe/hooks';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import styles from './ProfileScreen.module.css';

export function ProfileScreen() {
  const { user } = useAuth();
  const { data: garments = [] } = useGarments();
  const loadDemo = useLoadDemoGarments();
  const removeDemo = useRemoveDemoGarments();
  const hasDemo = garments.some((g) => g.imagePath.startsWith('/demo/'));

  return (
    <>
      <ScreenHeader title={TEXTS.profile.title} />
      <p className={styles.email}>{user?.email}</p>
      <section className={styles.section}>
        <h2 className={styles.heading}>{TEXTS.profile.demoTitle}</h2>
        <p className={styles.text}>{TEXTS.profile.demoText}</p>
        {hasDemo ? (
          <Button variant="secondary" fullWidth loading={removeDemo.isPending} onClick={() => removeDemo.mutate()}>{TEXTS.profile.removeDemo}</Button>
        ) : (
          <Button variant="secondary" fullWidth loading={loadDemo.isPending} onClick={() => loadDemo.mutate()}>{TEXTS.profile.loadDemo}</Button>
        )}
      </section>
      <Button variant="ghost" icon="logout" fullWidth onClick={() => void signOut()}>{TEXTS.profile.signOut}</Button>
    </>
  );
}

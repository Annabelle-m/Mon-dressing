import { signOut } from '@/features/auth/auth.service';
import { useAuth } from '@/features/auth/useAuth';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';

export function ProfileScreen() {
  const { user } = useAuth();
  return (
    <>
      <ScreenHeader title={TEXTS.profile.title} />
      <p style={{ marginBottom: 'var(--space-5)', color: 'var(--color-text-muted)' }}>{user?.email}</p>
      <Button variant="secondary" icon="logout" onClick={() => void signOut()}>{TEXTS.profile.signOut}</Button>
    </>
  );
}

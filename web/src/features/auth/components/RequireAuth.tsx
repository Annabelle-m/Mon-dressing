import { Navigate, Outlet } from 'react-router-dom';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { useAuth } from '../useAuth';

export function RequireAuth() {
  const { session, loading } = useAuth();
  if (loading) return <ScreenMessage>{TEXTS.common.loading}</ScreenMessage>;
  if (!session) return <Navigate to={ROUTES.login} replace />;
  return <Outlet />;
}

import { Outlet } from 'react-router-dom';
import { BottomNav } from '@/shared/components/BottomNav/BottomNav';
import styles from './AppLayout.module.css';

export function AppLayout() {
  return (
    <div className={styles.app}>
      <main className={styles.content}>
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}

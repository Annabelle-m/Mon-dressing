import { useNavigate } from 'react-router-dom';
import { HOME_RECENT_COUNT } from '@/core/constants/limits';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { useOutfits } from '@/features/outfits/hooks';
import { useGarments, useLoadDemoGarments } from '@/features/wardrobe/hooks';
import { HeroBanner } from '../components/HeroBanner';
import { HomeSection } from '../components/HomeSection';
import { QuickActions } from '../components/QuickActions';
import { RecentGarments } from '../components/RecentGarments';
import { RecentOutfits } from '../components/RecentOutfits';
import { StatsRow } from '../components/StatsRow';
import styles from './HomeScreen.module.css';

export function HomeScreen() {
  const navigate = useNavigate();
  const { data: garments = [], isSuccess } = useGarments();
  const { data: outfits = [] } = useOutfits();
  const loadDemo = useLoadDemoGarments();
  const favorites = outfits.filter((o) => o.isFavorite).length;

  return (
    <>
      <HeroBanner />
      <QuickActions />
      <StatsRow garments={garments.length} outfits={outfits.length} favorites={favorites} />

      {isSuccess && garments.length === 0 && (
        <section className={styles.empty}>
          <h2>{TEXTS.home.emptyTitle}</h2>
          <p>{TEXTS.home.emptyText}</p>
          <Button icon="plus" onClick={() => navigate(ROUTES.wardrobeAdd)}>{TEXTS.wardrobe.emptyCta}</Button>
          <Button variant="secondary" loading={loadDemo.isPending} onClick={() => loadDemo.mutate()}>{TEXTS.wardrobe.loadDemo}</Button>
        </section>
      )}
      {outfits.length > 0 && (
        <HomeSection title={TEXTS.home.recentOutfits} to={ROUTES.outfits}>
          <RecentOutfits outfits={outfits.slice(0, HOME_RECENT_COUNT)} garments={garments} />
        </HomeSection>
      )}
      {garments.length > 0 && (
        <HomeSection title={TEXTS.home.recentGarments} to={ROUTES.wardrobe}>
          <RecentGarments garments={garments.slice(0, HOME_RECENT_COUNT)} />
        </HomeSection>
      )}
    </>
  );
}

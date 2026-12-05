import { CATEGORY_LABELS, CATEGORY_ORDER, type GarmentCategory } from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { Switch } from '@/shared/components/Switch/Switch';
import { useHiddenCategories, useSetHiddenCategories } from '../hooks';
import styles from './HiddenCategoriesScreen.module.css';

const toggled = (list: GarmentCategory[], category: GarmentCategory): GarmentCategory[] =>
  list.includes(category) ? list.filter((item) => item !== category) : [...list, category];

export function HiddenCategoriesScreen() {
  const { data: hidden, isLoading, isError } = useHiddenCategories();
  const save = useSetHiddenCategories();
  const T = TEXTS.visibility;

  if (isLoading) return <ScreenMessage>{TEXTS.common.loading}</ScreenMessage>;
  if (isError || !hidden) return <ScreenMessage>{TEXTS.common.error}</ScreenMessage>;

  return (
    <>
      <ScreenHeader title={T.title} showBack />
      <p className={styles.intro}>{T.intro}</p>
      <div className={styles.list}>
        {CATEGORY_ORDER.map((category) => (
          <Switch key={category} label={CATEGORY_LABELS[category]} description={hidden.includes(category) ? T.hidden : T.shown} checked={hidden.includes(category)} onChange={() => save.mutate(toggled(hidden, category))} />
        ))}
      </div>
      {save.isError && <p className={styles.error}>{TEXTS.common.error}</p>}
    </>
  );
}

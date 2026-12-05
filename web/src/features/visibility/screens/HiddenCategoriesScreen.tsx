import { CATEGORY_LABELS, CATEGORY_ORDER, SUBCATEGORIES, SUBCATEGORY_LABELS, type GarmentCategory, type Subcategory } from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { Chip } from '@/shared/components/Chip/Chip';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { Switch } from '@/shared/components/Switch/Switch';
import { useSetVisibility, useVisibility } from '../hooks';
import type { Visibility } from '../types';
import styles from './HiddenCategoriesScreen.module.css';

const toggled = <T,>(list: T[], value: T): T[] => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);

export function HiddenCategoriesScreen() {
  const { data: visibility, isLoading, isError } = useVisibility();
  const save = useSetVisibility();
  const T = TEXTS.visibility;

  if (isLoading) return <ScreenMessage>{TEXTS.common.loading}</ScreenMessage>;
  if (isError || !visibility) return <ScreenMessage>{TEXTS.common.error}</ScreenMessage>;

  const toggleCategory = (category: GarmentCategory) => save.mutate({ ...visibility, categories: toggled(visibility.categories, category) });
  const toggleSubcategory = (subcategory: Subcategory) => save.mutate({ ...visibility, subcategories: toggled(visibility.subcategories, subcategory) } satisfies Visibility);

  return (
    <>
      <ScreenHeader title={T.title} showBack />
      <p className={styles.intro}>{T.intro}</p>
      <div className={styles.list}>
        {CATEGORY_ORDER.map((category) => {
          const isHidden = visibility.categories.includes(category);
          const subcategories = SUBCATEGORIES[category] ?? [];
          return (
            <div key={category} className={styles.block}>
              <Switch label={CATEGORY_LABELS[category]} description={isHidden ? T.hidden : T.shown} checked={isHidden} onChange={() => toggleCategory(category)} />
              {!isHidden && subcategories.length > 0 && (
                <div className={styles.chips}>
                  {subcategories.map((subcategory) => (
                    <Chip key={subcategory} label={SUBCATEGORY_LABELS[subcategory]} selected={visibility.subcategories.includes(subcategory)} onClick={() => toggleSubcategory(subcategory)} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {save.isError && <p className={styles.error}>{TEXTS.common.error}</p>}
    </>
  );
}

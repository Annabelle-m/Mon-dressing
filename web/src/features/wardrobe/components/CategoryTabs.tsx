import { CATEGORY_LABELS, CATEGORY_ORDER, type GarmentCategory } from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { Tabs, type TabItem } from '@/shared/components/Tabs/Tabs';

export const CATEGORY_FILTER_ALL = 'all';
export type CategoryFilter = GarmentCategory | typeof CATEGORY_FILTER_ALL;

const ITEMS: TabItem<CategoryFilter>[] = [
  { value: CATEGORY_FILTER_ALL, label: TEXTS.wardrobe.all },
  ...CATEGORY_ORDER.map((category) => ({ value: category, label: CATEGORY_LABELS[category] })),
];

interface CategoryTabsProps {
  value: CategoryFilter;
  onChange: (value: CategoryFilter) => void;
}

export const CategoryTabs = ({ value, onChange }: CategoryTabsProps) => <Tabs items={ITEMS} value={value} onChange={onChange} />;

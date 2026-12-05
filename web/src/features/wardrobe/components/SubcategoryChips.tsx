import { SUBCATEGORY_LABELS, type GarmentCategory, type Subcategory, SUBCATEGORIES } from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { Chip } from '@/shared/components/Chip/Chip';
import { ScrollRow } from '@/shared/components/ScrollRow/ScrollRow';

interface SubcategoryChipsProps {
  category: GarmentCategory;
  value: Subcategory | null;
  onChange: (value: Subcategory | null) => void;
}

/** Bulles des types de la catégorie choisie (ex. manches courtes, baskets), s'il y en a. */
export function SubcategoryChips({ category, value, onChange }: SubcategoryChipsProps) {
  const options = SUBCATEGORIES[category];
  if (!options) return null;
  return (
    <ScrollRow role="group" aria-label={TEXTS.wardrobe.subcategory}>
      <Chip small label={TEXTS.wardrobe.allSubcategories} selected={value === null} onClick={() => onChange(null)} />
      {options.map((option) => (
        <Chip key={option} small label={SUBCATEGORY_LABELS[option]} selected={value === option} onClick={() => onChange(value === option ? null : option)} />
      ))}
    </ScrollRow>
  );
}

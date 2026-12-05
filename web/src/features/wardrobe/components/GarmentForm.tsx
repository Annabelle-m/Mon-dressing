import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import {
  CATEGORY_LABELS, CATEGORY_ORDER, OCCASION_LABELS, SEASON_LABELS,
  SUBCATEGORIES, SUBCATEGORY_LABELS, type Occasion, type Season,
} from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { formalityFromOccasions } from '@/core/utils/formality';
import { Button } from '@/shared/components/Button/Button';
import { Field } from '@/shared/components/Field/Field';
import { Switch } from '@/shared/components/Switch/Switch';
import { useGarments } from '../hooks';
import type { NewGarment } from '../types';
import { BrandField } from './BrandField';
import { ChipGroup } from './ChipGroup';
import { ColorPicker } from './ColorPicker';
import { FormSection } from './FormSection';
import { GarmentPhoto } from './GarmentPhoto';
import styles from './GarmentForm.module.css';

const toggle = <T,>(list: T[], value: T): T[] => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
const entries = <T extends string>(labels: Record<T, string>) => (Object.keys(labels) as T[]).map((value) => ({ value, label: labels[value] }));

interface GarmentFormProps {
  previewUrl?: string;
  /** Remplace l'aperçu simple (ex. choix entre plusieurs versions de la photo). */
  renderPhoto?: (draft: Pick<NewGarment, 'name' | 'isActive'>) => ReactNode;
  initial: NewGarment;
  saving: boolean;
  submitLabel?: string;
  onSubmit: (garment: NewGarment) => void;
  onCancel: () => void;
}

export function GarmentForm({ previewUrl = '', renderPhoto, initial, saving, submitLabel = TEXTS.common.save, onSubmit, onCancel }: GarmentFormProps) {
  const [draft, setDraft] = useState<NewGarment>(initial);
  const { data: garments = [] } = useGarments();
  const wardrobeBrands = useMemo(() => garments.map((g) => g.brand), [garments]);
  const subcategories = SUBCATEGORIES[draft.category];
  const patch = (changes: Partial<NewGarment>) => setDraft((current) => ({ ...current, ...changes }));

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit({ ...draft, formality: formalityFromOccasions(draft.occasions, draft.formality), name: draft.name.trim(), brand: draft.brand.trim(), size: draft.size.trim() });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {renderPhoto?.(draft) ?? <GarmentPhoto url={previewUrl} alt={draft.name} inactive={!draft.isActive} />}
      <Switch label={TEXTS.wardrobe.active} description={TEXTS.wardrobe.activeHint} checked={draft.isActive} onChange={(isActive) => patch({ isActive })} />

      <FormSection title={TEXTS.wardrobe.sectionInfo}>
        <Field label={TEXTS.wardrobe.name} required value={draft.name} onChange={(e) => patch({ name: e.target.value })} />
        <div className={styles.row}>
          <BrandField value={draft.brand} wardrobeBrands={wardrobeBrands} onChange={(brand) => patch({ brand })} />
          <Field label={TEXTS.wardrobe.size} value={draft.size} onChange={(e) => patch({ size: e.target.value })} />
        </div>
      </FormSection>

      <FormSection title={TEXTS.wardrobe.category}>
        <ChipGroup
          label=""
          options={CATEGORY_ORDER.map((value) => ({ value, label: CATEGORY_LABELS[value] }))}
          isSelected={(value) => draft.category === value}
          onToggle={(category) => patch({ category, subcategory: null })}
        />
        {subcategories && (
          <ChipGroup
            label={TEXTS.wardrobe.subcategory}
            options={subcategories.map((value) => ({ value, label: SUBCATEGORY_LABELS[value] }))}
            isSelected={(value) => draft.subcategory === value}
            onToggle={(value) => patch({ subcategory: draft.subcategory === value ? null : value })}
          />
        )}
      </FormSection>

      <FormSection title={TEXTS.wardrobe.colors}>
        <ColorPicker value={draft.colors} onToggle={(color) => patch({ colors: toggle(draft.colors, color) })} />
      </FormSection>

      <FormSection title={TEXTS.wardrobe.sectionStyle}>
        <ChipGroup<Season>
          label={TEXTS.wardrobe.seasons}
          options={entries(SEASON_LABELS)}
          isSelected={(value) => draft.seasons.includes(value)}
          onToggle={(value) => patch({ seasons: toggle(draft.seasons, value) })}
        />
        <ChipGroup<Occasion>
          label={TEXTS.wardrobe.occasions}
          options={entries(OCCASION_LABELS)}
          isSelected={(value) => draft.occasions.includes(value)}
          onToggle={(value) => patch({ occasions: toggle(draft.occasions, value) })}
        />
        <p className={styles.help}>{TEXTS.wardrobe.seasonsHelp}</p>
      </FormSection>

      <div className={styles.actions}>
        <Button variant="secondary" onClick={onCancel}>{TEXTS.common.cancel}</Button>
        <Button type="submit" fullWidth loading={saving}>{submitLabel}</Button>
      </div>
    </form>
  );
}

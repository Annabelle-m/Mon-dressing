import { useState, type FormEvent } from 'react';
import {
  CATEGORY_LABELS, CATEGORY_ORDER, FORMALITY_LABELS, FORMALITY_LEVELS, OCCASION_LABELS, SEASON_LABELS,
  SUBCATEGORIES, SUBCATEGORY_LABELS, type Occasion, type Season,
} from '@/core/constants/garment';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { Field } from '@/shared/components/Field/Field';
import { Switch } from '@/shared/components/Switch/Switch';
import type { NewGarment } from '../types';
import { ChipGroup } from './ChipGroup';
import styles from './GarmentForm.module.css';

const COLORS_SEPARATOR = ',';
const toggle = <T,>(list: T[], value: T): T[] => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
const entries = <T extends string>(labels: Record<T, string>) => (Object.keys(labels) as T[]).map((value) => ({ value, label: labels[value] }));

interface GarmentFormProps {
  previewUrl: string;
  initial: NewGarment;
  saving: boolean;
  submitLabel?: string;
  onSubmit: (garment: NewGarment) => void;
  onCancel: () => void;
}

export function GarmentForm({ previewUrl, initial, saving, submitLabel = TEXTS.common.save, onSubmit, onCancel }: GarmentFormProps) {
  const [draft, setDraft] = useState<NewGarment>(initial);
  const [colorsText, setColorsText] = useState(initial.colors.join(`${COLORS_SEPARATOR} `));
  const subcategories = SUBCATEGORIES[draft.category];
  const patch = (changes: Partial<NewGarment>) => setDraft((current) => ({ ...current, ...changes }));

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const colors = colorsText.split(COLORS_SEPARATOR).map((c) => c.trim().toLowerCase()).filter(Boolean);
    onSubmit({ ...draft, colors });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <img className={styles.preview} src={previewUrl} alt="" />
      <Field label={TEXTS.wardrobe.name} required value={draft.name} onChange={(e) => patch({ name: e.target.value })} />
      <div className={styles.row}>
        <Field label={TEXTS.wardrobe.brand} value={draft.brand} onChange={(e) => patch({ brand: e.target.value })} />
        <Field label={TEXTS.wardrobe.size} value={draft.size} onChange={(e) => patch({ size: e.target.value })} />
      </div>
      <Switch label={TEXTS.wardrobe.active} description={TEXTS.wardrobe.activeHint} checked={draft.isActive} onChange={(isActive) => patch({ isActive })} />
      <ChipGroup
        label={TEXTS.wardrobe.category}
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
      <Field label={TEXTS.wardrobe.colors} value={colorsText} onChange={(e) => setColorsText(e.target.value)} />
      <ChipGroup
        label={TEXTS.wardrobe.formality}
        options={FORMALITY_LEVELS.map((value) => ({ value, label: FORMALITY_LABELS[value] }))}
        isSelected={(value) => draft.formality === value}
        onToggle={(formality) => patch({ formality })}
      />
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
      <div className={styles.actions}>
        <Button variant="secondary" onClick={onCancel}>{TEXTS.common.cancel}</Button>
        <Button type="submit" fullWidth loading={saving}>{submitLabel}</Button>
      </div>
    </form>
  );
}

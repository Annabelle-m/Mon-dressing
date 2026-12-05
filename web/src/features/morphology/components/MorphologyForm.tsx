import { useState } from 'react';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { BODY_SHAPES, BUILDS, HEIGHTS } from '../constants';
import { useSaveMorphology } from '../hooks';
import { isSameMorphology } from '../isSameMorphology';
import type { BodyPart, Morphology } from '../types';
import { BodyShapeIcon } from './BodyShapeIcon';
import { ChoiceGrid, type ChoiceOption } from './ChoiceGrid';
import styles from './MorphologyForm.module.css';
import { MorphologySection } from './MorphologySection';
import { PartsPicker } from './PartsPicker';

const toOptions = <T extends string>(values: readonly T[], texts: Record<T, { label: string; hint: string }>): ChoiceOption<T>[] =>
  values.map((value) => ({ value, label: texts[value].label, hint: texts[value].hint }));

/** Une partie ne peut être à la fois « à valoriser » et « à ne pas accentuer » : on la déplace d'une liste à l'autre. */
const toggled = (list: BodyPart[], part: BodyPart): BodyPart[] => (list.includes(part) ? list.filter((p) => p !== part) : [...list, part]);
const without = (list: BodyPart[], part: BodyPart): BodyPart[] => list.filter((p) => p !== part);

/** Les choix restent en brouillon jusqu'au clic sur « Enregistrer ». */
export function MorphologyForm({ saved }: { saved: Morphology }) {
  const [draft, setDraft] = useState<Morphology>(saved);
  const save = useSaveMorphology();
  const T = TEXTS.morphology;
  const isDirty = !isSameMorphology(draft, saved);
  const update = (patch: Partial<Morphology>) => {
    save.reset();
    setDraft((current) => ({ ...current, ...patch }));
  };

  return (
    <>
      <MorphologySection title={T.height.title}>
        <ChoiceGrid options={toOptions(HEIGHTS, T.height.options)} value={draft.height} onChange={(height) => update({ height })} />
      </MorphologySection>

      <MorphologySection title={T.build.title}>
        <ChoiceGrid options={toOptions(BUILDS, T.build.options)} value={draft.build} onChange={(build) => update({ build })} />
      </MorphologySection>

      <MorphologySection title={T.shape.title} hint={T.shape.help}>
        <ChoiceGrid
          options={BODY_SHAPES.map((shape) => ({ value: shape, label: T.shape.options[shape].label, hint: T.shape.options[shape].hint, icon: <BodyShapeIcon shape={shape} /> }))}
          value={draft.bodyShape}
          onChange={(bodyShape) => update({ bodyShape })}
        />
      </MorphologySection>

      <MorphologySection title={T.highlight.title} hint={T.highlight.hint}>
        <PartsPicker selected={draft.highlight} onToggle={(part) => update({ highlight: toggled(draft.highlight, part), downplay: without(draft.downplay, part) })} />
      </MorphologySection>

      <MorphologySection title={T.downplay.title} hint={T.downplay.hint}>
        <PartsPicker selected={draft.downplay} onToggle={(part) => update({ downplay: toggled(draft.downplay, part), highlight: without(draft.highlight, part) })} />
      </MorphologySection>

      <div className={styles.footer}>
        <p className={styles.status} aria-live="polite">{save.isError ? TEXTS.common.error : save.isSuccess && !isDirty ? T.saved : ''}</p>
        <Button fullWidth disabled={!isDirty} loading={save.isPending} onClick={() => save.mutate(draft)}>{TEXTS.common.save}</Button>
      </div>
    </>
  );
}

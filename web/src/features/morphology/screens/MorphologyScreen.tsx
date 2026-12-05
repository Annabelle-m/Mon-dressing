import { TEXTS } from '@/core/constants/texts';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { BodyShapeIcon } from '../components/BodyShapeIcon';
import { ChoiceGrid, type ChoiceOption } from '../components/ChoiceGrid';
import { MorphologySection } from '../components/MorphologySection';
import { PartsPicker } from '../components/PartsPicker';
import { BODY_SHAPES, BUILDS, HEIGHTS } from '../constants';
import { useMorphology, useSaveMorphology } from '../hooks';
import type { BodyPart, Morphology } from '../types';
import styles from './MorphologyScreen.module.css';

const toOptions = <T extends string>(values: readonly T[], texts: Record<T, { label: string; hint: string }>): ChoiceOption<T>[] =>
  values.map((value) => ({ value, label: texts[value].label, hint: texts[value].hint }));

/** Une partie ne peut être à la fois « à valoriser » et « à ne pas accentuer » : on la déplace d'une liste à l'autre. */
const toggled = (list: BodyPart[], part: BodyPart): BodyPart[] => (list.includes(part) ? list.filter((p) => p !== part) : [...list, part]);
const without = (list: BodyPart[], part: BodyPart): BodyPart[] => list.filter((p) => p !== part);

export function MorphologyScreen() {
  const { data: morphology, isLoading, isError } = useMorphology();
  const save = useSaveMorphology();
  const T = TEXTS.morphology;

  if (isLoading) return <ScreenMessage>{TEXTS.common.loading}</ScreenMessage>;
  if (isError || !morphology) return <ScreenMessage>{TEXTS.common.error}</ScreenMessage>;

  const update = (patch: Partial<Morphology>) => save.mutate({ ...morphology, ...patch });

  return (
    <>
      <ScreenHeader title={T.title} showBack />
      <p className={styles.intro}>{T.intro}</p>
      <p className={styles.status} aria-live="polite">{save.isError ? TEXTS.common.error : save.isSuccess ? T.saved : ''}</p>

      <MorphologySection title={T.height.title}>
        <ChoiceGrid options={toOptions(HEIGHTS, T.height.options)} value={morphology.height} onChange={(height) => update({ height })} />
      </MorphologySection>

      <MorphologySection title={T.build.title}>
        <ChoiceGrid options={toOptions(BUILDS, T.build.options)} value={morphology.build} onChange={(build) => update({ build })} />
      </MorphologySection>

      <MorphologySection title={T.shape.title} hint={T.shape.help}>
        <ChoiceGrid
          options={BODY_SHAPES.map((shape) => ({ value: shape, label: T.shape.options[shape].label, hint: T.shape.options[shape].hint, icon: <BodyShapeIcon shape={shape} /> }))}
          value={morphology.bodyShape}
          onChange={(bodyShape) => update({ bodyShape })}
        />
      </MorphologySection>

      <MorphologySection title={T.highlight.title} hint={T.highlight.hint}>
        <PartsPicker
          selected={morphology.highlight}
          onToggle={(part) => update({ highlight: toggled(morphology.highlight, part), downplay: without(morphology.downplay, part) })}
        />
      </MorphologySection>

      <MorphologySection title={T.downplay.title} hint={T.downplay.hint}>
        <PartsPicker
          selected={morphology.downplay}
          onToggle={(part) => update({ downplay: toggled(morphology.downplay, part), highlight: without(morphology.highlight, part) })}
        />
      </MorphologySection>
    </>
  );
}

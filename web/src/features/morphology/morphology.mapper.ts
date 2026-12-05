import { EMPTY_MORPHOLOGY } from './constants';
import type { Morphology, MorphologyDto, MorphologyRow } from './types';

export const fromRow = (row: MorphologyRow | null): Morphology =>
  row
    ? { height: row.height, build: row.build, bodyShape: row.body_shape, highlight: row.highlight ?? [], downplay: row.downplay ?? [] }
    : EMPTY_MORPHOLOGY;

export const toRow = (morphology: Morphology) => ({
  height: morphology.height,
  build: morphology.build,
  body_shape: morphology.bodyShape,
  highlight: morphology.highlight,
  downplay: morphology.downplay,
  updated_at: new Date().toISOString(),
});

export const toDto = (morphology: Morphology): MorphologyDto => ({
  height: morphology.height,
  build: morphology.build,
  body_shape: morphology.bodyShape,
  highlight: morphology.highlight,
  downplay: morphology.downplay,
});

export const isMorphologyEmpty = (m: Morphology): boolean =>
  !m.height && !m.build && !m.bodyShape && m.highlight.length === 0 && m.downplay.length === 0;

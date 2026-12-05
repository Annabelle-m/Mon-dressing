import type { Morphology } from './types';

/** Les listes sont comparées sans tenir compte de l'ordre de sélection. */
const sameSet = (a: readonly string[], b: readonly string[]): boolean => a.length === b.length && a.every((item) => b.includes(item));

export const isSameMorphology = (a: Morphology, b: Morphology): boolean =>
  a.height === b.height && a.build === b.build && a.bodyShape === b.bodyShape && sameSet(a.highlight, b.highlight) && sameSet(a.downplay, b.downplay);

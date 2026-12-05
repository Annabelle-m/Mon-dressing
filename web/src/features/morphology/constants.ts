import { BodyPart, BodyShape, Build, Height, type Morphology } from './types';

export const EMPTY_MORPHOLOGY: Morphology = { height: null, build: null, bodyShape: null, highlight: [], downplay: [] };

export const HEIGHTS: readonly Height[] = Object.values(Height);
export const BUILDS: readonly Build[] = Object.values(Build);
export const BODY_SHAPES: readonly BodyShape[] = Object.values(BodyShape);
export const BODY_PARTS: readonly BodyPart[] = Object.values(BodyPart);

/** Largeurs (épaules, taille, hanches) servant à dessiner la silhouette de chaque forme. */
export const SHAPE_WIDTHS: Record<Exclude<BodyShape, 'unknown'>, readonly [number, number, number]> = {
  h: [30, 28, 30],
  x: [34, 20, 34],
  a: [26, 22, 36],
  v: [38, 24, 28],
  o: [30, 38, 30],
};

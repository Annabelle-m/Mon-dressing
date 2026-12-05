import { SHAPE_WIDTHS } from '../constants';
import type { BodyShape } from '../types';

const VIEWBOX = '0 0 60 76';
const CENTER = 30;
const TOP = 6;
const WAIST_Y = 34;
const BOTTOM = 66;

interface BodyShapeIconProps {
  shape: BodyShape;
}

/** Silhouette simplifiée (épaules, taille, hanches) pour reconnaître sa forme du premier coup d'œil. */
export function BodyShapeIcon({ shape }: BodyShapeIconProps) {
  if (shape === 'unknown') {
    return (
      <svg viewBox={VIEWBOX} width="44" height="56" aria-hidden="true">
        <text x={CENTER} y="46" textAnchor="middle" fontSize="40" fill="currentColor" fontFamily="serif">?</text>
      </svg>
    );
  }
  const [shoulders, waist, hips] = SHAPE_WIDTHS[shape];
  const half = (width: number) => width / 2;
  const path = [
    `M${CENTER - half(shoulders)} ${TOP}`,
    `L${CENTER + half(shoulders)} ${TOP}`,
    `Q${CENTER + half(waist)} ${WAIST_Y} ${CENTER + half(waist)} ${WAIST_Y}`,
    `Q${CENTER + half(hips)} ${BOTTOM - 12} ${CENTER + half(hips)} ${BOTTOM}`,
    `L${CENTER - half(hips)} ${BOTTOM}`,
    `Q${CENTER - half(hips)} ${BOTTOM - 12} ${CENTER - half(waist)} ${WAIST_Y}`,
    `Q${CENTER - half(waist)} ${WAIST_Y} ${CENTER - half(shoulders)} ${TOP}Z`,
  ].join(' ');
  return (
    <svg viewBox={VIEWBOX} width="44" height="56" aria-hidden="true">
      <path d={path} fill="currentColor" opacity="0.85" strokeLinejoin="round" />
    </svg>
  );
}

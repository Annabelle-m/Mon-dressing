import type { Placement } from './collageLayout';

const BOARD_PADDING = 2;
const BOARD_SIZE = 100;
/** Agrandissement maximal par axe : évite de déformer la disposition quand il y a très peu de pièces. */
const MAX_STRETCH = 1.6;

/** Recadre les pièces sur la planche : l'ensemble occupe toute la surface, sans marge inutile. */
export function fitToBoard(placements: Placement[]): Placement[] {
  if (placements.length === 0) return placements;
  const minX = Math.min(...placements.map((p) => p.rect.x));
  const minY = Math.min(...placements.map((p) => p.rect.y));
  const width = Math.max(...placements.map((p) => p.rect.x + p.rect.w)) - minX;
  const height = Math.max(...placements.map((p) => p.rect.y + p.rect.h)) - minY;
  const inner = BOARD_SIZE - 2 * BOARD_PADDING;
  const scaleX = Math.min(MAX_STRETCH, inner / width);
  const scaleY = Math.min(MAX_STRETCH, inner / height);
  const offsetX = BOARD_PADDING + (inner - width * scaleX) / 2;
  const offsetY = BOARD_PADDING + (inner - height * scaleY) / 2;
  return placements.map(({ garment, rect }) => ({
    garment,
    rect: { ...rect, x: offsetX + (rect.x - minX) * scaleX, y: offsetY + (rect.y - minY) * scaleY, w: rect.w * scaleX, h: rect.h * scaleY },
  }));
}

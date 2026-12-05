import type { Placement } from './collageLayout';

const BOARD_PADDING = 2;
const BOARD_SIZE = 100;
const BOARD_CENTER_X = BOARD_SIZE / 2;
/** Agrandissement maximal par axe : évite de déformer la disposition quand il y a très peu de pièces. */
const MAX_STRETCH = 1.6;

/**
 * Recadre les pièces sur la planche sans marge inutile.
 * Horizontalement on reste symétrique autour du centre : la pièce principale (haut, pantalon, robe) est toujours centrée.
 */
export function fitToBoard(placements: Placement[]): Placement[] {
  if (placements.length === 0) return placements;
  const inner = BOARD_SIZE - 2 * BOARD_PADDING;
  const minY = Math.min(...placements.map((p) => p.rect.y));
  const height = Math.max(...placements.map((p) => p.rect.y + p.rect.h)) - minY;
  const halfWidth = Math.max(...placements.map((p) => Math.max(BOARD_CENTER_X - p.rect.x, p.rect.x + p.rect.w - BOARD_CENTER_X)));
  const scaleX = Math.min(MAX_STRETCH, inner / 2 / halfWidth);
  const scaleY = Math.min(MAX_STRETCH, inner / height);
  const offsetY = BOARD_PADDING + (inner - height * scaleY) / 2;
  return placements.map(({ garment, rect }) => ({
    garment,
    rect: {
      ...rect,
      x: BOARD_CENTER_X + (rect.x - BOARD_CENTER_X) * scaleX,
      y: offsetY + (rect.y - minY) * scaleY,
      w: rect.w * scaleX,
      h: rect.h * scaleY,
    },
  }));
}

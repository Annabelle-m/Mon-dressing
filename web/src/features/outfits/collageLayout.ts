import { GarmentCategory, Subcategory } from '@/core/constants/garment';
import type { Garment } from '@/features/wardrobe/types';

/** Position d'une pièce sur la planche, en % de sa largeur et de sa hauteur. */
export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
}

export interface Placement {
  garment: Garment;
  rect: Rect;
}

type SlotName =
  | 'dress' | 'upper' | 'bottom' | 'outer' | 'shoes'
  | 'scarf' | 'glasses' | 'bag' | 'headwear' | 'gloves' | 'belt'
  | 'extra1' | 'extra2';

/** Disposition « planche de tendance » : pièce principale au centre, le reste autour (la ceinture reste à côté : posée sur la robe, elle disparaît). */
const SLOTS: Record<SlotName, Rect> = {
  dress: { x: 27, y: 5, w: 46, h: 86, z: 1 },
  upper: { x: 26, y: 4, w: 48, h: 38, z: 1 },
  bottom: { x: 29, y: 36, w: 42, h: 56, z: 2 },
  outer: { x: 0, y: 3, w: 38, h: 36, z: 3 },
  headwear: { x: 3, y: 42, w: 24, h: 20, z: 3 },
  belt: { x: 3, y: 64, w: 28, h: 12, z: 3 },
  gloves: { x: 3, y: 78, w: 24, h: 18, z: 3 },
  scarf: { x: 64, y: 2, w: 34, h: 32, z: 3 },
  glasses: { x: 68, y: 37, w: 30, h: 10, z: 3 },
  bag: { x: 66, y: 49, w: 32, h: 26, z: 3 },
  shoes: { x: 64, y: 76, w: 34, h: 22, z: 3 },
  extra1: { x: 30, y: 92, w: 14, h: 8, z: 3 },
  extra2: { x: 46, y: 92, w: 14, h: 8, z: 3 },
};

const OVERFLOW_SLOTS: readonly SlotName[] = ['extra1', 'extra2'];

const CATEGORY_SLOT: Partial<Record<GarmentCategory, SlotName>> = {
  [GarmentCategory.Dress]: 'dress',
  [GarmentCategory.Tops]: 'upper',
  [GarmentCategory.Sweater]: 'upper',
  [GarmentCategory.Sweatshirt]: 'upper',
  [GarmentCategory.Jacket]: 'outer',
  [GarmentCategory.Coat]: 'outer',
  [GarmentCategory.Pants]: 'bottom',
  [GarmentCategory.Jeans]: 'bottom',
  [GarmentCategory.Shorts]: 'bottom',
  [GarmentCategory.Skirt]: 'bottom',
  [GarmentCategory.Shoes]: 'shoes',
};

const ACCESSORY_SLOT: Partial<Record<Subcategory, SlotName>> = {
  [Subcategory.Scarf]: 'scarf',
  [Subcategory.Bag]: 'bag',
  [Subcategory.Glasses]: 'glasses',
  [Subcategory.Beanie]: 'headwear',
  [Subcategory.Cap]: 'headwear',
  [Subcategory.Hat]: 'headwear',
  [Subcategory.Gloves]: 'gloves',
  [Subcategory.Belt]: 'belt',
};

/** Pull et sweat passent avant le haut léger : c'est la couche visible au centre. */
const LAYER_CATEGORIES: readonly GarmentCategory[] = [GarmentCategory.Sweater, GarmentCategory.Sweatshirt];

const preferredSlot = (garment: Garment): SlotName | undefined =>
  garment.category === GarmentCategory.Accessories
    ? garment.subcategory
      ? ACCESSORY_SLOT[garment.subcategory]
      : undefined
    : CATEGORY_SLOT[garment.category];

const layerFirst = (a: Garment, b: Garment): number =>
  Number(LAYER_CATEGORIES.includes(b.category)) - Number(LAYER_CATEGORIES.includes(a.category));

/** Place chaque pièce sur la planche ; une pièce sans emplacement libre n'apparaît que dans la liste. */
export function layoutCollage(garments: Garment[]): Placement[] {
  const taken = new Set<SlotName>();
  const placements: Placement[] = [];
  for (const garment of [...garments].sort(layerFirst)) {
    let slot = preferredSlot(garment);
    if (!slot || taken.has(slot)) slot = OVERFLOW_SLOTS.find((candidate) => !taken.has(candidate));
    if (!slot) continue;
    taken.add(slot);
    placements.push({ garment, rect: SLOTS[slot] });
  }
  return placements;
}

const FULL_BOARD_RATIO = 5 / 7;
const MEDIUM_BOARD_RATIO = 5 / 6;
const COMPACT_BOARD_RATIO = 1;
const COMPACT_MAX_PIECES = 5;
const MEDIUM_MAX_PIECES = 7;

/** Moins il y a de pièces, plus la planche est courte : pas de grand vide autour des pièces. */
export function boardAspectRatio(pieceCount: number): number {
  if (pieceCount <= COMPACT_MAX_PIECES) return COMPACT_BOARD_RATIO;
  if (pieceCount <= MEDIUM_MAX_PIECES) return MEDIUM_BOARD_RATIO;
  return FULL_BOARD_RATIO;
}

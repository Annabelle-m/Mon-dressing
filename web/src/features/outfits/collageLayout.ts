import { GarmentCategory, Subcategory } from '@/core/constants/garment';
import type { Garment } from '@/features/wardrobe/types';
import { fitToBoard } from './collageFit';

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

/** Disposition « planche de tendance » serrée (planche 2/3) : pièce principale au centre, accessoires grands autour. */
const SLOTS: Record<SlotName, Rect> = {
  dress: { x: 24, y: 3, w: 52, h: 85, z: 1 },
  upper: { x: 27, y: 6, w: 48, h: 40, z: 2 },
  bottom: { x: 24, y: 32, w: 46, h: 56, z: 1 },
  outer: { x: 0, y: 3, w: 44, h: 34, z: 1 },
  scarf: { x: 68, y: 2, w: 32, h: 34, z: 3 },
  glasses: { x: 72, y: 37, w: 27, h: 10, z: 3 },
  bag: { x: 68, y: 48, w: 31, h: 24, z: 3 },
  shoes: { x: 68, y: 73, w: 32, h: 20, z: 3 },
  headwear: { x: 2, y: 47, w: 26, h: 18, z: 3 },
  gloves: { x: 1, y: 66, w: 26, h: 18, z: 3 },
  belt: { x: 2, y: 86, w: 28, h: 10, z: 3 },
  extra1: { x: 32, y: 89, w: 20, h: 10, z: 3 },
  extra2: { x: 54, y: 89, w: 20, h: 10, z: 3 },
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
  return fitToBoard(placements);
}

const FULL_BOARD_RATIO = 2 / 3;
const MEDIUM_BOARD_RATIO = 4 / 5;
const COMPACT_BOARD_RATIO = 1;
const COMPACT_MAX_PIECES = 3;
const MEDIUM_MAX_PIECES = 5;

/** Moins il y a de pièces, plus la planche est courte : pas de grand vide autour des pièces. */
export function boardAspectRatio(pieceCount: number): number {
  if (pieceCount <= COMPACT_MAX_PIECES) return COMPACT_BOARD_RATIO;
  if (pieceCount <= MEDIUM_MAX_PIECES) return MEDIUM_BOARD_RATIO;
  return FULL_BOARD_RATIO;
}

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

type CoreSlot = 'dress' | 'upper' | 'bottom' | 'outer';
type SideKind = 'scarf' | 'glasses' | 'jewelry' | 'headwear' | 'gloves' | 'belt' | 'bag' | 'shoes' | 'extra';

/** Pièces principales : au centre de la planche (la veste déborde en haut à gauche). */
const CORE_SLOTS: Record<CoreSlot, Rect> = {
  dress: { x: 24, y: 3, w: 52, h: 85, z: 1 },
  upper: { x: 27, y: 6, w: 48, h: 40, z: 2 },
  bottom: { x: 24, y: 32, w: 46, h: 56, z: 1 },
  outer: { x: 0, y: 3, w: 44, h: 34, z: 1 },
};

/** Accessoires : empilés sans trou dans une colonne latérale, ils restent serrés autour de la tenue. */
const SIDE_SIZE: Record<SideKind, { w: number; h: number }> = {
  scarf: { w: 28, h: 26 },
  glasses: { w: 26, h: 9 },
  jewelry: { w: 20, h: 12 },
  headwear: { w: 26, h: 16 },
  gloves: { w: 24, h: 16 },
  belt: { w: 28, h: 8 },
  bag: { w: 28, h: 20 },
  shoes: { w: 28, h: 16 },
  extra: { w: 20, h: 12 },
};

const RIGHT_ORDER: readonly SideKind[] = ['scarf', 'glasses', 'jewelry', 'belt', 'bag', 'shoes', 'extra'];
const LEFT_ORDER: readonly SideKind[] = ['headwear', 'gloves'];
const RIGHT_COLUMN_X = 72;
const LEFT_COLUMN_X = 1;
const COLUMN_TOP = 3;
const COLUMN_BOTTOM = 97;
const SIDE_GAP = 1.5;
const SIDE_Z = 3;

const CORE_CATEGORY: Partial<Record<GarmentCategory, CoreSlot>> = {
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
};

const ACCESSORY_KIND: Partial<Record<Subcategory, SideKind>> = {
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

const coreSlotOf = (garment: Garment): CoreSlot | undefined => CORE_CATEGORY[garment.category];

/** Type de pièce latérale ; bagues, colliers et autres petits accessoires sont des « bijoux », agrandis pour rester lisibles. */
function sideKindOf(garment: Garment): SideKind {
  if (garment.category === GarmentCategory.Shoes) return 'shoes';
  if (garment.category !== GarmentCategory.Accessories) return 'extra';
  return (garment.subcategory && ACCESSORY_KIND[garment.subcategory]) || 'jewelry';
}

const layerFirst = (a: Garment, b: Garment): number =>
  Number(LAYER_CATEGORIES.includes(b.category)) - Number(LAYER_CATEGORIES.includes(a.category));

interface Column {
  x: number;
  next: number;
  items: Placement[];
}

/** Ajoute la pièce en bas de la colonne si elle y tient. */
function pushToColumn(column: Column, garment: Garment, kind: SideKind, out: Placement[]): boolean {
  const { w, h } = SIDE_SIZE[kind];
  if (column.next + h > COLUMN_BOTTOM) return false;
  const placement = { garment, rect: { x: column.x, y: column.next, w, h, z: SIDE_Z } };
  out.push(placement);
  column.items.push(placement);
  column.next += h + SIDE_GAP;
  return true;
}

/** Centre la pile verticalement dans l'espace restant : les accessoires restent à hauteur de la tenue, pas collés en haut. */
function centerColumn(column: Column): void {
  const free = COLUMN_BOTTOM - (column.next - SIDE_GAP);
  if (free <= 0) return;
  for (const item of column.items) item.rect = { ...item.rect, y: item.rect.y + free / 2 };
}

/** Place chaque pièce sur la planche ; une pièce sans emplacement libre n'apparaît que dans la liste. */
export function layoutCollage(garments: Garment[]): Placement[] {
  const taken = new Set<CoreSlot>();
  const placements: Placement[] = [];
  const side: { garment: Garment; kind: SideKind }[] = [];
  for (const garment of [...garments].sort(layerFirst)) {
    const slot = coreSlotOf(garment);
    if (slot && !taken.has(slot)) {
      taken.add(slot);
      placements.push({ garment, rect: CORE_SLOTS[slot] });
    } else {
      side.push({ garment, kind: sideKindOf(garment) });
    }
  }

  const left: Column = { x: LEFT_COLUMN_X, next: taken.has('outer') ? CORE_SLOTS.outer.y + CORE_SLOTS.outer.h + SIDE_GAP : COLUMN_TOP, items: [] };
  const right: Column = { x: RIGHT_COLUMN_X, next: COLUMN_TOP, items: [] };
  const byOrder = (order: readonly SideKind[]) => (a: { kind: SideKind }, b: { kind: SideKind }) => order.indexOf(a.kind) - order.indexOf(b.kind);
  const toLeft = side.filter((item) => LEFT_ORDER.includes(item.kind)).sort(byOrder(LEFT_ORDER));
  const toRight = side.filter((item) => !LEFT_ORDER.includes(item.kind)).sort(byOrder(RIGHT_ORDER));
  for (const { garment, kind } of toLeft) {
    if (!pushToColumn(left, garment, kind, placements)) pushToColumn(right, garment, kind, placements);
  }
  for (const { garment, kind } of toRight) {
    if (!pushToColumn(right, garment, kind, placements)) pushToColumn(left, garment, kind, placements);
  }
  centerColumn(left);
  centerColumn(right);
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

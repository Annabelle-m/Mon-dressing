import type { Garment } from '@/features/wardrobe/types';

/** Retrouve les vêtements d'une tenue (en ignorant ceux supprimés depuis). */
export function resolveGarments(ids: string[], garments: Garment[]): Garment[] {
  const byId = new Map(garments.map((g) => [g.id, g]));
  return ids.map((id) => byId.get(id)).filter((g): g is Garment => g !== undefined);
}

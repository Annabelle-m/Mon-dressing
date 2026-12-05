import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/core/constants/queryKeys';
import { buildTaste } from '@/features/outfits/taste';
import { useDislikedOutfits, useOutfits } from '@/features/outfits/hooks';
import { useGarments } from '@/features/wardrobe/hooks';
import { fetchGarmentUsage } from './usage.api';
import { UsageStatus, type GarmentUsage } from './types';

/** Usage de chaque pièce, recalculé quand le dressing, les favoris ou les refus changent. */
export function useGarmentUsage() {
  const { data: garments = [] } = useGarments();
  const { data: outfits = [] } = useOutfits();
  const { data: disliked = [] } = useDislikedOutfits();
  const taste = buildTaste(outfits, disliked);
  return useQuery({
    queryKey: [...QUERY_KEYS.garmentUsage, garments.map((g) => `${g.id}${g.isActive}`).join(), taste.liked, taste.disliked],
    queryFn: () => fetchGarmentUsage(garments, taste),
    enabled: garments.length > 0,
    staleTime: Infinity,
  });
}

/** Pièces oubliées (souvent refusées, jamais aimées), avec leur comptage. */
export function useForgottenGarments() {
  const { data: garments = [] } = useGarments();
  const { data: usage = [] } = useGarmentUsage();
  const forgotten = usage.filter((u: GarmentUsage) => u.status === UsageStatus.Forgotten);
  return forgotten
    .map((u) => ({ garment: garments.find((g) => g.id === u.garmentId), usage: u }))
    .filter((item): item is { garment: NonNullable<typeof item.garment>; usage: GarmentUsage } => item.garment !== undefined)
    .sort((a, b) => b.usage.dislikeCount - a.usage.dislikeCount);
}

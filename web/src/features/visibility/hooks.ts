import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/core/constants/queryKeys';
import type { GarmentCategory } from '@/core/constants/garment';
import { fetchHiddenCategories, saveHiddenCategories } from './visibility.repository';

export const useHiddenCategories = () => useQuery({ queryKey: QUERY_KEYS.hiddenCategories, queryFn: fetchHiddenCategories });

/** Enregistre à chaque bascule : l'affichage change tout de suite, puis revient en arrière en cas d'échec. */
export function useSetHiddenCategories() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: saveHiddenCategories,
    onMutate: async (next: GarmentCategory[]) => {
      await client.cancelQueries({ queryKey: QUERY_KEYS.hiddenCategories });
      const previous = client.getQueryData<GarmentCategory[]>(QUERY_KEYS.hiddenCategories);
      client.setQueryData(QUERY_KEYS.hiddenCategories, next);
      return { previous };
    },
    onError: (_error, _next, context) => {
      if (context?.previous) client.setQueryData(QUERY_KEYS.hiddenCategories, context.previous);
    },
  });
}

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/core/constants/queryKeys';
import type { Visibility } from './types';
import { fetchVisibility, saveVisibility } from './visibility.repository';

export const useVisibility = () => useQuery({ queryKey: QUERY_KEYS.visibility, queryFn: fetchVisibility });

/** Enregistre à chaque bascule : l'affichage change tout de suite, puis revient en arrière en cas d'échec. */
export function useSetVisibility() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: saveVisibility,
    onMutate: async (next: Visibility) => {
      await client.cancelQueries({ queryKey: QUERY_KEYS.visibility });
      const previous = client.getQueryData<Visibility>(QUERY_KEYS.visibility);
      client.setQueryData(QUERY_KEYS.visibility, next);
      return { previous };
    },
    onError: (_error, _next, context) => {
      if (context?.previous) client.setQueryData(QUERY_KEYS.visibility, context.previous);
    },
  });
}

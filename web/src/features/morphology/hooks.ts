import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/core/constants/queryKeys';
import { fetchMorphology, saveMorphology } from './morphology.repository';
import type { Morphology } from './types';

export const useMorphology = () => useQuery({ queryKey: QUERY_KEYS.morphology, queryFn: fetchMorphology });

/** Enregistre à chaque choix : l'affichage est mis à jour tout de suite, puis restauré en cas d'échec. */
export function useSaveMorphology() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: saveMorphology,
    onMutate: async (next: Morphology) => {
      await client.cancelQueries({ queryKey: QUERY_KEYS.morphology });
      const previous = client.getQueryData<Morphology>(QUERY_KEYS.morphology);
      client.setQueryData(QUERY_KEYS.morphology, next);
      return { previous };
    },
    onError: (_error, _next, context) => {
      if (context?.previous) client.setQueryData(QUERY_KEYS.morphology, context.previous);
    },
  });
}

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/core/constants/queryKeys';
import { useMorphology } from '@/features/morphology/hooks';
import { generateOutfits } from './outfits.api';
import { deleteDislikedOutfit, fetchDislikedOutfits, saveDislikedOutfit } from './dislikes.repository';
import { deleteOutfit, fetchOutfits, renameOutfit, saveOutfit, updateOutfitMeta, setFavorite } from './outfits.repository';
import type { OutfitDraft } from './types';

export const useOutfits = () => useQuery({ queryKey: QUERY_KEYS.outfits, queryFn: fetchOutfits });

/** La morphologie du profil est jointe à chaque génération pour que la styliste adapte ses tenues. */
export function useGenerateOutfits() {
  const { data: morphology } = useMorphology();
  return useMutation({ mutationFn: (params: Parameters<typeof generateOutfits>[0]) => generateOutfits({ ...params, morphology }) });
}

function useOutfitMutation<TVariables>(fn: (variables: TVariables) => Promise<void>) {
  const client = useQueryClient();
  return useMutation({ mutationFn: fn, onSuccess: () => client.invalidateQueries({ queryKey: QUERY_KEYS.outfits }) });
}

export const useSaveOutfit = () =>
  useOutfitMutation(({ draft, isFavorite }: { draft: OutfitDraft; isFavorite: boolean }) => saveOutfit(draft, isFavorite));
export const useSetFavorite = () => useOutfitMutation(({ id, isFavorite }: { id: string; isFavorite: boolean }) => setFavorite(id, isFavorite));
export const useRenameOutfit = () => useOutfitMutation(({ id, title }: { id: string; title: string }) => renameOutfit(id, title));
export const useUpdateOutfitMeta = () =>
  useOutfitMutation(({ id, ...meta }: { id: string } & Pick<OutfitDraft, 'season' | 'occasion'>) => updateOutfitMeta(id, meta));
export const useDeleteOutfit = () => useOutfitMutation((id: string) => deleteOutfit(id));

export const useDislikedOutfits = () => useQuery({ queryKey: QUERY_KEYS.dislikedOutfits, queryFn: fetchDislikedOutfits });

export const useDislikeOutfit = () => {
  const client = useQueryClient();
  return useMutation({ mutationFn: saveDislikedOutfit, onSuccess: () => client.invalidateQueries({ queryKey: QUERY_KEYS.dislikedOutfits }) });
};

export const useUndoDislike = () => {
  const client = useQueryClient();
  return useMutation({ mutationFn: deleteDislikedOutfit, onSuccess: () => client.invalidateQueries({ queryKey: QUERY_KEYS.dislikedOutfits }) });
};

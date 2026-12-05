import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/core/constants/queryKeys';
import { generateOutfits } from './outfits.api';
import { deleteOutfit, fetchOutfits, renameOutfit, saveOutfit, setFavorite } from './outfits.repository';
import type { OutfitDraft } from './types';

export const useOutfits = () => useQuery({ queryKey: QUERY_KEYS.outfits, queryFn: fetchOutfits });

export const useGenerateOutfits = () => useMutation({ mutationFn: generateOutfits });

function useOutfitMutation<TVariables>(fn: (variables: TVariables) => Promise<void>) {
  const client = useQueryClient();
  return useMutation({ mutationFn: fn, onSuccess: () => client.invalidateQueries({ queryKey: QUERY_KEYS.outfits }) });
}

export const useSaveOutfit = () =>
  useOutfitMutation(({ draft, isFavorite }: { draft: OutfitDraft; isFavorite: boolean }) => saveOutfit(draft, isFavorite));
export const useSetFavorite = () => useOutfitMutation(({ id, isFavorite }: { id: string; isFavorite: boolean }) => setFavorite(id, isFavorite));
export const useRenameOutfit = () => useOutfitMutation(({ id, title }: { id: string; title: string }) => renameOutfit(id, title));
export const useDeleteOutfit = () => useOutfitMutation((id: string) => deleteOutfit(id));

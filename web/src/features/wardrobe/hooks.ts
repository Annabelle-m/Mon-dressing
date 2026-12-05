import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import { QUERY_KEYS } from '@/core/constants/queryKeys';
import { useAuth } from '@/features/auth/useAuth';
import { useVisibility } from '@/features/visibility/hooks';
import { hiddenCount, isGarmentHidden } from '@/features/visibility/types';
import { analyzeGarment } from './wardrobe.api';
import {
  createGarment, deleteDemoGarments, deleteGarment, fetchGarments, insertDemoGarments, setGarmentActive, updateGarment,
} from './wardrobe.repository';
import type { Garment, NewGarment } from './types';

/** Les pièces des catégories et sous-catégories masquées (Profil) disparaissent partout dans l'application. */
export function useGarments() {
  const { data: hidden } = useVisibility();
  const select = useCallback(
    (garments: Garment[]) => (hidden && hiddenCount(hidden) > 0 ? garments.filter((g) => !isGarmentHidden(hidden, g.category, g.subcategory)) : garments),
    [hidden],
  );
  return useQuery({ queryKey: QUERY_KEYS.garments, queryFn: fetchGarments, select });
}

export function useAnalyzeGarment() {
  return useMutation({ mutationFn: analyzeGarment });
}

export function useCreateGarment() {
  const { user } = useAuth();
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ garment, image }: { garment: NewGarment; image: Blob }) => {
      if (!user) throw new Error('Non connecté');
      return createGarment(user.id, garment, image);
    },
    onSuccess: () => client.invalidateQueries({ queryKey: QUERY_KEYS.garments }),
  });
}

export function useDeleteGarment() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (garment: Garment) => deleteGarment(garment),
    onSuccess: () => client.invalidateQueries({ queryKey: QUERY_KEYS.garments }),
  });
}

function useGarmentMutation<TVariables>(fn: (variables: TVariables) => Promise<void>) {
  const client = useQueryClient();
  return useMutation({ mutationFn: fn, onSuccess: () => client.invalidateQueries({ queryKey: QUERY_KEYS.garments }) });
}

export const useUpdateGarment = () => useGarmentMutation(({ id, garment }: { id: string; garment: NewGarment }) => updateGarment(id, garment));
export const useSetGarmentActive = () => useGarmentMutation(({ id, isActive }: { id: string; isActive: boolean }) => setGarmentActive(id, isActive));
export const useLoadDemoGarments = () => useGarmentMutation(insertDemoGarments);
export const useRemoveDemoGarments = () => useGarmentMutation(deleteDemoGarments);

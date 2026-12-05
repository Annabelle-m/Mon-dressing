import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/core/constants/queryKeys';
import { useAuth } from '@/features/auth/useAuth';
import { analyzeGarment } from './wardrobe.api';
import { createGarment, deleteGarment, fetchGarments } from './wardrobe.repository';
import type { Garment, NewGarment } from './types';

export const useGarments = () => useQuery({ queryKey: QUERY_KEYS.garments, queryFn: fetchGarments });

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

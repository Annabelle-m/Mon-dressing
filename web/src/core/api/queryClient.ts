import { QueryClient } from '@tanstack/react-query';
import { QUERY_STALE_TIME_MS } from '@/core/constants/limits';

export const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: QUERY_STALE_TIME_MS, refetchOnWindowFocus: false } },
});

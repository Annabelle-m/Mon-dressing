import { useCallback, useState } from 'react';

/** Gère un ensemble d'identifiants sélectionnés (ajout/retrait au toucher). */
export function useIdSelection(initialIds: Iterable<string> = []) {
  const [ids, setIds] = useState<ReadonlySet<string>>(() => new Set(initialIds));

  const toggle = useCallback((id: string) => {
    setIds((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }, []);

  const clear = useCallback(() => setIds(new Set()), []);

  return { ids, toggle, clear };
}

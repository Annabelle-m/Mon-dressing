import { useState } from 'react';
import { toFriendlyAuthError } from './authErrors';

/** Exécute une action d'auth en gérant chargement et message d'erreur lisible. */
export function useAuthAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (action: () => Promise<void>): Promise<boolean> => {
    setBusy(true);
    setError(null);
    try {
      await action();
      return true;
    } catch (e) {
      setError(toFriendlyAuthError(e));
      return false;
    } finally {
      setBusy(false);
    }
  };

  return { busy, error, setError, run };
}

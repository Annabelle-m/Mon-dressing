import { useState } from 'react';
import type { OutfitDraft } from './types';

interface HistoryEntry {
  drafts: OutfitDraft[];
  /** Vrai si la tenue a été quittée via « Je n'aime pas » (le refus doit alors être annulé). */
  wasDisliked: boolean;
}

/** Tenue affichée + pile des tenues précédentes pour pouvoir revenir en arrière. */
export function useOutfitHistory() {
  const [shown, setShown] = useState<OutfitDraft[] | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  /** Affiche de nouvelles tenues en mémorisant les précédentes. */
  const show = (drafts: OutfitDraft[], previousWasDisliked: boolean) => {
    if (shown) setHistory((h) => [...h, { drafts: shown, wasDisliked: previousWasDisliked }]);
    setShown(drafts);
  };

  /** Revient à la tenue précédente et la renvoie (undefined s'il n'y en a pas). */
  const back = (): HistoryEntry | undefined => {
    const last = history[history.length - 1];
    if (!last) return undefined;
    setHistory((h) => h.slice(0, -1));
    setShown(last.drafts);
    return last;
  };

  return { shown, show, back, canGoBack: history.length > 0 };
}

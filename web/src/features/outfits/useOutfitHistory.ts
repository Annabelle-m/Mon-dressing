import { useSyncExternalStore } from 'react';
import { STORAGE_KEYS } from '@/core/constants/storageKeys';
import type { OutfitDraft } from './types';

interface HistoryEntry {
  drafts: OutfitDraft[];
  /** Vrai si la tenue a été quittée via « Je n'aime pas » (le refus doit alors être annulé). */
  wasDisliked: boolean;
}

interface State {
  shown: OutfitDraft[] | null;
  history: HistoryEntry[];
}

const EMPTY_STATE: State = { shown: null, history: [] };

const load = (): State => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEYS.outfitGenerator);
    return raw ? (JSON.parse(raw) as State) : EMPTY_STATE;
  } catch {
    return EMPTY_STATE;
  }
};

/** Store au niveau du module : il survit à la navigation (détail d'une pièce, retour…). */
let state: State = load();
const listeners = new Set<() => void>();

const setState = (next: State) => {
  state = next;
  try {
    sessionStorage.setItem(STORAGE_KEYS.outfitGenerator, JSON.stringify(next));
  } catch {
    /* stockage indisponible : l'état reste en mémoire */
  }
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** Affiche de nouvelles tenues en mémorisant les précédentes. */
const show = (drafts: OutfitDraft[], previousWasDisliked: boolean) =>
  setState({
    shown: drafts,
    history: state.shown ? [...state.history, { drafts: state.shown, wasDisliked: previousWasDisliked }] : state.history,
  });

/** Revient à la tenue précédente et la renvoie (undefined s'il n'y en a pas). */
const back = (): HistoryEntry | undefined => {
  const last = state.history[state.history.length - 1];
  if (!last) return undefined;
  setState({ shown: last.drafts, history: state.history.slice(0, -1) });
  return last;
};

/** Tenue affichée + pile des tenues précédentes pour pouvoir revenir en arrière. */
export function useOutfitHistory() {
  const current = useSyncExternalStore(subscribe, () => state);
  return { shown: current.shown, show, back, canGoBack: current.history.length > 0 };
}

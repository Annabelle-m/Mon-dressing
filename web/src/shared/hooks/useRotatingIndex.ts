import { useEffect, useState } from 'react';

/** Indice qui avance toutes les `intervalMs` et s'arrête sur le dernier élément. */
export function useRotatingIndex(count: number, intervalMs: number): number {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIndex((current) => Math.min(current + 1, count - 1)), intervalMs);
    return () => clearInterval(timer);
  }, [count, intervalMs]);
  return index;
}

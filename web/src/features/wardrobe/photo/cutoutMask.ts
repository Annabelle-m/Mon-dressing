import { MASK_EDGE_HIGH, MASK_EDGE_LOW } from '@/core/constants/photoStudio';

const OPAQUE = 255;
const NEIGHBOR_OFFSETS = (width: number): readonly number[] => [-1, 1, -width, width];

const smoothstep = (value: number): number => value * value * (3 - 2 * value);

/** Rend le contour net : les pixels à peine visibles (reste de sol, halo) disparaissent, le bord garde une transition douce. */
function hardenEdges({ data }: ImageData): void {
  const low = MASK_EDGE_LOW * OPAQUE;
  const span = (MASK_EDGE_HIGH - MASK_EDGE_LOW) * OPAQUE;
  for (let i = 3; i < data.length; i += 4) {
    const ratio = Math.min(1, Math.max(0, (data[i] - low) / span));
    data[i] = Math.round(OPAQUE * smoothstep(ratio));
  }
}

/** Ne garde que la plus grande zone visible : les îlots de décor isolés sont effacés. */
function keepLargestRegion({ data, width, height }: ImageData): void {
  const size = width * height;
  const labels = new Uint32Array(size);
  const stack = new Int32Array(size);
  const offsets = NEIGHBOR_OFFSETS(width);
  const areas: number[] = [0];

  for (let start = 0; start < size; start++) {
    if (labels[start] !== 0 || data[start * 4 + 3] === 0) continue;
    const label = areas.length;
    let area = 0;
    let top = 0;
    stack[top++] = start;
    labels[start] = label;
    while (top > 0) {
      const index = stack[--top];
      area++;
      const x = index % width;
      for (const offset of offsets) {
        const next = index + offset;
        if (next < 0 || next >= size) continue;
        const nextX = next % width;
        if (Math.abs(nextX - x) > 1) continue;
        if (labels[next] !== 0 || data[next * 4 + 3] === 0) continue;
        labels[next] = label;
        stack[top++] = next;
      }
    }
    areas.push(area);
  }
  if (areas.length <= 2) return;

  const largest = areas.indexOf(Math.max(...areas.slice(1)));
  for (let i = 0; i < size; i++) {
    if (labels[i] !== largest) data[i * 4 + 3] = 0;
  }
}

/** Nettoie le détourage brut du modèle avant de le poser sur le fond blanc. */
export function cleanCutout(image: ImageData): void {
  hardenEdges(image);
  keepLargestRegion(image);
}

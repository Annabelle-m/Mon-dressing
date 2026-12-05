import {
  CUTOUT_ALPHA_THRESHOLD, CUTOUT_OPAQUE_ALPHA, STUDIO_BACKGROUND, STUDIO_HEIGHT_PX, STUDIO_HIGHLIGHT_PERCENTILE,
  STUDIO_JPEG_QUALITY, STUDIO_MAX_GAIN, STUDIO_PADDING_RATIO, STUDIO_SHADOW_HEIGHT_RATIO, STUDIO_SHADOW_OPACITY,
  STUDIO_TARGET_LUMA, STUDIO_WIDTH_PX,
} from '@/core/constants/photoStudio';
import { IMAGE_MIME_JPEG } from '@/core/constants/limits';
import { cleanCutout } from './cutoutMask';

const LUMA = { r: 0.299, g: 0.587, b: 0.114 };
const HISTOGRAM_SIZE = 256;

interface Box { x: number; y: number; width: number; height: number }

function createCanvas(width: number, height: number): { canvas: HTMLCanvasElement; context: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas indisponible');
  return { canvas, context };
}

/** Rectangle englobant les pixels visibles du détourage. */
function visibleBox({ data, width, height }: ImageData): Box {
  let minX = width, minY = height, maxX = -1, maxY = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] < CUTOUT_ALPHA_THRESHOLD) continue;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  if (maxX < 0) return { x: 0, y: 0, width, height };
  return { x: minX, y: minY, width: maxX - minX + 1, height: maxY - minY + 1 };
}

/** Éclaircit légèrement le vêtement en multipliant ses pixels par un même gain : les teintes ne changent pas. */
function brighten(image: ImageData): void {
  const { data } = image;
  const histogram = new Array<number>(HISTOGRAM_SIZE).fill(0);
  let counted = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < CUTOUT_OPAQUE_ALPHA) continue;
    histogram[Math.round(LUMA.r * data[i] + LUMA.g * data[i + 1] + LUMA.b * data[i + 2])]++;
    counted++;
  }
  if (counted === 0) return;
  let cumulative = 0;
  let highlight = HISTOGRAM_SIZE - 1;
  for (let level = 0; level < HISTOGRAM_SIZE; level++) {
    cumulative += histogram[level];
    if (cumulative >= counted * STUDIO_HIGHLIGHT_PERCENTILE) { highlight = level; break; }
  }
  const gain = Math.min(STUDIO_MAX_GAIN, Math.max(1, STUDIO_TARGET_LUMA / Math.max(1, highlight)));
  if (gain === 1) return;
  for (let i = 0; i < data.length; i += 4) {
    data[i] = Math.min(255, data[i] * gain);
    data[i + 1] = Math.min(255, data[i + 1] * gain);
    data[i + 2] = Math.min(255, data[i + 2] * gain);
  }
}

function drawContactShadow(context: CanvasRenderingContext2D, box: Box): void {
  const radiusX = box.width / 2;
  const radiusY = box.height * STUDIO_SHADOW_HEIGHT_RATIO;
  context.save();
  context.translate(box.x + radiusX, box.y + box.height);
  context.scale(1, radiusY / radiusX);
  const gradient = context.createRadialGradient(0, 0, 0, 0, 0, radiusX);
  gradient.addColorStop(0, `rgba(0, 0, 0, ${STUDIO_SHADOW_OPACITY})`);
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
  context.fillStyle = gradient;
  context.beginPath();
  context.arc(0, 0, radiusX, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

/**
 * Pose le vêtement détouré, centré, sur un fond blanc 4:5.
 * `studio` ajoute un éclaircissement doux et une ombre légère ; sans, les pixels du vêtement restent ceux de la photo.
 */
export async function renderOnWhite(cutout: Blob, studio: boolean): Promise<Blob> {
  const bitmap = await createImageBitmap(cutout);
  const source = createCanvas(bitmap.width, bitmap.height);
  source.context.drawImage(bitmap, 0, 0);
  const pixels = source.context.getImageData(0, 0, bitmap.width, bitmap.height);
  cleanCutout(pixels);
  const box = visibleBox(pixels);
  if (studio) brighten(pixels);
  source.context.putImageData(pixels, 0, 0);

  const { canvas, context } = createCanvas(STUDIO_WIDTH_PX, STUDIO_HEIGHT_PX);
  context.fillStyle = STUDIO_BACKGROUND;
  context.fillRect(0, 0, canvas.width, canvas.height);

  const available = { width: canvas.width * (1 - 2 * STUDIO_PADDING_RATIO), height: canvas.height * (1 - 2 * STUDIO_PADDING_RATIO) };
  const scale = Math.min(available.width / box.width, available.height / box.height);
  const target: Box = {
    width: box.width * scale,
    height: box.height * scale,
    x: (canvas.width - box.width * scale) / 2,
    y: (canvas.height - box.height * scale) / 2,
  };
  if (studio) drawContactShadow(context, target);
  context.drawImage(source.canvas, box.x, box.y, box.width, box.height, target.x, target.y, target.width, target.height);

  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Compression impossible'))), IMAGE_MIME_JPEG, STUDIO_JPEG_QUALITY),
  );
}

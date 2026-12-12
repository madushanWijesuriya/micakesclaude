// Turns one edited cake photo into a cake cutout (docs/PHOTOS.md, DESIGN.md "Images").
// Input: a Gemini edit on a flat key colour (green #00FF00 or magenta #FF00FF), or a PNG that already
// has real transparency. Output: a square WebP with alpha, the cake centred with the same margin.
import sharp from 'sharp';

type RGB = [number, number, number];

/** Empty space on each side of the cake, as a share of the square's side. Same for every cutout. */
export const MARGIN = 0.06;
/** Largest side of the written WebP. The hero shows cutouts at most 420px wide (840px on 2x screens). */
export const MAX_SIDE = 1200;
/** Colour distance from the key: at or below INNER the pixel is background, at or above OUTER it is cake. */
const INNER = 50;
const OUTER = 100;
/** Every corner pixel must be this close to the measured key, or the background is not flat. */
const FLAT_TOL = 40;
/** Opaque pixels this close (in px) to the background get their key-colour spill removed. */
const EDGE_BAND = 2;
const SOLID = 224; // alpha at or above → 255
const HAZE = 24; // alpha below → 0

export interface Cutout {
  webp: Buffer;
  /** True when the background was keyed out; false when the PNG already had transparency. */
  keyed: boolean;
  /** The key colour measured from the corners, when keyed. */
  key?: RGB;
  size: number;
}

export async function makeCutout(input: Buffer): Promise<Cutout> {
  const { data, info } = await sharp(input).rotate().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const px = new Uint8ClampedArray(data.buffer, data.byteOffset, data.length);

  const keyed = !hasRealTransparency(px);
  let key: RGB | undefined;
  if (keyed) {
    key = measureKey(px, w, h);
    keyOut(px, key);
    removeSpill(px, w, h, key);
  }
  for (let i = 3; i < px.length; i += 4) {
    if (px[i] >= SOLID) px[i] = 255;
    else if (px[i] < HAZE) px[i] = 0;
  }
  keepLargestShape(px, w, h);
  const { canvas, side } = centreOnSquare(px, w, h);

  let img = sharp(Buffer.from(canvas.buffer), { raw: { width: side, height: side, channels: 4 } });
  if (side > MAX_SIDE) img = img.resize(MAX_SIDE, MAX_SIDE);
  const webp = await img.webp({ quality: 90, alphaQuality: 100, effort: 6 }).toBuffer();
  return { webp, keyed, key, size: Math.min(side, MAX_SIDE) };
}

/** A PNG with at least 1% see-through pixels already has its background removed. */
function hasRealTransparency(px: Uint8ClampedArray): boolean {
  let clear = 0;
  for (let i = 3; i < px.length; i += 4) if (px[i] < 255) clear++;
  return clear >= px.length / 4 / 100;
}

/** Mean colour of the four corner patches. Throws when the corners are not one flat colour. */
function measureKey(px: Uint8ClampedArray, w: number, h: number): RGB {
  const p = Math.max(2, Math.round(Math.min(w, h) * 0.02));
  const starts = [[0, 0], [w - p, 0], [0, h - p], [w - p, h - p]];
  const idx: number[] = [];
  for (const [sx, sy] of starts) for (let y = sy; y < sy + p; y++) for (let x = sx; x < sx + p; x++) idx.push((y * w + x) * 4);

  const sum = [0, 0, 0];
  for (const i of idx) for (let c = 0; c < 3; c++) sum[c] += px[i + c];
  const key = sum.map((s) => Math.round(s / idx.length)) as RGB;

  const worst = Math.max(...idx.map((i) => dist(px, i, key)));
  if (worst > FLAT_TOL) {
    throw new Error(
      `Corners are not one flat colour (measured ${hex(key)}, a corner pixel is ${Math.round(worst)} away). ` +
        'Ask Gemini again for a completely flat #00FF00 or #FF00FF background (docs/PHOTOS.md).',
    );
  }
  return key;
}

/** Alpha from the colour distance to the key, so cake colours far from the key (green icing on magenta,
 *  or darker greens on green) stay opaque. */
function keyOut(px: Uint8ClampedArray, key: RGB) {
  for (let i = 0; i < px.length; i += 4) {
    const d = dist(px, i, key);
    px[i + 3] = d <= INNER ? 0 : d >= OUTER ? 255 : Math.round(((d - INNER) / (OUTER - INNER)) * 255);
  }
}

/** On the soft edge only (pixels within EDGE_BAND px of the background), pull the key's strong channels
 *  down to the level of its weak ones. Green parts inside the cake are left alone. */
function removeSpill(px: Uint8ClampedArray, w: number, h: number, key: RGB) {
  const high = [0, 1, 2].filter((c) => key[c] >= 128);
  const low = [0, 1, 2].filter((c) => key[c] < 128);
  if (high.length === 0 || low.length === 0) return;

  let near = new Uint8Array(w * h);
  for (let j = 0; j < w * h; j++) near[j] = px[j * 4 + 3] < HAZE ? 1 : 0;
  for (let step = 0; step < EDGE_BAND; step++) near = dilate(near, w, h);

  for (let j = 0; j < w * h; j++) {
    const i = j * 4;
    if (!near[j] || px[i + 3] < HAZE) continue;
    const spill = Math.min(...high.map((c) => px[i + c])) - Math.max(...low.map((c) => px[i + c]));
    if (spill > 0) for (const c of high) px[i + c] -= spill;
  }
}

function dilate(mask: Uint8Array<ArrayBuffer>, w: number, h: number): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(mask);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (!mask[y * w + x]) continue;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < w && ny < h) out[ny * w + nx] = 1;
        }
    }
  return out;
}

/** Keeps only the largest connected shape (8-connected). This drops a tool watermark or stray specks. */
function keepLargestShape(px: Uint8ClampedArray, w: number, h: number) {
  const label = new Int32Array(w * h);
  const stack = new Int32Array(w * h);
  let best = 0, bestSize = 0, next = 0;
  for (let start = 0; start < w * h; start++) {
    if (label[start] || px[start * 4 + 3] === 0) continue;
    next++;
    let top = 0, size = 0;
    stack[top++] = start;
    label[start] = next;
    while (top) {
      const j = stack[--top];
      size++;
      const x = j % w, y = (j - x) / w;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const n = ny * w + nx;
          if (!label[n] && px[n * 4 + 3] !== 0) {
            label[n] = next;
            stack[top++] = n;
          }
        }
    }
    if (size > bestSize) [best, bestSize] = [next, size];
  }
  if (!best) throw new Error('No cake found: the whole image keyed out as background.');
  for (let j = 0; j < w * h; j++) if (label[j] !== best) px[j * 4 + 3] = 0;
}

/** Trims to the cake and centres it on a square with MARGIN on the longer side. */
function centreOnSquare(px: Uint8ClampedArray, w: number, h: number) {
  let minX = w, minY = h, maxX = -1, maxY = -1;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (px[(y * w + x) * 4 + 3]) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
  const cw = maxX - minX + 1, ch = maxY - minY + 1;
  const side = Math.round(Math.max(cw, ch) / (1 - 2 * MARGIN));
  const ox = Math.floor((side - cw) / 2), oy = Math.floor((side - ch) / 2);
  const canvas = new Uint8ClampedArray(side * side * 4);
  for (let y = 0; y < ch; y++) {
    const from = ((minY + y) * w + minX) * 4;
    canvas.set(px.subarray(from, from + cw * 4), ((oy + y) * side + ox) * 4);
  }
  for (let i = 3; i < canvas.length; i += 4) if (canvas[i] === 0) canvas[i - 3] = canvas[i - 2] = canvas[i - 1] = 0;
  return { canvas, side };
}

function dist(px: Uint8ClampedArray, i: number, c: RGB): number {
  return Math.hypot(px[i] - c[0], px[i + 1] - c[1], px[i + 2] - c[2]);
}

function hex(c: RGB): string {
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}

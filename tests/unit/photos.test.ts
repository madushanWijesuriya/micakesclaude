import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { MARGIN, makeCutout } from '../../scripts/photos/cutout';

type RGB = [number, number, number];
const GREEN: RGB = [0, 255, 0];
const MAGENTA: RGB = [255, 0, 255];
const PINK: RGB = [230, 150, 180];
const LEAF: RGB = [40, 150, 60]; // green icing on the cake: must stay green

/** A small "Gemini edit": flat key colour with JPEG-like noise, a cake rectangle with a green leaf,
 *  a soft 50/50 edge column, and a white watermark speck in the bottom-right. */
function keyedFixture(key: RGB, size = 100, cake = { x: 30, y: 20, w: 40, h: 50 }) {
  const raw = Buffer.alloc(size * size * 3);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = ((x * 7 + y * 13) % 7) - 3; // deterministic noise ±3
      let c: RGB = [key[0] + n, key[1] - Math.abs(n), key[2] + n].map((v) => Math.max(0, Math.min(255, v))) as RGB;
      const inCake = x >= cake.x && x < cake.x + cake.w && y >= cake.y && y < cake.y + cake.h;
      if (inCake) c = x >= cake.x + 10 && x < cake.x + 16 && y >= cake.y + 10 && y < cake.y + 16 ? LEAF : PINK;
      if (x === cake.x + cake.w && y >= cake.y && y < cake.y + cake.h) {
        c = PINK.map((v, i) => Math.round((v + key[i]) / 2)) as RGB; // soft edge: half cake, half key
      }
      if (x >= size - 12 && x < size - 9 && y >= size - 12 && y < size - 9) c = [255, 255, 255]; // watermark
      raw.set(c, (y * size + x) * 3);
    }
  }
  return sharp(raw, { raw: { width: size, height: size, channels: 3 } }).png().toBuffer();
}

async function decode(webp: Buffer) {
  const { data, info } = await sharp(webp).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const at = (x: number, y: number) => [...data.subarray((y * info.width + x) * 4, (y * info.width + x) * 4 + 4)];
  let minX = info.width, minY = info.height, maxX = -1, maxY = -1;
  for (let y = 0; y < info.height; y++)
    for (let x = 0; x < info.width; x++)
      if (data[(y * info.width + x) * 4 + 3] > 0) {
        minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
      }
  return { info, at, box: { minX, minY, maxX, maxY } };
}

describe.each([
  ['green', GREEN],
  ['magenta', MAGENTA],
])('makeCutout on a %s key', (_name, key) => {
  it('keys out the background and writes a square WebP with alpha', async () => {
    const out = await makeCutout(await keyedFixture(key));
    expect(out.keyed).toBe(true);
    const meta = await sharp(out.webp).metadata();
    expect(meta.format).toBe('webp');
    expect(meta.hasAlpha).toBe(true);
    expect(meta.width).toBe(meta.height);
    const { at, info } = await decode(out.webp);
    expect(at(0, 0)[3]).toBe(0);
    expect(at(info.width - 1, info.height - 1)[3]).toBe(0);
  });

  it('measures the key colour from the corners', async () => {
    const out = await makeCutout(await keyedFixture(key));
    out.key!.forEach((v, i) => expect(Math.abs(v - key[i])).toBeLessThan(8));
  });

  it('keeps the cake fully opaque and its green parts green', async () => {
    const { at, box } = await decode((await makeCutout(await keyedFixture(key))).webp);
    const pink = at(box.minX + 25, box.minY + 30);
    expect(pink[3]).toBe(255);
    expect(Math.abs(pink[0] - PINK[0])).toBeLessThan(12);
    const leaf = at(box.minX + 12, box.minY + 12);
    expect(leaf[3]).toBe(255);
    expect(leaf[1]).toBeGreaterThan(leaf[0] + 60);
  });

  it('drops the watermark speck and trims to the cake with the same margin on a square', async () => {
    const { info, box } = await decode((await makeCutout(await keyedFixture(key))).webp);
    const cakeW = box.maxX - box.minX + 1;
    const cakeH = box.maxY - box.minY + 1;
    expect(cakeH).toBe(50);
    expect(cakeW).toBeGreaterThanOrEqual(40);
    expect(cakeW).toBeLessThanOrEqual(41);
    const top = box.minY;
    const bottom = info.height - 1 - box.maxY;
    expect(Math.abs(top - bottom)).toBeLessThanOrEqual(1);
    expect(Math.abs(top - Math.round(info.height * MARGIN))).toBeLessThanOrEqual(1);
  });

  it('removes key-colour spill from the soft edge only', async () => {
    const { at, box } = await decode((await makeCutout(await keyedFixture(key))).webp);
    const edge = at(box.maxX, box.minY + 30);
    expect(edge[3]).toBeGreaterThan(0); // the half-key column stays, as a soft edge
    const half = PINK.map((v, i) => (v + key[i]) / 2);
    const keyChannel = key[1] === 255 ? 1 : 2; // green: G; magenta: B
    expect(edge[keyChannel]).toBeLessThan(half[keyChannel] - 30);
    const inner = at(box.minX + 25, box.minY + 30); // inside the cake: no despill
    expect(Math.abs(inner[keyChannel] - PINK[keyChannel])).toBeLessThan(12);
  });
});

describe('makeCutout on a PNG that already has transparency', () => {
  async function alphaFixture() {
    const size = 60;
    const raw = Buffer.alloc(size * size * 4); // fully transparent
    for (let y = 10; y < 50; y++)
      for (let x = 15; x < 45; x++) raw.set([...GREEN, x === 15 ? 230 : 255], (y * size + x) * 4); // pure green cake
    raw.set([200, 200, 200, 10], (2 * size + 2) * 4); // faint haze
    return sharp(raw, { raw: { width: size, height: size, channels: 4 } }).png().toBuffer();
  }

  it('skips the keying, makes the cake fully opaque and clears haze', async () => {
    const out = await makeCutout(await alphaFixture());
    expect(out.keyed).toBe(false);
    const { at, box } = await decode(out.webp);
    expect(box.maxX - box.minX + 1).toBe(30);
    expect(box.maxY - box.minY + 1).toBe(40);
    const centre = at(box.minX + 15, box.minY + 20);
    expect(centre[3]).toBe(255);
    expect(centre[1]).toBeGreaterThan(240); // pure green stays: no keying happened
    expect(at(box.minX, box.minY + 20)[3]).toBe(255); // alpha 230 → 255
  });
});

describe('makeCutout failure', () => {
  it('fails loudly when the corners are not one flat colour', async () => {
    const size = 40;
    const raw = Buffer.alloc(size * size * 3);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) raw.set(x < size / 2 ? GREEN : [120, 80, 40], (y * size + x) * 3);
    const png = await sharp(raw, { raw: { width: size, height: size, channels: 3 } }).png().toBuffer();
    await expect(makeCutout(png)).rejects.toThrow(/corners/i);
  });
});

// `npm run photos [-- <cake-name> ...]`: turns the edited photos in assets/raw/cutouts/ into cake cutouts
// in src/assets/cutouts/<same-name>.webp (docs/PHOTOS.md). With names, only those cakes are processed.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { extname, basename, join } from 'node:path';
import { makeCutout } from './photos/cutout.ts';

const RAW_DIR = 'assets/raw/cutouts';
const OUT_DIR = 'src/assets/cutouts';
const INPUT = /\.(jpe?g|png)$/i;

const wanted = process.argv.slice(2);
const files = (await readdir(RAW_DIR)).filter((f) => INPUT.test(f));
const picked = wanted.length ? files.filter((f) => wanted.includes(basename(f, extname(f)))) : files;

const failures: string[] = [];
for (const name of wanted) {
  if (!picked.some((f) => basename(f, extname(f)) === name)) failures.push(`${name}: no JPG/PNG in ${RAW_DIR}`);
}
const byName = new Map<string, string[]>();
for (const f of picked) byName.set(basename(f, extname(f)), [...(byName.get(basename(f, extname(f))) ?? []), f]);
for (const [name, list] of byName) {
  if (list.length > 1) failures.push(`${name}: ${list.join(' and ')} would both write ${name}.webp; keep one`);
}
const clashes = new Set([...byName].filter(([, list]) => list.length > 1).map(([name]) => name));
picked.splice(0, picked.length, ...picked.filter((f) => !clashes.has(basename(f, extname(f)))));

for (const file of picked) {
  const name = basename(file, extname(file));
  try {
    const out = await makeCutout(await readFile(join(RAW_DIR, file)));
    const target = join(OUT_DIR, `${name}.webp`);
    await writeFile(target, out.webp);
    const how = out.keyed ? `keyed ${out.key!.map((v) => v.toString(16).padStart(2, '0')).join('')}` : 'already transparent';
    console.log(`ok  ${name}: ${how}, ${out.size}×${out.size}, ${Math.round(out.webp.length / 1024)} KB → ${target}`);
  } catch (err) {
    failures.push(`${name}: ${(err as Error).message}`);
  }
}

if (failures.length) {
  console.error(`\nFAILED ${failures.length}:\n` + failures.map((f) => `  ${f}`).join('\n'));
  process.exit(1);
}

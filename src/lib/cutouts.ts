import type { ImageMetadata } from 'astro';

// Edited cake cutouts with a transparent background (DESIGN.md "Images"), written as WebP by
// `npm run photos` (scripts/photos.ts) from assets/raw/cutouts/. A cake names its own in `cake.cutout`.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/cutouts/*.webp', { eager: true });

export function cutoutImage(name: string): ImageMetadata {
  const mod = files[`../assets/cutouts/${name}.webp`];
  if (!mod) throw new Error(`Missing cutout src/assets/cutouts/${name}.webp`);
  return mod.default;
}

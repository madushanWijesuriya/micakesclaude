import type { ImageMetadata } from 'astro';
import type { Cake } from '../data/cakes';

// One resolver for every page, so all cake photos go through Astro <Image> the same way (SEO #11).
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/cakes/*.jpeg', { eager: true });

/** The cake's real photo. Only plain cakes can be without one; callers check `cake.photo` first. */
export function cakeImage(cake: Cake): ImageMetadata {
  const mod = cake.photo ? files[`../assets/cakes/${cake.photo}`] : undefined;
  if (!mod) throw new Error(`Missing photo for ${cake.slug}: src/assets/cakes/${cake.photo ?? '(none yet)'}`);
  return mod.default;
}

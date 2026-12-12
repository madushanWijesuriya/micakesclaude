/** T06: gallery page, checked on the built site. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';
import { describe, expect, it } from 'vitest';
import { cakes as allCakes } from '../../src/data/cakes';
import { CTA_LABEL, cakeMessage } from '../../src/lib/whatsapp';

/** Real order photos only: plain cakes still waiting for a photo are left out. */
const cakes = allCakes.filter((c) => c.photo);
const root = parse(readFileSync(join(process.cwd(), 'dist/gallery/index.html'), 'utf8'));
const ld = root
  .querySelectorAll('script[type="application/ld+json"]')
  .map((s) => JSON.parse(s.textContent) as { '@type': string; image?: { contentUrl: string }[]; itemListElement?: { name: string }[] });

describe('/gallery/', () => {
  it('uses the PRD keyword "homemade cake" in title and h1', () => {
    expect(root.querySelector('title')?.textContent.toLowerCase()).toContain('homemade cake');
    expect(root.querySelector('h1')?.textContent.toLowerCase()).toContain('homemade cake');
  });

  it('shows every cake photo with its alt text', () => {
    const alts = root.querySelectorAll('[data-gallery] img').map((i) => i.getAttribute('alt'));
    expect(alts).toEqual(cakes.map((c) => c.alt));
  });

  it('gives every photo a WhatsApp CTA naming the cake', () => {
    const items = root.querySelectorAll('[data-gallery] [data-cake]');
    expect(items).toHaveLength(cakes.length);
    items.forEach((item, i) => {
      const a = item.querySelector('a[href^="https://wa.me/"]')!;
      expect(a.textContent.trim()).toBe(CTA_LABEL);
      expect(new URL(a.getAttribute('href')!).searchParams.get('text')).toBe(cakeMessage(cakes[i].name));
    });
  });

  it('has ImageGallery JSON-LD listing every photo', () => {
    const gallery = ld.find((d) => d['@type'] === 'ImageGallery');
    expect(gallery?.image).toHaveLength(cakes.length);
    for (const img of gallery!.image!) expect(img.contentUrl).toMatch(/^https:\/\//);
  });

  it('has a Home > Gallery breadcrumb (SEO #5)', () => {
    const crumbs = ld.find((d) => d['@type'] === 'BreadcrumbList');
    expect(crumbs?.itemListElement?.map((i) => i.name)).toEqual(['Home', 'Gallery']);
  });

  it('is in the header nav', () => {
    expect(root.querySelector('header nav a[href="/gallery/"]')?.textContent.trim()).toBe('Gallery');
  });
});

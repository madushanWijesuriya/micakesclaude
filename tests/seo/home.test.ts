/** T04 + T11: home page, checked on the built site. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';
import { describe, expect, it } from 'vitest';
import { SHOWN_CATEGORIES } from '../../src/data/cakes';
import { heroSlides } from '../../src/data/home';
import { CTA_LABEL, generalMessage } from '../../src/lib/whatsapp';

const root = parse(readFileSync(join(process.cwd(), 'dist/index.html'), 'utf8'));
const main = root.querySelector('main')!;

describe('home', () => {
  // Agreed loose match (as on T03 pages): the h1 reads naturally; the exact "cake nugegoda" is in the title.
  it('h1 names cakes and Nugegoda (SEO #2)', () => {
    const h1 = root.querySelector('h1')!.textContent.toLowerCase();
    expect(h1).toContain('cake');
    expect(h1).toContain('nugegoda');
  });

  describe('hero slideshow (DESIGN.md Hero)', () => {
    const show = main.querySelector('[data-hero-slideshow]')!;
    const imgs = show.querySelectorAll('img');

    it('has one cutout per hero slide, with the cake alt text', () => {
      expect(imgs.map((i) => i.getAttribute('alt'))).toEqual(heroSlides.map((c) => c.alt));
    });

    it('loads only the first image eagerly, with high priority', () => {
      const [first, ...rest] = imgs;
      expect(first.getAttribute('loading')).toBe('eager');
      expect(first.getAttribute('fetchpriority')).toBe('high');
      expect(first.getAttribute('src')).toMatch(/\.webp$/);
      expect(first.hasAttribute('aria-hidden')).toBe(false);
      for (const img of rest) {
        // The real file waits in data-src until the page has loaded.
        expect(img.getAttribute('data-src')).toMatch(/\.webp$/);
        expect(img.getAttribute('src') ?? '').not.toMatch(/\.webp$/);
        expect(img.getAttribute('fetchpriority') ?? null).toBeNull();
        expect(img.getAttribute('aria-hidden')).toBe('true');
      }
    });

    it.skipIf(heroSlides.length < 2)('has a dot per slide and a pause button', () => {
      const dots = show.querySelectorAll('[data-slide-dot]');
      expect(dots).toHaveLength(heroSlides.length);
      expect(dots[0].getAttribute('aria-current')).toBe('true');
      for (const d of dots) expect(d.tagName).toBe('BUTTON');
      const toggle = show.querySelector('button[data-slideshow-toggle]');
      expect(toggle?.getAttribute('aria-label')).toBe('Pause cake slideshow');
    });
  });

  it('hero is a plum panel with the general WhatsApp CTA', () => {
    const hero = main.querySelector('[data-hero]')!;
    expect(hero.classList.contains('bg-plum')).toBe(true);
    const a = hero.querySelector('a[href^="https://wa.me/"]')!;
    expect(a.textContent.trim()).toBe(CTA_LABEL);
    expect(decodeURIComponent(new URL(a.getAttribute('href')!).searchParams.get('text')!)).toBe(generalMessage());
  });

  it('explains ordering in 3 fixed step cards', () => {
    const steps = main.querySelectorAll('[data-steps] > li h3').map((h) => h.textContent.trim());
    expect(steps).toEqual(['Pick a cake', 'Message us on WhatsApp', 'Get your price']);
  });

  it('links a chip to every category and shows recently made cakes', () => {
    const hrefs = main.querySelectorAll('a').map((a) => a.getAttribute('href'));
    for (const c of SHOWN_CATEGORIES) expect(hrefs).toContain(`/cakes/${c.slug}/`);
    expect(main.querySelectorAll('[data-cake]')).toHaveLength(8);
  });

  it('shows no reviews section until real reviews exist', () => {
    expect(main.querySelector('[data-reviews]')).toBeNull();
  });
});

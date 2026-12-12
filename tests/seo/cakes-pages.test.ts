/** T03: /cakes/ index and category pages, checked on the built site. */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';
import { describe, expect, it } from 'vitest';
import { CATEGORIES, SHOWN_CATEGORIES, cakes, cakesIn, sizesOf } from '../../src/data/cakes';
import { FLAVOURS, ICINGS } from '../../src/data/menu';
import { infoLine } from '../../src/lib/cake-filter';
import { CTA_LABEL, cakeMessage, categoryMessage, generalMessage, plainCakeMessage } from '../../src/lib/whatsapp';

const DIST = join(process.cwd(), 'dist');
const load = (path: string) => {
  const file = join(DIST, path, 'index.html');
  expect(existsSync(file), path).toBe(true);
  return parse(readFileSync(file, 'utf8'));
};
const waText = (href: string) => decodeURIComponent(new URL(href).searchParams.get('text') ?? '');

describe('/cakes/', () => {
  const root = load('/cakes/');

  it('has the PRD keyword in title and h1', () => {
    expect(root.querySelector('h1')?.textContent.toLowerCase()).toContain('cakes in sri lanka');
    expect(root.querySelector('title')?.textContent.toLowerCase()).toContain('cakes in sri lanka');
  });

  it('links a tile to every category', () => {
    const hrefs = root.querySelectorAll('main a').map((a) => a.getAttribute('href'));
    for (const c of SHOWN_CATEGORIES) expect(hrefs).toContain(`/cakes/${c.slug}/`);
  });

  it('has no page or link for a category without cakes yet', () => {
    const hrefs = root.querySelectorAll('a').map((a) => a.getAttribute('href'));
    for (const c of CATEGORIES.filter((k) => !SHOWN_CATEGORIES.includes(k))) {
      expect(existsSync(join(DIST, 'cakes', c.slug)), c.slug).toBe(false);
      expect(hrefs, c.slug).not.toContain(`/cakes/${c.slug}/`);
    }
  });

  it('shows every cake as a card with its info line and a named WhatsApp CTA (T14)', () => {
    const cards = root.querySelectorAll('[data-cake]');
    expect(cards.map((c) => c.getAttribute('data-cake'))).toEqual(cakes.map((c) => c.slug));
    for (const [i, card] of cards.entries()) {
      expect(card.querySelector('[data-info]')?.textContent).toBe(infoLine(cakes[i]));
      const a = card.querySelector('a[href^="https://wa.me/"]');
      // The card's own sizes reach the filter script and the order sheet.
      expect(card.getAttribute('data-sizes'), cakes[i].slug).toBe(sizesOf(cakes[i]).join('|'));
      expect(a?.getAttribute('data-order-sizes-allowed'), cakes[i].slug).toBe(sizesOf(cakes[i]).join('|'));
      expect(a?.textContent.trim()).toBe(CTA_LABEL);
      expect(waText(a!.getAttribute('href')!)).toBe(cakes[i].flavour ? plainCakeMessage(cakes[i].flavour!) : cakeMessage(cakes[i].name));
    }
  });

  it('has the filter panel: Cakes, Flavour and Icing chips with aria-pressed, and a live result line', () => {
    const panel = root.querySelector('[data-cake-filters]')!;
    const chips = (key: string) => panel.querySelectorAll(`button[data-filter="${key}"]`);
    expect(chips('cat').map((b) => b.getAttribute('data-value'))).toEqual(SHOWN_CATEGORIES.map((c) => c.slug));
    expect(chips('flavour').map((b) => b.textContent.trim())).toEqual([...FLAVOURS]);
    expect(chips('icing').map((b) => b.textContent.trim())).toEqual([...ICINGS]);
    for (const b of panel.querySelectorAll('button[data-filter]')) expect(b.getAttribute('aria-pressed')).toBe('false');
    expect(panel.querySelector('[data-filter-result]')?.getAttribute('aria-live')).toBe('polite');
    expect(panel.querySelector('[data-filter-result]')?.textContent).toBe(`Showing ${cakes.length} cakes.`);
  });

  it('keeps plain links to the category pages for visitors without JavaScript', () => {
    const links = root.querySelectorAll('[data-filters-nojs] a').map((a) => a.getAttribute('href'));
    expect(links).toEqual(SHOWN_CATEGORIES.map((c) => `/cakes/${c.slug}/`));
  });

  it('has an empty state that points to WhatsApp', () => {
    const empty = root.querySelector('[data-filter-empty]');
    expect(empty?.hasAttribute('hidden')).toBe(true);
    expect(waText(empty!.querySelector('a[href^="https://wa.me/"]')!.getAttribute('href')!)).toBe(generalMessage());
  });

  it('is in the header nav as Cakes', () => {
    const nav = root.querySelector('header nav');
    expect(nav?.querySelector('a[href="/cakes/"]')?.textContent.trim()).toBe('Cakes');
  });
});

describe.each(SHOWN_CATEGORIES)('/cakes/$slug/', (category) => {
  const root = load(`/cakes/${category.slug}/`);
  const cards = root.querySelectorAll('[data-cake]');

  it('uses its keyword in title and h1 (SEO #1, #2)', () => {
    expect(root.querySelector('h1')?.textContent.toLowerCase()).toContain(category.keyword);
    // Title takes the keyword stem ("near me" reads badly in a title; it stays in h1 and description).
    const stem = category.keyword.replace(/ near me$/, '');
    expect(root.querySelector('title')?.textContent.toLowerCase()).toContain(stem);
    expect(root.querySelector('meta[name="description"]')?.getAttribute('content')?.toLowerCase()).toContain(category.keyword);
  });

  it('shows every cake in the category with a named WhatsApp CTA', () => {
    const cakes = cakesIn(category.slug);
    expect(cards.map((c) => c.getAttribute('data-cake'))).toEqual(cakes.map((c) => c.slug));
    for (const [i, card] of cards.entries()) {
      const a = card.querySelector('a[href^="https://wa.me/"]');
      expect(a?.textContent.trim()).toBe(CTA_LABEL);
      const flavour = cakes[i].flavour;
      expect(waText(a!.getAttribute('href')!)).toBe(flavour ? plainCakeMessage(flavour) : cakeMessage(cakes[i].name));
      if (cakes[i].photo) expect(card.querySelector('img')?.getAttribute('alt')).toBe(cakes[i].alt);
      else expect(card.querySelector('[data-tile="coming"]')?.textContent.trim()).toBe('Slice photo coming');
    }
  });

  it('has a category CTA with the singular label', () => {
    const texts = root.querySelectorAll('main a[href^="https://wa.me/"]').map((a) => waText(a.getAttribute('href')!));
    expect(texts).toContain(categoryMessage(category.label));
  });

  it('marks its own chip as current', () => {
    const current = root.querySelector('main a[aria-current="page"]');
    expect(current?.getAttribute('href')).toBe(`/cakes/${category.slug}/`);
  });

  it('has a Home > Cakes > category breadcrumb (SEO #5)', () => {
    const crumbs = root
      .querySelectorAll('script[type="application/ld+json"]')
      .map((s) => JSON.parse(s.textContent) as { '@type': string; itemListElement?: { name: string }[] })
      .find((d) => d['@type'] === 'BreadcrumbList');
    expect(crumbs?.itemListElement?.map((i) => i.name)).toEqual(['Home', 'Cakes', category.name]);
  });
});

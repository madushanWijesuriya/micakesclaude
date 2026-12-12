/** T15: flavours page, checked on the built site. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';
import { describe, expect, it } from 'vitest';
import { FLAVOURS, ICINGS } from '../../src/data/menu';
import { FLAVOUR_CARDS } from '../../src/data/flavours';
import { CTA_LABEL, flavourCardMessage } from '../../src/lib/whatsapp';

const root = parse(readFileSync(join(process.cwd(), 'dist/flavours/index.html'), 'utf8'));
const ld = root
  .querySelectorAll('script[type="application/ld+json"]')
  .map((s) => JSON.parse(s.textContent) as { '@type': string; itemListElement?: { name: string }[] });

describe('/flavours/', () => {
  it('uses the PRD keywords in title, h1 and description (SEO #1, #2)', () => {
    const title = root.querySelector('title')!.textContent;
    expect(title.toLowerCase()).toContain('chocolate cake');
    expect(title).toContain('Nugegoda');
    expect(title.length).toBeLessThanOrEqual(60);
    expect(root.querySelectorAll('h1')).toHaveLength(1);
    expect(root.querySelector('h1')!.textContent.toLowerCase()).toContain('chocolate cake');
    const desc = root.querySelector('meta[name="description"]')!.getAttribute('content')!;
    expect(desc.length).toBeLessThanOrEqual(155);
    for (const k of ['butter cake', 'ribbon cake']) expect(desc.toLowerCase()).toContain(k);
  });

  it('has one flavour card per flavour with its WhatsApp message', () => {
    const cards = root.querySelectorAll('[data-flavour-card]');
    expect(cards.map((c) => c.querySelector('h3')!.textContent.trim())).toEqual([...FLAVOURS]);
    cards.forEach((card, i) => {
      const a = card.querySelector('a[href^="https://wa.me/"]')!;
      expect(a.textContent.trim()).toBe(CTA_LABEL);
      expect(new URL(a.getAttribute('href')!).searchParams.get('text')).toBe(flavourCardMessage(FLAVOURS[i]));
      expect(a.getAttribute('data-order-flavour')).toBe(FLAVOURS[i]);
      expect(card.textContent).toContain('Also sold as a normal cake');
    });
  });

  it('shows the slice photo through <Image>, or the "Slice photo coming" tile (SEO #3, #11)', () => {
    root.querySelectorAll('[data-flavour-card]').forEach((card, i) => {
      const img = card.querySelector('img');
      if (FLAVOUR_CARDS[i].photo) {
        expect(img?.getAttribute('src')).toMatch(/\.webp$/);
        expect(img?.getAttribute('alt')).toBeTruthy();
        expect(img?.getAttribute('width')).toBeTruthy();
      } else {
        expect(img).toBeNull();
        expect(card.textContent).toContain('Slice photo coming');
      }
    });
  });

  it('shows the owner text unchanged, or "Description coming"', () => {
    root.querySelectorAll('[data-flavour-card]').forEach((card, i) => {
      expect(card.querySelector('[data-description]')!.textContent.trim()).toBe(FLAVOUR_CARDS[i].description ?? 'Description coming');
    });
  });

  it('has icing cards and size pills', () => {
    expect(root.querySelectorAll('[data-icing-card] h3').map((h) => h.textContent.trim())).toEqual([...ICINGS]);
    expect(root.querySelectorAll('[data-size-pill]').map((p) => p.textContent.trim())).toContain('1kg');
  });

  it('has a Home > Flavours breadcrumb (SEO #5)', () => {
    const crumbs = ld.find((d) => d['@type'] === 'BreadcrumbList');
    expect(crumbs?.itemListElement?.map((i) => i.name)).toEqual(['Home', 'Flavours']);
  });

  it('is in the header nav as the current page', () => {
    const a = root.querySelector('header nav a[href="/flavours/"]');
    expect(a?.textContent.trim()).toBe('Flavours');
    expect(a?.getAttribute('aria-current')).toBe('page');
  });
});

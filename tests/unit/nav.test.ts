import { describe, expect, it } from 'vitest';
import { NAV_ITEMS, isCurrent, pagePathFromFile, visibleNav } from '../../src/lib/nav';

describe('pagePathFromFile', () => {
  it('maps page files to URL paths', () => {
    expect(pagePathFromFile('../pages/index.astro')).toBe('/');
    expect(pagePathFromFile('../pages/gallery.astro')).toBe('/gallery/');
    expect(pagePathFromFile('../pages/cakes/index.astro')).toBe('/cakes/');
    expect(pagePathFromFile('../pages/about/index.astro')).toBe('/about/');
  });
});

describe('visibleNav', () => {
  it('lists the DESIGN.md nav in order', () => {
    expect(NAV_ITEMS.map((i) => i.label)).toEqual(['Home', 'Cakes', 'Flavours', 'Gallery', 'Contact']);
  });

  it('shows only links to pages that exist', () => {
    const files = ['../pages/index.astro', '../pages/gallery.astro', '../pages/contact/index.astro'];
    expect(visibleNav(NAV_ITEMS, files).map((i) => i.href)).toEqual(['/', '/gallery/', '/contact/']);
  });

  it('is empty when no nav page exists yet', () => {
    expect(visibleNav(NAV_ITEMS, [])).toEqual([]);
  });
});

describe('isCurrent', () => {
  it('matches Home only on Home, other sections by prefix', () => {
    expect(isCurrent('/', '/')).toBe(true);
    expect(isCurrent('/', '/cakes/')).toBe(false);
    expect(isCurrent('/cakes/', '/cakes/')).toBe(true);
    expect(isCurrent('/cakes/', '/cakes/birthday-cakes/')).toBe(true);
    expect(isCurrent('/gallery/', '/cakes/')).toBe(false);
  });
});

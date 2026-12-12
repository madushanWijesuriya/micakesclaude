import { describe, expect, it } from 'vitest';
import { cakes } from '../../src/data/cakes';
import { HERO_SLIDE_SLUGS, HOME, heroSlides, recentCakes } from '../../src/data/home';
import { reviews } from '../../src/data/reviews';
import { findPriceText } from '../../src/lib/price-guard';

describe('home data', () => {
  it('has 8 recent cakes, all real cakes', () => {
    expect(recentCakes).toHaveLength(8);
    for (const c of recentCakes) expect(cakes).toContain(c);
  });

  it('shows only cakes with an edited cutout in "Recently made" (DESIGN.md Cake card, 2026-12-12)', () => {
    for (const c of recentCakes) expect(c.cutout, c.slug).toBeTruthy();
  });

  it('lists the 5 owner-picked hero slides in order (DESIGN.md, 2026-12-12)', () => {
    expect(HERO_SLIDE_SLUGS).toEqual([
      'pink-butterfly-birthday-cake',
      'unicorn-custom-cake',
      'red-rose-my-love-birthday-cake',
      'black-gold-butterfly-birthday-cake',
      'purple-star-birthday-cake',
    ]);
  });

  it('shows only hero slides that have an edited cutout, in the owner order', () => {
    expect(heroSlides.length).toBeGreaterThan(0);
    expect(heroSlides.map((c) => c.slug)).toEqual(HERO_SLIDE_SLUGS.filter((s) => cakes.find((c) => c.slug === s)?.cutout));
    for (const c of heroSlides) expect(cakes).toContain(c);
  });

  it('uses the PRD home keywords', () => {
    expect(HOME.title.toLowerCase()).toContain('cake nugegoda');
    const all = Object.values(HOME).join(' ').toLowerCase();
    // "cake maharagama" is a secondary keyword: natural wording ("delivery to Maharagama") over exact match.
    for (const k of ['cake nugegoda', 'cake near me', 'maharagama', 'cake delivery']) {
      expect(all, k).toContain(k);
    }
  });

  it('has no price text', () => {
    expect(findPriceText(Object.values(HOME).join('\n'))).toBeNull();
  });

  it('has no made-up reviews (owner adds real ones in T09)', () => {
    expect(reviews).toEqual([]);
  });
});

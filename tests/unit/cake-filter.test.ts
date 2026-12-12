import { describe, expect, it } from 'vitest';
import { cakes } from '../../src/data/cakes';
import { cakeMatches, filtersQuery, infoLine, parseFilters, resultLine, sizesText, valueOf, type Filters } from '../../src/lib/cake-filter';
import { cakeFlavourMessage, cakeMessage } from '../../src/lib/whatsapp';

const allowed = {
  cat: ['birthday-cakes', 'normal-cakes'],
  flavour: ['butter', 'chocolate-ganache'],
  icing: ['buttercream', 'no-icing'],
};
const none: Filters = { cat: '', flavour: '', icing: '' };

describe('parseFilters / filtersQuery (state in the URL)', () => {
  it('reads cat, flavour and icing from the query', () => {
    expect(parseFilters('?cat=normal-cakes&flavour=chocolate-ganache&icing=no-icing', allowed)).toEqual({
      cat: 'normal-cakes',
      flavour: 'chocolate-ganache',
      icing: 'no-icing',
    });
  });

  it('ignores unknown values and a missing query', () => {
    expect(parseFilters('', allowed)).toEqual(none);
    expect(parseFilters('?cat=bento&flavour=<script>&icing=', allowed)).toEqual(none);
  });

  it('round-trips, and is empty when nothing is picked', () => {
    const f = { cat: 'birthday-cakes', flavour: 'butter', icing: '' };
    expect(filtersQuery(f)).toBe('?cat=birthday-cakes&flavour=butter');
    expect(parseFilters(filtersQuery(f), allowed)).toEqual(f);
    expect(filtersQuery(none)).toBe('');
  });

  it('makes a URL value from a name', () => {
    expect(valueOf('Chocolate ganache')).toBe('chocolate-ganache');
    expect(valueOf('Fondant topper')).toBe('fondant-topper');
    expect(valueOf('No icing')).toBe('no-icing');
  });
});

describe('cakeMatches', () => {
  const design = { category: 'birthday-cakes', icing: 'Buttercream' };
  const plainButter = { category: 'normal-cakes', icing: 'No icing', flavour: 'Butter' };
  const plainRibbon = { category: 'normal-cakes', icing: 'No icing', flavour: 'Ribbon' };

  it('shows everything with no filter', () => {
    for (const c of [design, plainButter, plainRibbon]) expect(cakeMatches(c, none)).toBe(true);
  });

  it('category and icing filter every cake', () => {
    expect(cakeMatches(design, { ...none, cat: 'normal-cakes' })).toBe(false);
    expect(cakeMatches(plainButter, { ...none, cat: 'normal-cakes' })).toBe(true);
    expect(cakeMatches(design, { ...none, icing: 'no-icing' })).toBe(false);
    expect(cakeMatches(plainButter, { ...none, icing: 'no-icing' })).toBe(true);
  });

  it('flavour filters only plain cakes; a design can be made in any flavour', () => {
    const f = { ...none, flavour: 'butter' };
    expect(cakeMatches(design, f)).toBe(true);
    expect(cakeMatches(plainButter, f)).toBe(true);
    expect(cakeMatches(plainRibbon, f)).toBe(false);
  });
});

describe('infoLine and sizes', () => {
  it('lists sizes the DESIGN.md way', () => {
    expect(sizesText(['500g', '750g', '1kg', '1.5kg', 'Bigger'])).toBe('500g, 750g, 1kg, 1.5kg or bigger');
    expect(sizesText(['Single', 'Box of 12', 'Box of 24'])).toBe('Single, box of 12 or box of 24');
    expect(sizesText(['250g'])).toBe('250g');
  });

  it('says "Any flavour" until a flavour is picked, then names it', () => {
    const design = { category: 'birthday-cakes', icing: 'Buttercream' };
    expect(infoLine(design)).toBe('Buttercream · Any flavour · 500g, 750g, 1kg, 1.5kg or bigger');
    expect(infoLine(design, 'Chocolate')).toBe('Buttercream · Chocolate · 500g, 750g, 1kg, 1.5kg or bigger');
  });

  it('shows only the sizes a design can be made in', () => {
    const tall = { category: 'birthday-cakes', icing: 'Buttercream', sizes: ['1kg', '1.5kg', 'Bigger'] };
    expect(infoLine(tall)).toBe('Buttercream · Any flavour · 1kg, 1.5kg or bigger');
  });

  it('a plain cake keeps its own flavour whatever is picked', () => {
    const plain = { category: 'normal-cakes', icing: 'No icing', flavour: 'Ribbon' };
    expect(infoLine(plain)).toBe('No icing · Ribbon · 500g, 750g, 1kg, 1.5kg or bigger');
    expect(infoLine(plain, 'Butter')).toBe(infoLine(plain));
  });

  it('every real cake has an info line', () => {
    for (const c of cakes) expect(infoLine(c).split(' · ')).toHaveLength(3);
  });
});

describe('resultLine and message', () => {
  it('counts the cakes, with the flavour note when one is picked', () => {
    expect(resultLine(12, '')).toBe('Showing 12 cakes.');
    expect(resultLine(1, '')).toBe('Showing 1 cake.');
    expect(resultLine(12, 'Butter')).toBe('Showing 12 cakes. Every design can be made in butter.');
    expect(resultLine(0, '')).toBe('No cakes match these filters.');
  });

  it('the flavour goes in brackets after the cake name', () => {
    expect(cakeFlavourMessage('Unicorn cake', 'Chocolate ganache')).toBe(`${cakeMessage('Unicorn cake')} (chocolate ganache)`);
  });
});

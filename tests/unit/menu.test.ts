import { describe, expect, it } from 'vitest';
import { FLAVOURS, ICINGS, OCCASIONS, orderKindFor, sizesFor } from '../../src/data/menu';

describe('menu (PRD "Flavours, icing and sizes", DESIGN.md "Order sheet")', () => {
  it('lists the PRD flavours', () => {
    expect(FLAVOURS).toEqual(['Chocolate', 'Butter', 'Chocolate ganache', 'Ribbon', 'Marble']);
  });

  it('lists the PRD icing types', () => {
    expect(ICINGS).toEqual(['Buttercream', 'Fondant topper', 'Ganache', 'No icing']);
  });

  it('gives the sizes per kind of order', () => {
    expect(sizesFor('cake')).toEqual(['500g', '750g', '1kg', '1.5kg', 'Bigger']);
    expect(sizesFor('plain')).toEqual(['500g', '750g', '1kg', '1.5kg', 'Bigger']);
    expect(sizesFor('cupcakes')).toEqual(['Single', 'Box of 12', 'Box of 24']);
    expect(sizesFor('bento')).toEqual(['250g']);
  });

  it('lists the custom cake occasions', () => {
    expect(OCCASIONS).toEqual(['Birthday', 'Kids birthday', 'Wedding or engagement', 'Anniversary', 'Other']);
  });

  it('maps a cake category to its kind of order', () => {
    expect(orderKindFor('cupcakes')).toBe('cupcakes');
    expect(orderKindFor('bento-cakes')).toBe('bento');
    expect(orderKindFor('normal-cakes')).toBe('plain');
    expect(orderKindFor('birthday-cakes')).toBe('cake');
  });
});

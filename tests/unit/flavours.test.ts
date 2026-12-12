import { describe, expect, it } from 'vitest';
import { FLAVOURS, ICINGS } from '../../src/data/menu';
import { FLAVOUR_CARDS, ICING_CARDS, SIZE_PILLS } from '../../src/data/flavours';

describe('flavours page data (T15)', () => {
  it('has one card per PRD flavour, in order', () => {
    expect(FLAVOUR_CARDS.map((f) => f.name)).toEqual([...FLAVOURS]);
  });

  it('has a description that is null ("Description coming") or non-empty', () => {
    for (const f of FLAVOUR_CARDS) expect(f.description === null || f.description.trim().length > 0).toBe(true);
  });

  it('uses the plain cake photo as the slice photo, or null for the "Slice photo coming" tile', () => {
    const ganache = FLAVOUR_CARDS.find((f) => f.name === 'Chocolate ganache')!;
    expect(ganache.photo?.photo).toBe('normal-chocolate-ganache-cake.jpeg');
    expect(FLAVOUR_CARDS.find((f) => f.name === 'Butter')!.photo).toBeNull();
  });

  it('has one card per PRD icing type', () => {
    expect(ICING_CARDS.map((i) => i.name)).toEqual([...ICINGS]);
  });

  it('lists the PRD sizes as text, never a price', () => {
    expect(SIZE_PILLS).toEqual(['500g', '750g', '1kg', '1.5kg', 'Bigger on request', 'Bento 250g', 'Cupcakes, box of 12 or 24']);
  });
});

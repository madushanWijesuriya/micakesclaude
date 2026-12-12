/**
 * /flavours/ (T15, DESIGN.md "Flavour card"). Descriptions are the owner's own words, copied unchanged.
 * `null` means the owner has not sent one yet: the page shows "Description coming" (see docs/OWNER-CHECK.md).
 * Never write a description here on the owner's behalf.
 */
import { plainCakeFor, type Cake } from './cakes';
import { FLAVOURS, ICINGS, sizesFor, type Flavour, type Icing } from './menu';

/** Owner's flavour descriptions (none sent yet). */
const FLAVOUR_TEXT: Record<Flavour, string | null> = {
  Chocolate: null,
  Butter: null,
  'Chocolate ganache': null,
  Ribbon: null,
  Marble: null,
};

/** One line per icing type. Ganache uses the PRD's wording and No icing the owner's (2026-12-12); the rest wait for the owner. */
const ICING_TEXT: Record<Icing, string | null> = {
  Buttercream: null,
  'Fondant topper': null,
  Ganache: 'A glossy chocolate coating.',
  'No icing': 'Just the cake, with no icing on top.',
};

export interface FlavourCard {
  name: Flavour;
  description: string | null;
  /** The flavour's normal cake, when it has a photo; null shows the "Slice photo coming" tile. */
  photo: Cake | null;
}

export const FLAVOUR_CARDS: FlavourCard[] = FLAVOURS.map((name) => {
  const plain = plainCakeFor(name);
  return { name, description: FLAVOUR_TEXT[name], photo: plain?.photo ? plain : null };
});

export const ICING_CARDS = ICINGS.map((name) => ({ name, description: ICING_TEXT[name] }));

/** PRD sizes, as text only (no price, no size filter). */
export const SIZE_PILLS: string[] = [
  ...sizesFor('cake').map((s) => (s === 'Bigger' ? 'Bigger on request' : s)),
  'Bento 250g',
  'Cupcakes, box of 12 or 24',
];

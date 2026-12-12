/**
 * What the order sheet offers. Values come from docs/PRD.md ("Flavours, icing and sizes")
 * and docs/DESIGN.md ("Order sheet", "Custom cake"). Never add an item the owner has not given.
 */

/** PRD flavours (owner, 2026-12-12: Marble added, Sponge and Fresh fruit removed). Every design can be made in any of
 * them, and each is also sold plain. */
export const FLAVOURS = ['Chocolate', 'Butter', 'Chocolate ganache', 'Ribbon', 'Marble'] as const;
export type Flavour = (typeof FLAVOURS)[number];

/** PRD icing types (owner, 2026-12-12: "Fondant topper", and "No icing" for normal cakes). Each cake design is tagged
 * with one (a fondant design differs from a buttercream one). */
export const ICINGS = ['Buttercream', 'Fondant topper', 'Ganache', 'No icing'] as const;
export type Icing = (typeof ICINGS)[number];

/** cake: any design; plain: a normal cake (no decoration) of one flavour; cupcakes and bento have their own sizes.
 * A design that cannot be made in every size lists its own (`Cake.sizes`, see `sizesOf`). */
export type OrderKind = 'cake' | 'plain' | 'cupcakes' | 'bento';

const CAKE_SIZES = ['500g', '750g', '1kg', '1.5kg', 'Bigger'];
const SIZES: Record<OrderKind, readonly string[]> = {
  cake: CAKE_SIZES,
  plain: CAKE_SIZES,
  cupcakes: ['Single', 'Box of 12', 'Box of 24'],
  bento: ['250g'],
};

export function sizesFor(kind: OrderKind): readonly string[] {
  return SIZES[kind];
}

/** Custom cake mode occasions (DESIGN.md "Custom cake"). */
export const OCCASIONS = ['Birthday', 'Kids birthday', 'Wedding or engagement', 'Anniversary', 'Other'] as const;

/** Kind of order for a cake category slug (PRD v2 URLs: `cupcakes`, `bento-cakes`, `normal-cakes`). */
export function orderKindFor(category: string): OrderKind {
  if (category === 'cupcakes') return 'cupcakes';
  if (category === 'bento-cakes') return 'bento';
  if (category === 'normal-cakes') return 'plain';
  return 'cake';
}

/** Lengths from DESIGN.md. */
export const MESSAGE_ON_CAKE_MAX = 40;
export const IDEA_MAX = 300;

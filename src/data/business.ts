/**
 * Single source of truth for business details (NAP, SEO #4). Values from docs/PRD.md.
 * Fields marked null are owner input still to come. Never guess them.
 */
export interface Business {
  name: string;
  tagline: string;
  /** International format, digits only, e.g. 9477xxxxxxx. */
  whatsapp: string | null;
  /** Display / schema phone, e.g. +94 77 xxx xxxx. */
  telephone: string | null;
  /** Area only: the owner does not publish a street address. */
  address: {
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
  } | null;
  /** Delivery area, shown in the footer and as schema areaServed. */
  areaServed: string;
  /** Opening hours: owner input in T08. Not shown until then. */
  hours: string | null;
}

export const business: Business = {
  name: 'Mi Cakes',
  tagline: 'Bringing Your Imaginations to Life',
  whatsapp: '94758573043',
  telephone: '+94 75 857 3043',
  address: {
    addressLocality: 'Nugegoda',
    addressRegion: 'Western Province',
    addressCountry: 'LK',
  },
  areaServed: 'Colombo District',
  hours: null,
};

export const isBusinessComplete =
  business.whatsapp !== null && business.telephone !== null && business.address !== null;

/** One wording for the location everywhere it is shown (NAP consistency). */
export const locationLine = business.address
  ? `${business.address.addressLocality} · delivering across ${business.areaServed}`
  : `Delivering across ${business.areaServed}`;

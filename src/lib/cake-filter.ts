/**
 * Cakes page filters (DESIGN.md "Filter panel"). Pure functions, shared by the page script and the unit tests.
 * Filter values are URL-friendly slugs: `?cat=birthday-cakes&flavour=chocolate-ganache&icing=no-icing`.
 */
import { orderKindFor, sizesFor } from '../data/menu';

export interface Filters {
  cat: string;
  flavour: string;
  icing: string;
}

export type Allowed = Record<keyof Filters, readonly string[]>;

const KEYS = ['cat', 'flavour', 'icing'] as const;

/** `Chocolate ganache` → `chocolate-ganache`. */
export const valueOf = (name: string) => name.toLowerCase().replace(/ /g, '-');

/** Read the filters from a query string. Values that are not a chip on the page are ignored. */
export function parseFilters(search: string, allowed: Allowed): Filters {
  const params = new URLSearchParams(search);
  const pick = (key: keyof Filters) => {
    const value = params.get(key) ?? '';
    return allowed[key].includes(value) ? value : '';
  };
  return { cat: pick('cat'), flavour: pick('flavour'), icing: pick('icing') };
}

/** `?cat=…&flavour=…`, or '' when nothing is picked. */
export function filtersQuery(filters: Filters): string {
  const params = new URLSearchParams();
  for (const key of KEYS) if (filters[key]) params.set(key, filters[key]);
  const query = params.toString();
  return query ? `?${query}` : '';
}

/** The parts of a cake the filters look at (a plain cake has a `flavour`). */
export interface Filterable {
  category: string;
  icing: string;
  flavour?: string;
  /** Only when the design cannot be made in every size of its kind. */
  sizes?: readonly string[];
}

/** Category and icing filter every cake. Flavour filters only plain cakes: any design can be made in any flavour. */
export function cakeMatches(cake: Filterable, filters: Filters): boolean {
  if (filters.cat && cake.category !== filters.cat) return false;
  if (filters.icing && valueOf(cake.icing) !== filters.icing) return false;
  if (filters.flavour && cake.flavour && valueOf(cake.flavour) !== filters.flavour) return false;
  return true;
}

/** `500g, 750g, 1kg, 1.5kg or bigger`; `Single, box of 12 or box of 24`. */
export function sizesText(list: readonly string[]): string {
  const sizes = list.map((s, i) => (i === 0 ? s : s.charAt(0).toLowerCase() + s.slice(1)));
  if (sizes.length === 1) return sizes[0];
  return `${sizes.slice(0, -1).join(', ')} or ${sizes[sizes.length - 1]}`;
}

/** Card info line: `Buttercream · Any flavour · 500g, …`. A plain cake always shows its own flavour. */
export function infoLine(cake: Filterable, pickedFlavour = ''): string {
  const flavour = cake.flavour ?? (pickedFlavour || 'Any flavour');
  return `${cake.icing} · ${flavour} · ${sizesText(cake.sizes ?? sizesFor(orderKindFor(cake.category)))}`;
}

/** The live line under the filter panel. */
export function resultLine(count: number, pickedFlavour: string): string {
  if (count === 0) return 'No cakes match these filters.';
  const shown = `Showing ${count} ${count === 1 ? 'cake' : 'cakes'}.`;
  return pickedFlavour ? `${shown} Every design can be made in ${pickedFlavour.toLowerCase()}.` : shown;
}

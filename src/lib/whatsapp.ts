/** The only CTA label on the site (DESIGN.md: WhatsApp button). */
export const CTA_LABEL = 'Order / Ask price on WhatsApp';

const GREETING = 'Hi Mi Cakes,';

/** Build a wa.me link. `number` is international format, digits only. */
export function whatsappLink(number: string, message: string): string {
  if (!/^\d+$/.test(number)) {
    throw new Error(`WhatsApp number must be digits only, got "${number}"`);
  }
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function cakeMessage(cakeName: string): string {
  return `${GREETING} I'd like to order / ask the price of: ${cakeName}`;
}

/** Cake with a flavour picked in the Cakes page filter (DESIGN.md "Messages"). */
export function cakeFlavourMessage(cakeName: string, flavour: string): string {
  return `${cakeMessage(cakeName)} (${flavour.toLowerCase()})`;
}

/** `label` is the category's singular WhatsApp label from PRD, e.g. "birthday cake". */
export function categoryMessage(label: string): string {
  return `${GREETING} I'd like to order / ask the price of a ${label}`;
}

export function generalMessage(): string {
  return `${GREETING} I'd like to order a cake.`;
}

const ASK = `${GREETING} I'd like to order / ask the price of:`;

/** Normal cake card: named by its flavour (DESIGN.md "Messages"). */
export function plainCakeMessage(flavour: string): string {
  return `${ASK} normal ${flavour.toLowerCase()} cake`;
}

/** Flavour card on /flavours/ (DESIGN.md "Messages"). */
export function flavourCardMessage(flavour: string): string {
  return `${ASK} a ${flavour.toLowerCase()} cake`;
}

/** What the order sheet asks for. Every field is optional; only the cake is needed. */
export interface OrderFields {
  flavour?: string;
  size?: string;
  /** Date input value, `yyyy-mm-dd`. */
  date?: string;
  messageOnCake?: string;
  fulfilment?: 'delivery' | 'pickup';
  /** Delivery area; only used with `fulfilment: 'delivery'`. */
  area?: string;
}

export interface CustomFields extends OrderFields {
  occasion?: string;
  idea?: string;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** `2026-12-20` → `20 Dec 2026`; anything else → ''. */
export function formatOrderDate(value: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!m) return '';
  const month = MONTHS[Number(m[2]) - 1];
  const day = Number(m[3]);
  if (!month || day < 1 || day > 31) return '';
  return `${day} ${month} ${m[1]}`;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** PRD: orders need at least 4 days notice. Returns the date input `min`, `yyyy-mm-dd`, in local time. */
export function minOrderDate(today: Date = new Date()): string {
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 4);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function line(label: string, value: string | undefined): string {
  const v = value?.trim();
  return v ? `${label}${v}` : '';
}

function detailLines(f: OrderFields): string[] {
  const message = f.messageOnCake?.trim();
  return [
    line('Flavour: ', f.flavour),
    line('Size: ', f.size),
    line('Date: ', f.date ? formatOrderDate(f.date) : ''),
    message ? `Message on cake: "${message}"` : '',
    f.fulfilment === 'delivery' ? line('Delivery to: ', f.area) : '',
    f.fulfilment === 'pickup' ? 'Pickup from Nugegoda' : '',
  ];
}

const join = (lines: string[]) => lines.filter(Boolean).join('\n');

/**
 * Order sheet message (DESIGN.md "Order sheet"): `cakeLine` is the card's own message
 * (cakeMessage / plainCakeMessage / flavourCardMessage), then one line per filled-in field.
 */
export function orderMessage(cakeLine: string, fields: OrderFields): string {
  return join([cakeLine, ...detailLines(fields)]);
}

/** Custom cake mode (DESIGN.md "Custom cake"). wa.me carries text only, so the photo is sent in the chat. */
export function customOrderMessage(fields: CustomFields): string {
  return join([
    `${GREETING} I'd like a custom cake.`,
    line('Occasion: ', fields.occasion),
    line('Idea: ', fields.idea),
    ...detailLines(fields),
    "I'll send a reference photo in this chat.",
  ]);
}

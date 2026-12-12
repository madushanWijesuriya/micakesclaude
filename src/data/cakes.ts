/**
 * Cake catalogue v2 (T13): the 7 PRD v2 categories, the icing of every cake, its edited cutout when there is one
 * and its real photo. Photos come from the owner's order photos (assets/raw/photos/, and four from the owner's
 * "Raw photos" folder), copied to src/assets/cakes/ under keyword file names (SEO #3). No price fields, ever.
 *
 * Left out on purpose: cake-21, 28, 50, 57, 58, 59, 60 (near-duplicates of photos used here),
 * cake-48 (cigarette theme) and cake-61 (blurry overhead shot).
 * Owner, 2026-12-12: only cakes with an edited cutout are on the site (normal cakes stay until their slice photo).
 * The cakes without a cutout were removed; their rows are in git history (commit 52b04cd) to bring back with a cutout.
 */
import { FLAVOURS, orderKindFor, sizesFor, type Flavour, type Icing } from './menu';

/** Shared closing line for category intros (PRD: made to order in Nugegoda, delivered across Colombo District). */
const ORDER_LINE = 'Made to order in Nugegoda and delivered across Colombo District. Message us on WhatsApp for the price.';

/** PRD "Cake categories" v2, in filter order. `label` is the singular WhatsApp label. */
export const CATEGORIES = [
  {
    slug: 'birthday-cakes',
    name: 'Birthday Cakes',
    keyword: 'birthday cake near me',
    label: 'birthday cake',
    title: 'Birthday Cakes in Nugegoda & Colombo | Mi Cakes',
    h1: 'Birthday cake near me? Order in Nugegoda',
    description: 'Birthday cake near me in Nugegoda: butterfly, rose, chocolate and number cakes by Mi Cakes. Delivered across Colombo District. Ask the price on WhatsApp.',
    intro: `Butterflies, roses, chocolate drips and gold toppers, each one made for the birthday. ${ORDER_LINE}`,
  },
  {
    slug: 'kids-cakes',
    name: 'Kids Cakes',
    keyword: 'kids birthday cake',
    label: 'kids cake',
    title: 'Kids Birthday Cakes in Nugegoda & Colombo | Mi Cakes',
    h1: 'Kids birthday cake, made for their big day',
    description: 'Kids birthday cake by Mi Cakes, Nugegoda: teddy bears, unicorns, alphabet blocks and first birthday cakes. Delivered across Colombo District.',
    intro: `Teddy bears, unicorns and alphabet blocks for first birthdays and every one after. ${ORDER_LINE}`,
  },
  {
    slug: 'theme-cakes',
    name: 'Theme Cakes',
    keyword: 'custom design cake',
    label: 'theme cake',
    title: 'Theme & Custom Design Cakes in Nugegoda | Mi Cakes',
    h1: 'Theme cakes: a custom design cake for any hobby',
    description: 'Custom design cake by Mi Cakes, Nugegoda: makeup, gym, chef, tuxedo and Best Dad theme cakes. Send your idea on WhatsApp. Colombo District delivery.',
    intro: `Makeup kits, gym weights, chef hats and tuxedos: tell us the hobby or the job and we bring it to life. ${ORDER_LINE}`,
  },
  {
    slug: 'wedding-cakes',
    name: 'Wedding & Engagement Cakes',
    keyword: 'wedding cake',
    label: 'wedding or engagement cake',
    title: 'Wedding Cake & Engagement Cakes in Nugegoda | Mi Cakes',
    h1: 'Wedding cake and engagement cakes',
    description: 'Wedding cake, engagement and homecoming cake designs by Mi Cakes, Nugegoda: ring toppers, Mr & Mrs lettering and two-tier roses. Colombo District delivery.',
    intro: `Ring toppers for an engagement, Mr & Mrs lettering and two-tier roses for a homecoming. ${ORDER_LINE}`,
  },
  {
    slug: 'anniversary-cakes',
    name: 'Anniversary & Love Cakes',
    keyword: 'anniversary cake',
    label: 'anniversary cake',
    title: 'Anniversary Cake & Love Cakes in Nugegoda | Mi Cakes',
    h1: 'Anniversary cake and love cakes',
    description: 'Anniversary cake and love cake designs by Mi Cakes, Nugegoda: roses, red hearts, silhouettes and hand-drawn portraits. Colombo District delivery.',
    intro: `Roses, red hearts and hand-drawn portraits for every anniversary and every "I love you". ${ORDER_LINE}`,
  },
  {
    slug: 'bento-cakes',
    name: 'Bento Cakes',
    keyword: 'bento cake',
    label: 'bento cake',
    title: 'Bento Cakes in Nugegoda & Colombo | Mi Cakes',
    h1: 'Bento cake, a small cake for one or two',
    description: 'Bento cake by Mi Cakes, Nugegoda: a 250g cake in a box, with your design and message. Delivered across Colombo District. Ask the price on WhatsApp.',
    intro: `A 250g cake in its own box, with your design and message on top. ${ORDER_LINE}`,
  },
  {
    slug: 'slab-cakes',
    name: 'Slab Cakes',
    keyword: 'slab cake',
    label: 'slab cake',
    title: 'Slab Cakes in Nugegoda & Colombo | Mi Cakes',
    h1: 'Slab cake for parties, offices and events',
    description: 'Slab cake by Mi Cakes, Nugegoda: a large flat cake with your design and message, for parties and offices. Delivered across Colombo District.',
    intro: `A large flat cake with your design and message, for a party, the office or an event. ${ORDER_LINE}`,
  },
  {
    slug: 'cupcakes',
    name: 'Cupcakes & Eclairs',
    keyword: 'cup cakes',
    label: 'cupcake order',
    title: 'Cup Cakes & Wedding Cup Cakes in Nugegoda | Mi Cakes',
    h1: 'Cup cakes and wedding cup cakes',
    description: 'Cup cakes and wedding cup cakes by Mi Cakes, Nugegoda: rose cupcake boxes of 12 or 24, gift boxes and bulk orders for events across Colombo District.',
    intro: `Rose cupcake boxes of 12 or 24, single gift boxes and bulk orders for weddings and events. ${ORDER_LINE}`,
  },
  {
    slug: 'brownies',
    name: 'Brownies',
    keyword: 'brownies',
    label: 'brownie order',
    title: 'Brownies in Nugegoda & Colombo | Mi Cakes',
    h1: 'Chocolate brownies, made to order',
    description: 'Chocolate brownies by Mi Cakes, Nugegoda: homemade, made to order and delivered across Colombo District. Ask the price on WhatsApp.',
    intro: `Homemade chocolate brownies for a treat, a gift or an event. ${ORDER_LINE}`,
  },
  {
    slug: 'cookies',
    name: 'Cookies',
    keyword: 'cookies',
    label: 'cookie order',
    title: 'Cookies in Nugegoda & Colombo | Mi Cakes',
    h1: 'Homemade cookies, made to order',
    description: 'Homemade cookies by Mi Cakes, Nugegoda: made to order for gifts, parties and events. Delivered across Colombo District. Ask the price on WhatsApp.',
    intro: `Homemade cookies for a gift box, a party or an event. ${ORDER_LINE}`,
  },
  {
    slug: 'normal-cakes',
    name: 'Normal Cakes',
    keyword: 'butter cake',
    label: 'normal cake',
    title: 'Normal Butter Cake, Ribbon Cake & More, Nugegoda | Mi Cakes',
    h1: 'Normal butter cake, ribbon cake and more',
    description: 'Normal butter cake, ribbon cake, chocolate and marble cakes by Mi Cakes, Nugegoda. No icing or decoration. Delivered across Colombo District.',
    intro: `Every flavour we bake, without the decoration: for tea time, the office or a small get-together. ${ORDER_LINE}`,
  },
] as const;

export type Category = (typeof CATEGORIES)[number];
export type CategorySlug = Category['slug'];

export const CAKES_INDEX = {
  title: 'Cakes in Sri Lanka, made in Nugegoda | Mi Cakes',
  h1: 'Cakes in Sri Lanka, made in Nugegoda',
  description: 'Birthday, kids, theme, wedding and anniversary cakes, cup cakes and normal cakes by Mi Cakes, Nugegoda. Delivered across Colombo District.',
  intro: 'Filter by kind, flavour or icing to see cakes we have made. Every cake is made to order, so any design can be changed for you.',
};

export interface Cake {
  slug: string;
  name: string;
  category: CategorySlug;
  icing: Icing;
  /** Normal cakes only: the flavour it is sold as. */
  flavour?: Flavour;
  /** Real photo in src/assets/cakes/. Only a normal cake may still wait for its photo (null). */
  photo: string | null;
  /** Edited cutout in src/assets/cutouts/ (`npm run photos`), without `.webp`. */
  cutout?: string;
  alt: string;
  /** Only when the design cannot be made in every size of its kind (e.g. a tall cake has no 500g). See `sizesOf`. */
  sizes?: readonly string[];
  /** Original photo, for tracing back: `cake-NN.jpeg` in assets/raw/photos/, or the owner's "Raw photos" folder. */
  source?: string;
}

const BC: Icing = 'Buttercream';
const GA: Icing = 'Ganache';
const NO: Icing = 'No icing';

/** [source, slug, name, icing, alt, cutout]. A number is cake-NN.jpeg; `true` = cutout named like the slug. */
type Row = [source: number | string, slug: string, name: string, icing: Icing, alt: string, cutout?: true | string | null, sizes?: readonly string[]];

const RAW = (file: string) => `Raw photos/${file}`;

const birthday: Row[] = [
  // Birthday
  [1, 'pink-butterfly-birthday-cake', 'Pink butterfly birthday cake', BC, 'Pink and white birthday cake with purple butterflies and a gold Happy Birthday topper', true],
  [RAW('28-green-gold-thirty-birthday-cake.jpg'), 'green-gold-thirty-birthday-cake', 'Green and gold Thirty Something cake', BC, 'Green buttercream birthday cake with gold pearls, a gold butterfly and Thirty Something lettering', true],
  [24, 'colourful-rose-birthday-cake', 'Colourful rose birthday cake', BC, 'Orange birthday cake topped with purple, pink and yellow piped roses', true],
  [26, 'chocolate-drip-birthday-cake', 'Chocolate drip birthday cake', BC, 'White birthday cake with a chocolate drip, chocolate pieces and a gold Happy Birthday topper', true],
  [9, 'black-gold-butterfly-birthday-cake', 'Black and gold butterfly cake', BC, 'Black birthday cake with gold butterflies, gold pearls and Birthday Queen lettering', true],
  [6, 'purple-star-birthday-cake', 'Purple star birthday cake', BC, 'Lilac birthday cake with gold pearls and a cluster of gold star toppers', true],
  [29, 'turquoise-gold-birthday-cake', 'Turquoise and gold birthday cake', BC, 'Turquoise birthday cake with gold balls and a gold Happy Birthday topper', true],
  [41, 'red-rose-my-love-birthday-cake', 'Red rose My Love cake', BC, 'White birthday cake with red roses, white hearts, a red bow and My Love lettering', true],
  [34, 'oreo-strawberry-chocolate-cake', 'Oreo strawberry chocolate cake', GA, 'Chocolate cake topped with Oreo biscuits and fresh strawberries', true],
  [2, 'square-chocolate-truffle-birthday-cake', 'Square chocolate truffle cake', GA, 'Square chocolate birthday cake topped with chocolate truffles and small white flowers', 'square-chocolate-birthday-cake'],
  [5, 'pink-pearl-butterfly-birthday-cake', 'Pink butterfly and pearl cake', BC, 'Pink birthday cake with lilac butterflies and pearls on a named cake board', true],
  [20, 'gold-number-birthday-cake', 'Gold number birthday cake', BC, 'Cream and orange birthday cake with gold Happy Birthday lettering and a gold 23 topper', true],
  [36, 'purple-flower-birthday-cake', 'Purple flower birthday cake', BC, 'Round cream birthday cake with purple roses, green leaves and gold lettering', true],
  [40, 'pink-floral-birthday-cake', 'Pink floral birthday cake', BC, 'White birthday cake covered in small pink and red piped flowers', true],
  [52, 'blue-white-birthday-cake', 'Blue and white birthday cake', BC, 'White birthday cake with blue piped flowers and gold lettering', true],
];

const kids: Row[] = [
  // Kids
  [17, 'teddy-bear-first-birthday-custom-cake', 'Teddy bear first birthday cake', BC, 'Green first birthday cake with a teddy bear, a rainbow and a gold number 1', true],
  [45, 'unicorn-custom-cake', 'Unicorn cake', BC, 'Teal cake with a unicorn, butterflies and a gold number 4', true],
  [32, 'alphabet-blocks-custom-cake', 'Alphabet blocks cake', BC, 'Cake with colourful alphabet blocks and coloured pencils around the side', true],
];

const theme: Row[] = [
  // Theme (hobby and job themes)
  [54, 'tuxedo-custom-cake', 'Tuxedo cake', BC, 'Teal cake decorated as a black tuxedo with a bow tie and a top hat', true],
  [38, 'gym-theme-custom-cake', 'Gym theme cake', BC, 'Yellow and black cake with dumbbell, kettlebell and bodybuilder toppers', true],
  [10, 'chef-theme-custom-cake', 'Chef theme cake', BC, 'Black and cream cake with a chef hat and kitchen tools topper', true],
  [15, 'cartoon-drip-custom-cake', 'Cartoon drip cake', BC, 'Pink drip cake drawn in cartoon style with a candle and cherries', true],
  [RAW('34-black-white-best-dad-birthday-cake.jpg'), 'black-white-best-dad-birthday-cake', 'Best Husband Best Dad cake', BC, 'Cream and black birthday cake with black spheres, a Happy Birthday topper and Best Husband Best Dad on the board', true],
];

const wedding: Row[] = [
  // Wedding & engagement (homecoming too)
  [18, 'ring-topper-wedding-cake', 'Ring topper wedding cake', BC, 'White cake with gold initials and a gold double ring topper', true],
];

const love: Row[] = [
  // Anniversary & love
];

const cupcakes: Row[] = [
  // Cupcakes & eclairs
  [RAW('IMG_7656.JPG.jpeg'), 'yellow-rose-cupcake-box-of-12', 'Yellow rose cupcakes, box of 12', BC, 'Box of twelve yellow and cream rose cupcakes', true],
  [55, 'cupcake-gift-box', 'Cupcake gift box', BC, 'Single yellow cupcake in a clear gift box with a gold ribbon and a tag', 'wedding-favour-cupcake-gift-box'],
];

function fromRows(category: CategorySlug, list: Row[]): Cake[] {
  return list.map(([source, slug, name, icing, alt, cutout, sizes]) => ({
    slug,
    name,
    category,
    icing,
    photo: `${slug}.jpeg`,
    ...(cutout ? { cutout: cutout === true ? slug : cutout } : {}),
    ...(sizes ? { sizes } : {}),
    alt,
    source: typeof source === 'number' ? `cake-${String(source).padStart(2, '0')}.jpeg` : source,
  }));
}

/**
 * Normal cakes (the owner's name for plain cakes, 2026-12-12): one per flavour, no icing and no decoration. Their card
 * shows the slice photo; until the owner has one, the card shows the DESIGN.md "Slice photo coming" tile. The
 * chocolate ganache one keeps its ganache coating. Code names (`plain`, `plainCakeFor`) keep the old word.
 */
const PLAIN: Record<Flavour, Omit<Cake, 'slug' | 'name' | 'category' | 'flavour'>> = {
  Chocolate: { icing: NO, photo: null, alt: 'Slice of normal chocolate cake showing its layers' },
  Butter: { icing: NO, photo: null, alt: 'Slice of normal butter cake showing its layers' },
  'Chocolate ganache': {
    icing: GA,
    photo: 'normal-chocolate-ganache-cake.jpeg',
    cutout: 'chocolate-ganache-cake',
    alt: 'Square chocolate cake with a glossy chocolate ganache top and a piped chocolate border',
    source: RAW('30-chocolate-ganache-cake.jpg'),
  },
  Ribbon: { icing: NO, photo: null, alt: 'Slice of normal ribbon cake showing its coloured layers' },
  Marble: { icing: NO, photo: null, alt: 'Slice of normal marble cake showing its swirled layers' },
};

const plain: Cake[] = FLAVOURS.map((flavour) => ({
  slug: `normal-${flavour.toLowerCase().replace(/ /g, '-')}-cake`,
  name: `Normal ${flavour.toLowerCase()} cake`,
  category: 'normal-cakes',
  flavour,
  ...PLAIN[flavour],
}));

// Order within a category = display order.
export const cakes: Cake[] = [
  ...fromRows('birthday-cakes', birthday),
  ...fromRows('kids-cakes', kids),
  ...fromRows('theme-cakes', theme),
  ...fromRows('wedding-cakes', wedding),
  ...fromRows('anniversary-cakes', love),
  ...fromRows('cupcakes', cupcakes),
  ...plain,
];

export function categoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function cakesIn(category: CategorySlug): Cake[] {
  return cakes.filter((c) => c.category === category);
}

/** Sizes a cake can be ordered in: its own list, or every size of its kind. */
export function sizesOf(cake: Pick<Cake, 'category' | 'sizes'>): readonly string[] {
  return cake.sizes ?? sizesFor(orderKindFor(cake.category));
}

/** Categories with at least one cake. Only these get a page and a link (no empty pages); Bento, Slab, Brownies and Cookies wait for photos. */
export const SHOWN_CATEGORIES: Category[] = CATEGORIES.filter((c) => cakesIn(c.slug).length > 0);

export function plainCakeFor(flavour: Flavour): Cake | undefined {
  return cakes.find((c) => c.category === 'normal-cakes' && c.flavour === flavour);
}

/** First cake in a category with a photo, for its tile on /cakes/. */
export function coverOf(category: CategorySlug): Cake {
  const cake = cakesIn(category).find((c) => c.photo);
  if (!cake) throw new Error(`No photo in ${category}`);
  return cake;
}

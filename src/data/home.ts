import { cakes, type Cake } from './cakes';

/** Home copy. Keywords from PRD: main "cake nugegoda"; also cake near me, cake maharagama, cake delivery. */
export const HOME = {
  title: 'Mi Cakes | Homemade Cake Nugegoda & Cake Delivery',
  description:
    'Homemade cake Nugegoda: birthday, wedding and custom design cakes by Mi Cakes, with cake delivery across Colombo District. Ask the price on WhatsApp.',
  heroTag: 'Homemade in Nugegoda',
  h1: 'Homemade cakes from Nugegoda',
  lede: 'Bringing your imaginations to life: birthday, wedding and custom design cakes, made to order and delivered across Colombo District.',
  recentIntro:
    'Looking for a cake near me? Mi Cakes bakes in Nugegoda, with cake delivery to Maharagama and across Colombo District. Every design can be changed for you.',
};

const pick = (slugs: string[]): Cake[] =>
  slugs.map((slug) => {
    const cake = cakes.find((c) => c.slug === slug);
    if (!cake) throw new Error(`Unknown cake ${slug}`);
    return cake;
  });

/** Hero slideshow, in the owner's order (DESIGN.md Hero, 2026-12-12). */
export const HERO_SLIDE_SLUGS = [
  'pink-butterfly-birthday-cake',
  'unicorn-custom-cake',
  'red-rose-my-love-birthday-cake',
  'black-gold-butterfly-birthday-cake',
  'purple-star-birthday-cake',
];

/** Only slides with an edited cutout show (`cake.cutout`); the rest join when their cutout is made. */
export const heroSlides = pick(HERO_SLIDE_SLUGS).filter((cake) => cake.cutout);

/** "Recently made" row: 8 cakes with an edited cutout (DESIGN.md Cake card). The first four follow the prototype. */
export const recentCakes = pick([
  'unicorn-custom-cake',
  'red-rose-my-love-birthday-cake',
  'oreo-strawberry-chocolate-cake',
  'tuxedo-custom-cake',
  'colourful-rose-birthday-cake',
  'ring-topper-wedding-cake',
  'teddy-bear-first-birthday-custom-cake',
  'chocolate-drip-birthday-cake',
]);

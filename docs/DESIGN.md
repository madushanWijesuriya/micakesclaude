# Design System

Source: **theme v2**, approved by the owner on 2026-12-11. It builds on the D2 pick (combo 04, deep plum) and keeps its colours and fonts. What changed: the page background is lavender, content sits in white cards with rounded corners, cakes are shown as cutouts with transparent backgrounds, and the WhatsApp button is a pink pill with the WhatsApp logo. The reference is the Claude Design canvas "Mi Cakes website design" (https://claude.ai/artifact/HpEygFR7UECVwLVXPoszJT), boards HomeV2, Cakes, Flavours, Gallery and Contact, each with a mobile 390 board.

Every UI task follows this file, and the reviewer flags any deviation as `DESIGN`. Change this file only with owner approval.

## Colours

Only these colours. Token names are the Tailwind names in `theme.extend.colors`.

| Token | Hex | Use |
|---|---|---|
| `plum` | `#43215A` | Hero, page-title and footer panels; headings on light; active nav item and chip; card WhatsApp text |
| `purple` | `#7B449C` | Links, small info lines on cards, focus ring on light |
| `purple-mid` | `#9C60A8` | Decoration only (icons, rules). Never body text |
| `pink` | `#F6BAD8` | **WhatsApp button** everywhere; step number circles |
| `lilac` | `#D6A8D0` | Borders where a border is needed. Never text (2:1) |
| `lavender` | `#F0E4F0` | **Page background**; chips not selected (on white panels); placeholder tiles |
| `ink` | `#2A1533` | Body text on light |
| `on-dark` | `#EEDCF3` | Body text on `plum` |
| `white` | `#FFFFFF` | Cards, panels, nav pill, cake tiles; headings on `plum` |

Checked text pairs (WCAG AA needs 4.5:1):

| Text on background | Ratio |
|---|---|
| `ink` on `white` / `lavender` | 16.8 / 13.6 |
| `plum` on `white` / `lavender` | 13.1 / 10.6 |
| `plum` on `pink` (WhatsApp button) | 8.1 |
| `purple` on `white` / `lavender` | 6.7 / 5.4 |
| `on-dark` / `white` on `plum` | 10.1 / 13.1 |
| `white` on `plum` (active chip / nav) | 13.1 |

No WhatsApp green: the owner tried it and chose pink. The WhatsApp logo marks the button.

### Page layout (replaces the old section rhythm)
- The whole page is `lavender`. There are no full-width white bands.
- Content sits in **white cards and panels** on top of it.
- The hero (or the page-title block) and the footer are **`plum` panels with rounded corners** inside the content width, not full-bleed bands.

## Typography

- **Headings:** Young Serif, weight 400 only (the font has one weight). `h1`, `h2`.
- **Body / UI:** Raleway 400, 600, 700. Matches the logo lettering. No other weights.
- Self-host both with `@fontsource` (no Google Fonts request), `font-display: swap`. Preload only the Young Serif file and Raleway 400.
- Fallbacks: `"Young Serif", Georgia, serif` / `Raleway, system-ui, sans-serif`.

| Role | Size | Line height | Notes |
|---|---|---|---|
| `h1` | `clamp(2.4rem, 6vw, 3.6rem)` (Home), `clamp(2.4rem, 5vw, 3.2rem)` (other pages) | 1.1 | Max width 12–14ch. One per page |
| `h2` | `clamp(1.8rem, 4vw, 2.4rem)` | 1.1 | Margin below 1.25–1.5rem |
| `h3` (card titles) | 1.125–1.25rem, Raleway 700 | 1.35 | |
| Lede | 1.0625–1.125rem | 1.6 | Max width 42–58ch |
| Body | 1.0625rem (17px) | 1.6 | Max width 60–65ch |
| Card name | 1rem, Raleway 700 | 1.35 | |
| Card info line | 0.8125rem, Raleway 600, `purple` | 1.45 | Icing · flavour · sizes |
| Small / meta | 0.875rem | 1.5 | Never below 0.8125rem |

Sentence case everywhere ("How ordering works", not "How Ordering Works").

## Spacing and shape

Base unit 4px (Tailwind default scale). Layout spacing uses `1` (0.25rem), `2` (0.5rem), `3` (0.75rem), `4` (1rem), `5` (1.25rem), `6` (1.5rem), `8` (2rem), `10` (2.5rem), `12` (3rem) and `16` (4rem).

- Content width: `min(1120px, 100% - 2rem)`, centred. Side gutter 1rem.
- Gap between cards: 1rem, or 0.75rem in the two-column phone grid.
- Space between sections: 3–4rem (an `h2` gets 3rem above it inside `main`).

| Radius | Where |
|---|---|
| `28px` | `plum` hero, page-title and footer panels |
| `20px` | White cards and panels (cake cards, filter panel, info cards, step cards) |
| `14px` | Photo tile inside a card (8px inset from the card edge) |
| full (`999px`) | WhatsApp button, nav pill, nav items, chips, size pills, menu button |
| `50%` | Icon dot, step number circle, close button |

- Shadows: none on cards or panels. The only shadow is the cake cutout's own `drop-shadow(0 12px 12px rgba(67,33,90,.22))` (on `plum`: `0 14px 14px rgba(0,0,0,.35)`).

## Components

**WhatsApp button** (the only CTA style)
- Label always exactly "Order / Ask price on WhatsApp". It is the same on every button, including the card ones.
- Pill shape, `pink` background, `plum` text, Raleway 700. Before the label, a **white circle (the icon dot) with the WhatsApp logo** in `plum` (`aria-hidden`).
- Default size: min height 48px, padding `6px 20px 6px 6px`, dot 36px, logo 22px, text 1rem.
- Card size: min height 44px, padding `4px 12px 4px 4px`, dot 34px, logo 18px, text 0.8125rem. Full card width, text left-aligned.
- On cards narrower than ~200px (two-column grid on a phone under 480px wide): hide the dot, padding `6px 12px`, text centred. The label is still in full.
- Link `https://wa.me/<number>?text=<message>`, built with the shared helper in `src/lib/whatsapp.ts`, never by hand. It opens in a new tab with `rel="noopener"`.
- Messages:
  - Cake: `Hi Mi Cakes, I'd like to order / ask the price of: <cake name>`
  - Cake with a flavour picked in the filter: `... of: <cake name> (<flavour, lower case>)`
  - Normal cake: `... of: normal <flavour> cake`
  - Flavour card: `... of: a <flavour> cake`
  - Category: `... of a <label>`
  - General: `Hi Mi Cakes, I'd like to order a cake.`
- No price, ever, on or near it.
- Floating copy: the same button, fixed `1rem` from the bottom-right on every page. The footer panel has extra bottom space so the floating button never covers its text.
- A secondary action (only "Call +94 …" on Contact) is a pill with a 2px `plum` border, `plum` text and a transparent background. It is never pink.

**Header**
- Sits on the `lavender` page, 76px tall. Brand on the left, as a link home: the **logo mark** (`assets/raw/logo/logo-mark.png`, the butterfly and cake slice) at 52px high, then **"Mi Cakes" as live text** in Raleway 1.6rem ("Mi" 700 in `purple`, "Cakes" 400 in `purple-mid`, which is allowed here because it is large text at 3.7:1 on `lavender`), and under it the tagline "Bringing Your Imaginations to Life" in 0.75rem Raleway 600 `purple`, hidden under 480px. The text inside the logo image is too small to read at header size, so it is rebuilt as text, which also keeps it sharp and readable by screen readers. Owner to confirm the colours.
- Nav on the right is a **white pill** (4px padding) holding pill links (padding 10px 18px, Raleway 700, `ink`). The current page is `plum` with `white` text and `aria-current="page"`.
- Nav order: Home, Cakes, Flavours, Gallery, Contact. Link only to pages that exist.
- Under 700px: the nav is hidden behind a round white 44px menu button. The logo stays.

**Hero (Home)**
- A `plum` panel (radius 28px, padding 48px 40px; 32px 24px on phones). Two columns that wrap on phones: text, then the image.
- Text: a small pill tag (`pink` text on 18% `pink`), then the `h1` in `white`, then the lede in `on-dark`, then the WhatsApp button (default size).
- Image: a **slideshow of 5 cake cutouts** (owner, 2026-12-12). They cross-fade (0.8s) every 4s inside a fixed box (1:1.05, up to 420px wide, 260px on phones), so the layout never moves. Below the box sit 5 dot buttons (28px tap area; the current dot is an 18px pink pill) and a 36px pause/play button. Picking a dot stops autoplay. Under `prefers-reduced-motion: reduce` it starts paused and has no fade. Only the first image loads eagerly; the other four load after the page has loaded. Hidden slides get `aria-hidden`. Slides now: pink butterfly, unicorn, My Love, Birthday Queen, purple stars.
- (Before 2026-12-12: one **cake cutout** up to 420px wide, standing on a darker circle (`#5A2F75`, decoration, `aria-hidden`), with the dark cutout shadow.) On phones the cutout is up to 260px wide and comes after the text, so the button stays above the fold on a 360×740 screen.

**Page-title panel (Cakes, Flavours, Gallery, Contact)**
- A `plum` panel (radius 28px, padding 40px; 32px 24px on phones). It holds the `h1` in `white` and a lede in `on-dark`, plus a WhatsApp button on Gallery and Contact.

**How ordering works**
- A grid of three white step cards (radius 20px, padding 20px; `auto-fit, minmax(240px, 1fr)`). Each has a 44px `pink` circle with the number in `plum` Raleway 700, a title (Raleway 700, 1.125rem) and one line of text.
- Fixed copy: Pick a cake → Message us on WhatsApp → Get your price.

**Filter panel (Cakes page)**
- A white panel (radius 20px, padding 20px) holding three labelled chip groups: **Cakes**, **Flavour** and **Icing**. Each label is 0.875rem, Raleway 700, `plum`.
- Chips are pill `<button>`s with `aria-pressed`, min height 44px, padding `0.45rem 1rem`, gap 0.5rem. Not selected: `lavender` with `ink` text. Selected: `plum` with `white` text. They wrap onto more lines and never scroll sideways.
- Below the panel, a live line (`aria-live="polite"`) such as "Showing 12 cakes. Every design can be made in butter."
- With JavaScript off, the category pages still work as plain links (see PRD), and the chips fall back to links to them.

**Category chips (Home, Gallery)**
- The same pill chips as links, on a white panel (Gallery) or straight on `lavender` (Home: chips not selected are `white`).

**Cake card**
- A `white` card, radius 20px. At the top, a **1:1 white tile** (radius 14px, 8px inset) holding the cake cutout with `object-fit: contain`, 14px padding and the cutout shadow.
- The tile is a fixed square: `position: relative; overflow: hidden; aspect-ratio: 1/1`, with the image absolutely positioned inside it. A tall cutout must never stretch the tile, so every card in a row has its photo, name and button at the same height. (A plain `aspect-ratio` box grows with its content; this was a real bug in the prototype.)
- A normal cake still waiting for its slice photo shows a `lavender` tile with "Slice photo coming" (`purple`, Raleway 700), the same as the Flavours card, until the photo exists (T13).
- Below it: the cake name (Raleway 700); the info line in `purple` ("Buttercream · Any flavour · 500g, 750g, 1kg, 1.5kg or bigger", or with the flavour picked: "Buttercream · Chocolate · …"); then the card-size WhatsApp button, pinned to the bottom of the card.
- **Only cakes with an edited cutout appear on the Cakes, category and Home pages** (owner, 2026-12-12). Cakes that only have a raw photo appear in Gallery until their cutout is ready. A category chip or category with no cutouts yet stays hidden. Never use a stock or borrowed photo.
- No price, no "from", no size table.
- Cakes page grid: 4 columns, 2 columns under 900px.
- Home "Recently made": 4 columns. Under 760px it becomes a swipe row (each card 78% wide, scroll-snap).

**Gallery card**
- A `white` card, radius 20px. The **original real order photo** at 3:4, `object-fit: cover`, with a `figcaption` (cake name, Raleway 700) and the card-size WhatsApp button. Gallery shows real photos, not cutouts.
- Grid: 4 columns, 2 under 900px. Category chips above it filter the photos.

**Flavour card (Flavours page)**
- A `white` card, radius 20px. At the top, a 4:3 tile (radius 14px, 8px inset) with the **slice photo**. Until the photo exists it is a `lavender` tile with "Slice photo coming".
- Below it: the flavour name (`h3`, 1.25rem), the owner's description, "Also sold as a normal cake" in `purple`, and the card-size WhatsApp button.
- Grid: 3 columns, 2 under 900px, 1 under 700px.
- Below the grid: icing cards (white, radius 20px, padding 20px; title and one line each), then a white panel of size pills (`lavender` pills, Raleway 700, min height 40px).

**Info card (Contact)**
- A `white` card, radius 20px, padding 24px. It has a small `purple` label, a big value (1.5rem, Raleway 700) and one line of text. 2 columns, 1 under 700px.

**Order sheet** (opens from any card's WhatsApp button)
- A dialog (`role="dialog"`, `aria-modal`, labelled by the cake name) on a 55% `ink` backdrop. On phones it is a bottom sheet (top corners 24px, max height 92vh, scrolls); from 700px up it is a centred card (radius 24px, max width 560px).
- From the top: a 72px thumbnail with the cake name and a round 44px close button; **Flavour** chips (hidden for normal cakes); **Size** chips (500g, 750g, 1kg, 1.5kg, Bigger; cupcakes: Single, Box of 12, Box of 24; bento: 250g; a tall design shows only the sizes it can be made in); **date** input with `min` set to today + 4 days and the hint "Please order at least 4 days ahead" (an earlier date shows a polite note and is not blocked); **message on the cake** (text, 40 characters max, optional); **Delivery / Pickup in Nugegoda** chips, where Delivery reveals an area field.
- A `lavender` box shows the live WhatsApp message, then the default-size WhatsApp button, then the note "Only the cake is needed. We will ask about anything you leave out."
- Labels are 0.875rem Raleway 700 `plum`. Fields have min height 48px, a 2px `lilac` border and radius 14px. Chips are the same as the filter chips. Focus outline as below.
- Message lines: `<greeting> <cake>` / `Flavour: …` / `Size: …` / `Date: 20 Dec 2026` / `Message on cake: "…"` / `Delivery to: …` or `Pickup from Nugegoda`. Leave out any line that is empty.

**Custom cake** (Cakes page, above the grid; also reachable from the empty state)
- A white panel (radius 20px): "Can't find it? Tell us your idea" (Raleway 700, `plum`) with one line under it, and a secondary pill button "Plan a custom cake" (2px `plum` border, `plum` text, white).
- The button opens the order sheet in custom mode. The thumbnail becomes a small `purple` line icon of a cake, the title is "Your custom cake", and it adds **Occasion** chips (Birthday, Kids birthday, Wedding or engagement, Anniversary, Other) and a **Your idea** text area (300 characters max) with the hint "After WhatsApp opens, send us a photo of the design you like." The rest of the sheet is the same.
- Message: `Hi Mi Cakes, I'd like a custom cake.` / `Occasion: …` / `Idea: …` / the normal lines / `I'll send a reference photo in this chat.` (A wa.me link carries text only, so the customer sends the photo in the chat.)

**Reviews (Home, after "Recently made")**
- An `h2` "What our customers say", then a grid of review cards (`auto-fit, minmax(260px, 1fr)`, gap 16px; they stack on phones).
- Each review is a white chat bubble (radius 20px, bottom-left 6px, the only soft shadow: `0 6px 16px -10px rgba(123,68,156,.5)`, padding 18px 20px). The text is the customer's own words in `ink` 1.0625rem, with the month at the bottom right in 0.75rem `purple`. Below the bubble: a 36px `pink` circle with the first initial and the first name and area in Raleway 700, e.g. "Nadeesha, Nugegoda".
- Real reviews only, typed out from WhatsApp with the customer's OK. Never paste screenshots (they show phone numbers and photos). The section stays hidden until there is at least one real review. `Review` JSON-LD only for those.

**Footer**
- A `plum` panel (radius 28px, padding 32–40px) inside the content width, 16px from the bottom of the page, in `on-dark` text. Bottom padding leaves room for the floating button.
- Top row: the logo mark in a 56px white circle, the business name in `white` and the tagline (a link home), and the default WhatsApp button on the right (it wraps below on phones).
- Then, after a thin `white` 15% rule, three columns (Raleway 700 `white` headings): **Pages** (the header nav), **Cakes** (every category that has a page) and **Ordering** (location line, "Pickup in Nugegoda is also possible", "Please order at least 4 days ahead", hours once given, phone). On phones, Pages and Cakes sit side by side and Ordering goes full width below. Links are `on-dark`, 44px tall, and turn `white` and underlined on hover.
- Last, after another rule: "© <year> Mi Cakes. Made to order in Nugegoda."

**WhatsApp message preview** (prototype only)
- The canvas shows the message in a sticky `plum` panel. The real site opens WhatsApp instead and does not build this panel.

**Focus**
- Every interactive element: a `3px solid` outline with a 3px offset, `purple` on light and `white` on `plum`.

## Images

Source photos are 960×1280 (3:4). There are two kinds:

| Kind | Where | Format | Ratio / fit |
|---|---|---|---|
| **Cake cutout** (edited with the prompt in `docs/PHOTOS.md`, transparent background) | Cake cards, Home hero, Home "Recently made" | WebP with alpha | Shown in a 1:1 tile with `contain`, plus the cutout shadow |
| **Real photo** (original, untouched apart from the crop) | Gallery | WebP | 3:4, `cover` |
| **Slice photo** (one per flavour) | Flavours cards, normal-cake cards | WebP | 4:3 (Flavours) or 1:1 (cards), `cover` |
| Open Graph image | — | — | 1.91:1 (1200×630), built per page |
| Logo | Header | as supplied | `contain` |

- Cutouts are processed by the photo script (`npm run photos`, task T12): it makes the cake fully opaque, removes faint haze, trims to the cake, centres it on a square canvas with the same margin, and exports WebP. Never hand-edit a cutout's file size or crop.
- Always use Astro `<Image>`, WebP/AVIF, with width and height set (SEO #11). The Home hero cutout gets `loading="eager"` and `fetchpriority="high"`. Everything else loads lazily.
- Every image has alt text describing the cake ("Two-tier white cake with red and white roses") (SEO #3). No empty alt on cake photos.
- Keyword-based file names (`two-tier-rose-homecoming-cake.webp`) (SEO #3).
- Never use stock, AI-invented or borrowed photos of cakes Mi Cakes did not make.

## Mobile rules

- Design at 360px first, then scale up. Breakpoints: 480px (card button without its dot), 700px (header nav, one-column cards), 760px (Home swipe row), 900px (2-column grids).
- No horizontal page scroll, ever. Only the Home "Recently made" row scrolls sideways, with scroll-snap.
- Tap targets at least 44×44px, with at least 8px between neighbouring targets.
- The first WhatsApp button must be visible without scrolling on a 360×740 screen.
- Body text never under 1rem on phones. Only small/meta text and card info lines may go down to 0.8125rem.
- Animations: none required. Any motion must stop under `prefers-reduced-motion: reduce`.

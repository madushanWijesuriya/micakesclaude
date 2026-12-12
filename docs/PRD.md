# Mi Cakes Website — PRD

## Purpose
A cake catalogue that builds trust and gets found on Google. Most orders today come from people who already know Mi Cakes; the site gives them a link to share and gives new customers a reason to message.

## Product decisions (owner)
- Catalogue only: browse cakes by category, then order on WhatsApp.
- **No prices anywhere.** Price is quoted per order on WhatsApp.
- CTA on every cake/category: "Order / Ask price on WhatsApp" with a pre-filled message naming the cake.
- Show ingredients on cakes (owner request). Format, allergen notes and the lists themselves come from the owner (task T05).
- SEO schema: `Bakery` (LocalBusiness) + image/gallery + reviews. No `Product` offers.

- Customers pick a cake by **kind**, **flavour** and **icing** (owner, 2026-12-11). Any design can be made in any flavour and size. The flavour the customer picks goes into the WhatsApp message.

## Ordering (owner, 2026-12-12)
- Orders need **at least 4 days notice**.
- **Delivery** across Colombo District, or **pickup in Nugegoda** (the exact pickup place is given on WhatsApp, not on the site).
- **Custom cakes:** from "Plan a custom cake" on the Cakes page the customer picks an occasion and describes their idea, then sends a reference photo in the WhatsApp chat. The custom notice period (4 days, or longer) is still to be confirmed with the owner.
- Before WhatsApp opens, an order sheet asks for the flavour, size, date, message on the cake, and delivery or pickup. Only the cake is required; every other field is optional. Nothing is stored: the answers only go into the WhatsApp message.

## User journey
Open link → browse cakes (filter by kind, flavour, icing) → tap WhatsApp CTA → chat. Max 3 clicks. Mobile-first (most visitors arrive from WhatsApp/Instagram on a phone).

## MVP pages
Nav: Home, Cakes, Flavours, Gallery, Contact (owner, 2026-12-11).
- Home
- Cakes (`/cakes/`): all cakes, with Cakes / Flavour / Icing filter chips
- One page per cake category (see Cake categories). These are crawlable links that also work without JavaScript.
- Flavours (`/flavours/`): one card per flavour with a slice photo, plus the icing types and sizes
- Gallery: real order photos
- Contact: WhatsApp, phone, area, hours, map, and a short "About Mi Cakes" block. The About page is folded in here for now; it becomes its own page only if the owner's story is long.

## Non-goals
- Online payments
- Admin panel / CMS
- Showing prices

## Brand
- Logo (final, confirmed by owner): `assets/raw/logo/logo-main.png`, `assets/raw/logo/logo-long.png` (source + `Mi Cakes.ai` in `C:\Users\Dell\Pictures\MI cakes\Mi Cakes\Mi Cakes`)
- Photos: 61 order photos in `assets/raw/photos/` (`cake-01.jpeg`…`cake-61.jpeg`, from `Orders V2`, mostly 960×1280). Which ones go on the site is picked later per page. Cutouts edited by the owner go in `assets/raw/cutouts/` (see `docs/PHOTOS.md`).
- Tagline: "Bringing Your Imaginations to Life"
- Logo colours: `#7B449C` purple, `#9C60A8` mid purple, `#F6BAD8` pink, `#D6A8D0` lilac, `#F0E4F0` lavender
- Logo font looks like Raleway

## Business name
Mi Cakes

## City / delivery areas
- Based in: Nugegoda (area only; no street address on the site). Schema address: `PostalAddress` with `addressLocality` Nugegoda, `addressRegion` Western Province, `addressCountry` LK; `areaServed` Colombo District. Same text on every page (SEO #4).
- Delivers to: Colombo District
- Opening hours: not given yet (asked in T08)

## Cake categories
v2, from the owner's WhatsApp Business catalogue (about 55 items), agreed on 2026-12-11. These replace the 4 categories from T02. The site has not launched yet, so the old URLs need no redirects. On 2026-12-12 the owner split Love & anniversary into Wedding & engagement and Anniversary & love, and added Slab cakes.

| Category | URL | Main keyword | WhatsApp label (singular) |
|---|---|---|---|
| Birthday | `/cakes/birthday-cakes/` | birthday cake near me | birthday cake |
| Kids | `/cakes/kids-cakes/` | kids birthday cake *(proposed)* | kids cake |
| Theme | `/cakes/theme-cakes/` | custom design cake | theme cake |
| Wedding & engagement | `/cakes/wedding-cakes/` | wedding cake; also engagement cake, homecoming cake | wedding or engagement cake |
| Anniversary & love | `/cakes/anniversary-cakes/` | anniversary cake *(proposed)* | anniversary cake |
| Bento | `/cakes/bento-cakes/` | bento cake *(proposed)* | bento cake |
| Slab | `/cakes/slab-cakes/` | slab cake *(proposed)* | slab cake |
| Cupcakes & eclairs | `/cakes/cupcakes/` | cup cakes, wedding cup cakes | cupcake order |
| Brownies | `/cakes/brownies/` | brownies *(proposed)* | brownie order |
| Cookies | `/cakes/cookies/` | cookies *(proposed)* | cookie order |
| Normal cakes | `/cakes/normal-cakes/` | ribbon cake, butter cake *(proposed)* | normal cake |

- Wedding & engagement covers wedding, engagement ("Mr & Mrs to be") and **homecoming** cakes. The two-tier rose cake is a real homecoming cake, not a display structure.
- Anniversary & love covers anniversary cakes and other love cakes (red hearts, couple portraits).
- Slab cakes, Bento, Brownies and Cookies (Brownies and Cookies added by the owner on 2026-12-12) have no photos yet, so they get no page or link until they do.
- **Only cakes with an edited cutout are on the site** (owner, 2026-12-12), on the cake cards and in the Gallery. A cake without a cutout comes back once its cutout is made. Normal cakes stay, with "Slice photo coming" until their photo. Anniversary & love has no cutout yet, so it has no page for now.
- Theme covers hobby and job themes: gym, chef, makeup, tuxedo, guitar, "Best Dad".
- Normal cakes (the owner's name for plain cakes, 2026-12-12) have no icing and no decoration. Each flavour is sold as a normal cake, and each needs a slice photo.
- The cigarette-theme cake stays off the site (T02 decision), even though it is in the catalogue.
- Keywords marked *(proposed)* are not on the owner's list yet. The owner confirms them in T13.

## Flavours, icing and sizes
- **Flavours:** Chocolate, Butter, Chocolate ganache, Ribbon, Marble. Any design can be made in any flavour, and all of them are also sold as normal cakes. (Owner, 2026-12-12: Marble added; Sponge and Fresh fruit removed.)
- **Icing:** Buttercream, Fondant topper, Ganache, No icing. Owner, 2026-12-12: "Fondant" is called "Fondant topper"; Light icing is not a real kind of cake, so it became "No icing", which lets a customer filter for cakes without icing (the normal cakes). Ganache (a glossy chocolate coating, as on the "Happy Birthday DAD" cake) was added on 2026-12-12. Each cake design is tagged with its icing by the owner (T13), because a fondant design differs from a buttercream one.
- **Sizes:** 500g, 750g, 1kg, 1.5kg, or bigger on request. Bento is 250g. Cupcakes come in boxes of 12 or 24. Sizes are shown as text, never with a price, and there is no size filter.
- **Sizes per design** (owner, 2026-12-12): the size depends on the design, and some tall cakes cannot be made as 500g. Such a cake lists only the sizes it can be made in, on its card and in the order sheet.
- Never say "healthy" (it would be a health claim). Describe what is true instead, such as "no icing".
- Not offered yet (owner to decide later): red velvet, black forest, coffee, love cake, rich cake and other ideas from the 2026-12-11 list. A new item goes on the site only after the owner has made it and photographed it.

## Target keywords
Owner's list, as given:
- birthday cake near me
- cake near me
- cake sri lanka
- cake nugegoda
- cake maharagama
- cake delivery
- wedding cup cakes
- cup cakes
- wedding cake
- custom design cake
- homemade cake

Keyword per page (title + h1 use the main one; the rest go in description and body):
- Home: **cake nugegoda**; also cake near me, cake maharagama, cake delivery
- `/cakes/`: cake sri lanka
- Category pages: their main keyword (see Cake categories)
- Flavours: chocolate cake, butter cake, ribbon cake *(proposed, owner confirms in T15)*
- Gallery: homemade cake
- Contact (with the About block): cake delivery; also cake maharagama, homemade cake

## WhatsApp number
0758573043. Links use `94758573043`; the site shows `+94 75 857 3043`.

## Reviews
None yet. Build a reviews section that stays hidden until the owner adds real reviews. No review schema without real reviews.

## Reference sites (liked / disliked)
- Liked: https://www.cakefactory.lk (owner: "hodai wage" — looks good; no specifics given)
- Disliked: none given

## Design direction v2 (2026-12-11)
- Owner feedback on combo 04: "too much white", and the WhatsApp button "does not look modern, too dark".
- Theme v2 (see `docs/DESIGN.md`): lavender page, white rounded cards, cake cutouts on white tiles, plum rounded hero and footer panels, a pink pill WhatsApp button with the WhatsApp logo, and a pill nav. WhatsApp green was tried and turned down.
- Photos: the owner edits raw order photos into cutouts with the prompt in `docs/PHOTOS.md`. Gallery keeps the original photos.
- Prototype: the Claude Design canvas "Mi Cakes website design", https://claude.ai/artifact/HpEygFR7UECVwLVXPoszJT (private to the owner's account).

## Design direction (D2 pick, superseded by v2)
- Owner picked **combo 04** (`mockups/combos/04.html`): deep plum theme (Young Serif headings + Raleway body, `#43215A` / `#7B449C` / `#F6BAD8`), photo-strip hero of real order photos, 3-step "How ordering works", category filter chips, swipe row of cakes on mobile, chat-bubble reviews. D3 turns this into `docs/DESIGN.md`.

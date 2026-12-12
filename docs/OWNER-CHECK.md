# Owner check list

The owner checks the whole site at the end (owner, 2026-12-12), not after each task. Every task that made a
choice for the owner adds it here. Strike an item out once the owner has confirmed or changed it.

## T13 Cake data v2 (Claude judged these from the photos)
- **Icing:** Fondant = makeup theme cake only. Ganache = Oreo strawberry, square chocolate truffle, plain
  chocolate ganache. Light icing = the other 5 plain cakes. Every other cake = Buttercream. Check the tuxedo cake
  (fondant?).
- **Categories:** Kids = teddy bear, unicorn, alphabet blocks. Theme = makeup, tuxedo, gym, chef, cartoon drip,
  Best Dad, Best Husband Best Dad. Love & anniversary = two-tier rose (now "homecoming cake"), ring topper,
  Mr & Mrs, peach rose, 25th, red heart, couple portrait. Vintage heart and the "lovely wife" heart cake are in
  Birthday.
- **Keywords** still *(proposed)* in the PRD: kids birthday cake, anniversary cake, bento cake; Plain cakes page
  uses "butter cake".
- **Bento** has no photos, so it has no page or link yet.
- **Plain cakes:** only chocolate ganache has a photo (it has a piped border: does it count as plain?). The other
  5 show "Slice photo coming" until T15.
- **Cutouts not used yet** (real photo is HEIC only): "Happy Birthday DAD" chocolate cake, peach macaron drip
  cake, single yellow rose cupcake. Send a JPG to add them.

## T14 Cakes page filters
- ~~**/cakes/ shows every cake**, also the ones without an edited cutout.~~ Owner, 2026-12-12: only cakes with a
  cutout, everywhere (Gallery too). Normal cakes stay with "Slice photo coming".
- **Page intro** changed to "Filter by kind, flavour or icing to see cakes we have made. …".
- **Empty state** copy: "Nothing matches that yet" + WhatsApp button, "Plan a custom cake" and "Clear filters".

## T15 Flavours page (owner input asked at the end, owner 2026-12-12)
- **Send: a description for each flavour** (Chocolate, Butter, Chocolate ganache, Ribbon, Marble).
  They show "Description coming" now. Your words go in `src/data/flavours.ts` unchanged.
- **Send: one line for Buttercream and Fondant** (also "Description coming"). Ganache ("A glossy chocolate
  coating.") uses the PRD wording: OK? (Light icing became No icing, see Names below.)
- **Send: a slice photo per flavour.** Only Chocolate ganache has a photo, and it is the whole plain cake, not a
  slice. The other 5 show "Slice photo coming".
- **Keywords** still *(proposed)*: title "Chocolate Cake & Butter Cake Flavours, Nugegoda", h1 "Chocolate cake,
  butter cake, ribbon cake and more".
- **Copy written by Claude:** intro "Any design can be made in any of these flavours, and each one is also sold as
  a plain cake. …"; size pills "Bigger on request", "Bento 250g", "Cupcakes, box of 12 or 24".

## Menu change (owner, 2026-12-12)
- **Done as asked:** Sponge and Fresh fruit removed; Marble added as a flavour (with a plain marble cake that shows
  "Slice photo coming"); Love & anniversary split into **Wedding & Engagement** (`/cakes/wedding-cakes/`) and
  **Anniversary & Love** (`/cakes/anniversary-cakes/`); **Slab cakes** added.
- **Claude judged these, please check:**
  - Marble is a **flavour**, and Slab cakes is a **category** (like Bento). Slab has no photos, so it has no page
    or link yet. Send slab cake photos to show it. Which sizes do slab cakes come in?
  - Wedding & Engagement has only the ring topper cake now. Anniversary & Love has no cake with a cutout, so its
    page is hidden until one is made.
  - **Sizes per design:** the site can now limit sizes per cake, but the tall cakes Claude had limited (two-tier
    homecoming, teal ombre, orange heart) were removed with the other cakes without a cutout. Every cake on the
    site offers all sizes. Tell us which designs cannot be made in a small size.
  - Copy for the two new pages (titles, h1, intro) was written by Claude. Keyword "wedding cake" is from the
    owner's list; "slab cake" is *(proposed)*.
  - Custom cake occasions are now Birthday, Kids birthday, Wedding or engagement, Anniversary, Other.

## Names (owner, 2026-12-12)
- **Done as asked:** Plain Cakes is now **Normal Cakes** (`/cakes/normal-cakes/`, cards "Normal butter cake" and so on,
  WhatsApp "... normal butter cake"). Icing "Fondant" is now **Fondant topper**. "Light icing" is now **No icing**,
  so a customer can pick cakes without icing.
- **Claude judged these, please check:**
  - The normal chocolate ganache cake keeps **Ganache** (it has the ganache coating); the other 4 are No icing.
  - No icing line on the Flavours page: "Just the cake, with no icing on top."
  - Normal cakes page: title "Normal Butter Cake, Ribbon Cake & More, Nugegoda", h1 "Normal butter cake, ribbon cake
    and more", description says "No icing or decoration".

## Cutout cakes only (owner, 2026-12-12)
- 29 cakes without an edited cutout were removed from the site, Gallery included. The site now has 26 cutout cakes
  plus the 5 normal cakes. Their rows and photos are in git history: send a cutout and the cake comes back.
- Removed: crown-birthday-cake, teal-ombre-birthday-cake, square-rose-birthday-cake, square-cream-flower-birthday-cake, coral-pearl-birthday-cake, orange-heart-birthday-cake, red-heart-birthday-cake, square-pink-rose-wreath-cake, square-yellow-flower-birthday-cake, chocolate-buttercream-birthday-cake, pastel-rose-birthday-cake, square-chocolate-flake-birthday-cake, vintage-heart-custom-cake, best-dad-custom-cake, two-tier-rose-homecoming-cake, mr-and-mrs-to-be-wedding-cake, peach-rose-anniversary-cake, silhouette-25th-anniversary-cake, red-heart-anniversary-cake, couple-portrait-custom-cake, green-white-rose-cupcakes, yellow-rose-cupcakes-bulk-order, green-birthday-cake-and-cupcakes, pink-butterfly-candle-birthday-cake, yellow-bow-birthday-cake, purple-black-rose-birthday-cake, heart-and-roses-custom-cake, makeup-theme-custom-cake, pastel-rose-cupcakes.

## Brownies and Cookies (owner, 2026-12-12)
- **Done as asked:** two new categories, Brownies (`/cakes/brownies/`) and Cookies (`/cakes/cookies/`). There are no
  photos yet, so they have no page or link. Send a cutout and they show.
- **Still needed before they show:**
  - **Sizes:** how are brownies and cookies sold (for example a box of 6 or 12)? Until you say, they would offer the
    cake sizes (500g, 750g …), which is wrong.
  - Are brownies only chocolate? Any flavours?
- **Copy written by Claude, please check:** Brownies h1 "Chocolate brownies, made to order"; Cookies h1 "Homemade
  cookies, made to order"; keywords "brownies" and "cookies" are *(proposed)*.

## Footer (owner asked for a full footer, 2026-12-12)
- **Claude's layout, please check:** logo + name + tagline with the WhatsApp button; columns Pages, Cakes (only
  categories that have a page) and Ordering; "© <year> Mi Cakes. Made to order in Nugegoda."
- **Copy by Claude:** "Pickup in Nugegoda is also possible", "Made to order in Nugegoda."
- **Send if you want them in the footer:** Facebook / Instagram / TikTok links (none are on the site yet), and
  opening hours (T08).

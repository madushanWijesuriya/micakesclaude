# SEO Checklist

The reviewer cites items by number (e.g. "SEO #4"). Every page must pass all items.

1. Unique `<title>` (≤60 chars, keyword + city) and meta description (≤155 chars).
2. Exactly one `<h1>` per page, containing the page's target keyword.
3. Image file names are keyword-based (`chocolate-birthday-cake-colombo.webp`, not `IMG_2034.jpg`); every `<img>` has meaningful alt text.
4. `Bakery` (LocalBusiness) JSON-LD with name, address, phone identical everywhere (NAP consistency).
5. `BreadcrumbList` JSON-LD on every page except Home.
6. Canonical URL on every page.
7. Open Graph + Twitter card tags (title, description, image) so WhatsApp/Facebook shares show a preview.
8. `sitemap.xml` and `robots.txt` present and current.
9. No broken internal links.
10. **No price text anywhere** — no `Rs`, `LKR`, `රු`, or digits next to a currency. Any visible price is BLOCKING.
11. Images use Astro `<Image>` (WebP/AVIF, lazy-loaded, width/height set).
12. Lighthouse: SEO ≥95, Performance ≥90, Accessibility ≥95.

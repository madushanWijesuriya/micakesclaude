# Mi Cakes website

## Project
Cake catalogue site for Mi Cakes. Customers browse cakes and order via WhatsApp.

## Stack
Astro + Tailwind (static), Vitest, Playwright, Lighthouse CI, GitHub Actions. Set up in task T00.

## Commands
- `npm run dev` — local site
- `npm run qa:fast` — lint + unit + SEO tests (Claude runs this)
- `npm run qa:full` — Playwright + Lighthouse (owner or CI only, never Claude)

## Rules
- NO prices anywhere on the site. Price is quoted on WhatsApp per order.
- Every cake/category CTA: "Order / Ask price on WhatsApp", pre-filled message naming the cake.
- Schema: `Bakery` (LocalBusiness) + image/gallery + reviews. No `Product` offers.
- Lighthouse: SEO ≥95, Perf ≥90, A11y ≥95.
- Never decide prices, menu or brand — ask the owner.
- One commit per task, conventional message, no Claude co-author line.

## Docs
- `docs/PRD.md` — what to build
- `docs/TASKS.md` — task queue
- `docs/SEO-CHECKLIST.md` — SEO rules (reviewer cites by number)
- `docs/DESIGN.md` — design system (follow it for all UI)
- `docs/PHOTOS.md` — photo edit prompt + cutout pipeline

## Workflow
Use `/next-task`. One task per session; owner runs `/clear` between tasks.

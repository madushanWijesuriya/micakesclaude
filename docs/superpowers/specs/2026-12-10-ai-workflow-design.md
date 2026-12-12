# AI Development Workflow — Design (short)

Date: 2026-12-10
Status: Draft — awaiting approval

## Intent
A simple, token-efficient Claude Code workflow for building the cake business website.
This project is also the trial run of the workflow itself: if it works, it gets promoted to `~/.claude` for reuse.

## Goals
- One repeatable loop per task: pick → implement (TDD) → review (code + SEO) → verify in browser → tick.
- Low token use: small context, one task per session, few agents.
- SEO enforced on every task, not bolted on at the end.

## Non-goals
- Multi-agent "team" orchestration (PO / designer / dev agents).
- GitHub Issues / project boards.
- Reusability across projects (later, only if the trial works).

## Anti-goals
- Workflow heavier than the site it builds.
- Claude making business decisions (prices, menu, brand) — those come from the owner via PRD.

## Product decisions (owner)
- The site is a **cake catalogue**: browse cakes by category, then order via WhatsApp.
- **No prices anywhere on the site.** Price is quoted per order on WhatsApp (keeps pricing private from competitors).
- Primary CTA on every cake/category: "Order / Ask price on WhatsApp" with a pre-filled message naming the cake.
- SEO schema: `Bakery` (LocalBusiness) + image/gallery schema + reviews. No `Product` offers (needs price).

## Approaches considered
| | Approach | Trade-off | Picked |
|---|---|---|---|
| A | Minimal custom: 3 docs + 1 reviewer agent + `/next-task` command | ~1h setup; fully visible and tweakable | ✅ |
| B | Superpowers skills only (brainstorm → plan → subagent-driven-dev) | Zero setup; more tokens, no SEO hook, not "our" workflow to test | |
| C | GitHub Issues per task, branch + PR each | Closest to a real team; too much overhead for a trial | |

Picked **A** by the owner: simplest thing that can be tested and changed.

## Design

### Files
```
cake-website/
├─ CLAUDE.md                     # <30 lines: stack, commands, rules, pointers to docs
├─ docs/
│  ├─ PRD.md                     # what to build (owner-approved), pages, keywords, non-goals
│  ├─ TASKS.md                   # ordered checklist, 1 task = 1 vertical slice = 1 commit/PR
│  ├─ SEO-CHECKLIST.md           # per-page SEO rules the reviewer enforces
│  └─ DESIGN.md                  # locked design system from the design phase
└─ .claude/
   ├─ agents/reviewer.md         # Opus, read-only tools (Read, Grep, Glob, Bash for build/lint)
   └─ commands/next-task.md      # the loop
```

### Phase order
1. **Design phase (once)**
   - D1 Inputs: logo, 10–15 photos, 2–3 reference sites the owner likes/dislikes; extract brand colours from logo.
   - D2 `frontend-design` skill makes 2–3 throwaway homepage mockups (HTML); owner picks or mixes.
   - D3 Lock the choice in `docs/DESIGN.md` (colours, fonts, spacing, card/button styles, image ratios, mobile rules) + Tailwind tokens.
   - D4 Every later task follows `DESIGN.md`; reviewer checks it.
2. **T00 QA setup** (below), then page tasks T01…

### QA automation (tools, not LLM — no token cost)
| Layer | Tool | Checks | When |
|---|---|---|---|
| Build/lint | `astro check`, ESLint | types, imports | every task (`qa:fast`) |
| Unit | Vitest | WhatsApp message builder, small helpers | every task (`qa:fast`) |
| SEO tests | custom | per page: title, meta, single h1, alt text, JSON-LD, sitemap, broken links, **no price text** | every task (`qa:fast`) |
| E2E smoke | Playwright | pages load, nav, WhatsApp link pre-fill, mobile viewport | `qa:full` |
| Lighthouse CI | `@lhci/cli` | SEO ≥95, Perf ≥90, A11y ≥95 — fail below | `qa:full` |

- Claude runs only `npm run qa:fast`. `qa:full` is run by the owner or GitHub Actions on push.
- Visual regression: deferred to Phase 2.
- Owner still does the final visual check; Claude does not drive a browser.

### TASKS.md format
```
- [ ] T03 Birthday cakes page — acceptance: route /birthday-cakes, ≥6 images, WhatsApp CTA per cake, no prices, qa:fast green
```

### `/next-task` loop
1. Read `CLAUDE.md` + first unchecked task in `TASKS.md` (nothing else up front).
2. Implement test-first; run `npm run qa:fast`.
3. Call `reviewer` agent on the diff + qa summary (code quality + `SEO-CHECKLIST.md` + `DESIGN.md`).
4. Fix blocking findings (max 2 rounds, then stop and report).
5. Show how to verify in browser; owner confirms.
6. Tick task, commit (no Claude attribution). Owner runs `/clear` before the next task.

### Reviewer agent
- Model: Opus. Tools: read-only + Bash (build/lint only). Never edits.
- Output: blocking / non-blocking list, ≤10 items.

## Left to the builder
- Exact wording of agent/command prompts.
- SEO checklist content (from the earlier SEO list in conversation).
- PRD content — produced in the next step with the owner, not part of this workflow setup.

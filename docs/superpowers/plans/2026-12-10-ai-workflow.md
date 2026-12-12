# AI Development Workflow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Set up the project-local Claude Code workflow (docs + reviewer agent + `/next-task` command) so the cake catalogue site can be built task by task.

**Architecture:** Plain markdown files drive everything. `TASKS.md` is the queue, `/next-task` is the loop, `reviewer` is the only sub-agent. This plan builds the workflow only; the Astro project and QA tooling are built later *through* the workflow as task T00.

**Tech Stack:** Claude Code (`.claude/agents`, `.claude/commands`), git, markdown. (Site stack for later tasks: Astro + Tailwind, Vitest, Playwright, Lighthouse CI, GitHub Actions.)

**Spec:** `docs/superpowers/specs/2026-12-10-ai-workflow-design.md`

## Global Constraints
- Project root: `C:\Users\Dell\Desktop\Projects\cake-website` (own git repo, branch `main`).
- `CLAUDE.md` < 30 lines.
- **No prices anywhere on the site.** Every cake/category CTA = "Order / Ask price on WhatsApp" with pre-filled message naming the cake.
- SEO schema: `Bakery` (LocalBusiness) + image/gallery + reviews; no `Product` offers.
- Lighthouse thresholds: SEO ≥95, Perf ≥90, A11y ≥95.
- Claude runs only `npm run qa:fast`; `qa:full` is run by the owner or CI.
- Reviewer: model `opus`, read-only (Read, Grep, Glob, Bash for build/lint/test only), never edits, ≤10 findings split blocking / non-blocking.
- Fix rounds after review: max 2, then stop and report.
- Commits: one per task, conventional message, **no Claude co-author line**.
- Claude never decides prices, menu, or brand; it asks the owner.
- Claude does not drive a browser; owner does the final visual check.

## Review Focus
1. `/next-task` when every task is ticked → reports "all tasks done", does not invent tasks.
2. `/next-task` before T00 exists (no `qa:fast` script in `package.json` or no `package.json`) → skips QA with a one-line note, does not fail.
3. Task needing owner input (D1 inputs, D2 mockup pick, PRD keywords) → stops and asks; never fills with guesses.
4. Reviewer still has blocking findings after 2 fix rounds → task stays unticked, no commit, report to owner.
5. Uncommitted changes when `/next-task` starts → stop and ask the owner before touching anything.

Each line is pinned by a rule + grep check in Task 4.

---

### Task 1: Repo init + CLAUDE.md

**Files:**
- Create: `CLAUDE.md`, `.gitignore`

**Interfaces:**
- Produces: `CLAUDE.md` pointing to `docs/PRD.md`, `docs/TASKS.md`, `docs/SEO-CHECKLIST.md`, `docs/DESIGN.md`; command names `npm run dev`, `npm run qa:fast`, `npm run qa:full` (scripts created later in T00).

- [ ] **Step 1:** `git init -b main` in project root.
- [ ] **Step 2:** Write `.gitignore` (`node_modules/`, `dist/`, `.astro/`, `.lighthouseci/`, `playwright-report/`, `test-results/`, `.env*`).
- [ ] **Step 3:** Write `CLAUDE.md` with sections: *Project* (one line: cake catalogue site, orders via WhatsApp), *Stack*, *Commands*, *Rules* (copy the Global Constraints lines on prices, CTA, QA, commits, owner decisions), *Docs* (the 4 pointers), *Workflow* ("use `/next-task`; one task per session; owner runs `/clear` between tasks").
- [ ] **Step 4: Verify**
  Run: `wc -l CLAUDE.md` → Expected: < 30
  Run: `grep -c "docs/" CLAUDE.md` → Expected: ≥ 4
- [ ] **Step 5: Commit** `chore: init repo and CLAUDE.md`

---

### Task 2: Project docs (PRD template, SEO checklist, DESIGN stub, TASKS queue)

**Files:**
- Create: `docs/PRD.md`, `docs/SEO-CHECKLIST.md`, `docs/DESIGN.md`, `docs/TASKS.md`

**Interfaces:**
- Consumes: pointers from `CLAUDE.md` (Task 1).
- Produces: `TASKS.md` line format `- [ ] <ID> <title> — acceptance: <criteria>`; IDs `D1`–`D4`, `T00`, `P0` (`/next-task` in Task 4 parses this). `SEO-CHECKLIST.md` numbered items the reviewer cites by number.

- [ ] **Step 1: `docs/PRD.md`** — filled sections: Purpose, Product decisions (catalogue, no prices, WhatsApp CTA, schema), User journey (link → browse → WhatsApp, ≤3 clicks, mobile-first), MVP pages (Home, category pages, Gallery, About, Contact), Non-goals (payments, admin, prices). Sections marked `<!-- OWNER -->` left empty: Business name, City/delivery areas, Cake categories, Target keywords, WhatsApp number.
- [ ] **Step 2: `docs/SEO-CHECKLIST.md`** — numbered items: unique `<title>` + meta description; one `<h1>`; keyword-based image file names + alt text; `Bakery` JSON-LD with consistent NAP; `BreadcrumbList`; canonical URL; Open Graph tags; `sitemap.xml` + `robots.txt`; no broken internal links; **no price text (`Rs`, `LKR`, digits with currency)**; images via Astro `<Image>` (WebP/AVIF, lazy); Lighthouse thresholds from Global Constraints.
- [ ] **Step 3: `docs/DESIGN.md`** — headings only (Colours, Typography, Spacing, Components, Image ratios, Mobile rules) + line "Filled in task D3. Until then, no UI tasks."
- [ ] **Step 4: `docs/TASKS.md`** — seed:
  - `D1` Collect inputs — acceptance: logo, 10–15 photos in `assets/raw/`, 2–3 reference sites noted in PRD, brand colours extracted (**owner input**)
  - `D2` 2–3 throwaway homepage mockups via `frontend-design` in `mockups/` — acceptance: owner picks/mixes (**owner input**)
  - `D3` Lock design — acceptance: `DESIGN.md` filled, owner approves
  - `D4` Add `DESIGN.md` conformance to reviewer prompt — acceptance: reviewer cites DESIGN.md
  - `T00` Scaffold Astro + Tailwind (DESIGN tokens) + QA — acceptance: `qa:fast` = astro check + ESLint + Vitest + SEO tests (incl. no-price test); `qa:full` = Playwright smoke + Lighthouse CI at thresholds; GitHub Actions runs `qa:full` on push
  - `P0` Fill PRD owner sections and split pages into T01… — acceptance: owner approves page task list (**owner input**)
- [ ] **Step 5: Verify**
  Run: `grep -c "^- \[ \]" docs/TASKS.md` → Expected: 6
  Run: `grep -ci "price" docs/SEO-CHECKLIST.md` → Expected: ≥ 1
- [ ] **Step 6: Commit** `docs: add PRD template, SEO checklist, design stub, task queue`

---

### Task 3: Reviewer agent

**Files:**
- Create: `.claude/agents/reviewer.md`

**Interfaces:**
- Consumes: `docs/SEO-CHECKLIST.md` item numbers, `docs/DESIGN.md`.
- Produces: agent name `reviewer`; output format the command relies on:
  ```
  BLOCKING:
  - [file:line] issue (SEO #n | DESIGN | CODE)
  NON-BLOCKING:
  - ...
  VERDICT: PASS | FAIL
  ```
  `FAIL` iff any BLOCKING item.

- [ ] **Step 1:** Frontmatter: `name: reviewer`, `description` (reviews a task diff for code quality, SEO checklist, DESIGN.md conformance; read-only), `model: opus`, `tools: Read, Grep, Glob, Bash`.
- [ ] **Step 2:** Body rules: input = task ID + `git diff` + qa:fast summary; check against `SEO-CHECKLIST.md` and `DESIGN.md` (skip DESIGN if still a stub); Bash only for `git diff`, `npm run qa:fast`, lint — never edits, installs, or commits; ≤10 findings; any visible price = BLOCKING; output exactly the format above.
- [ ] **Step 3: Verify**
  Run: `grep -E "^model: opus|^tools: Read, Grep, Glob, Bash" .claude/agents/reviewer.md | wc -l` → Expected: 2
  Run: `grep -c "VERDICT" .claude/agents/reviewer.md` → Expected: ≥ 1
- [ ] **Step 4: Commit** `chore: add reviewer agent`

---

### Task 4: `/next-task` command

**Files:**
- Create: `.claude/commands/next-task.md`

**Interfaces:**
- Consumes: `TASKS.md` format (Task 2), `reviewer` output format (Task 3), `npm run qa:fast` (from T00, may not exist yet).

- [ ] **Step 1:** Frontmatter: `description: Pick the next unchecked task from docs/TASKS.md and run the build → QA → review → commit loop`.
- [ ] **Step 2:** Body — ordered steps, matching spec loop:
  0. `git status --porcelain` non-empty → stop, ask owner. *(Review Focus 5)*
  1. Read `CLAUDE.md` + first `- [ ]` line of `TASKS.md` only. None left → report "all tasks done", stop. *(Review Focus 1)*
  2. Task marked owner input or acceptance needs owner decision → ask the specific questions, stop until answered. *(Review Focus 3)*
  3. Implement test-first (TDD) when the task has code.
  4. If `package.json` has `qa:fast` → run it, fix failures; else note "qa:fast not set up yet (before T00)" and continue. *(Review Focus 2)*
  5. Invoke `reviewer` with task ID, diff, qa summary. `FAIL` → fix, re-review; after 2 rounds still `FAIL` → stop, report, no tick, no commit. *(Review Focus 4)*
  6. Tell owner exactly what to check in the browser (URL + what to look at); wait for OK.
  7. Tick the task in `TASKS.md`, commit `<type>: <ID> <title>`, no co-author line. Remind owner to `/clear`.
- [ ] **Step 3: Verify** each Review Focus rule is present
  Run: `grep -ciE "porcelain|all tasks done|owner|qa:fast not set up|2 rounds" .claude/commands/next-task.md` → Expected: ≥ 5
  Run: `grep -ci "co-author" .claude/commands/next-task.md` → Expected: ≥ 1
- [ ] **Step 4: Commit** `chore: add /next-task command`

---

### Task 5: Smoke test the loop (owner-run)

- [ ] **Step 1:** Owner opens a fresh Claude Code session in the project root and runs `/next-task`.
  Expected: picks `D1`, asks for logo, photos, reference sites; makes no file changes.
- [ ] **Step 2:** Owner runs `/agents` → Expected: `reviewer` listed (project scope, opus).
- [ ] **Step 3:** If either fails, fix the command/agent file and commit `fix: <what>`.

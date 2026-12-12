---
description: Pick the next unchecked task from docs/TASKS.md and run the build → QA → review → commit loop
model: sonnet
---

Run exactly one task from `docs/TASKS.md`, following these steps in order. Talk to the owner in Singlish (romanized Sinhala, English letters only).

0. **Clean tree check.** Run `git status --porcelain`. If it prints anything, stop and ask the owner what to do with those changes. Touch nothing.

1. **Pick the task.** Read `CLAUDE.md` and the first `- [ ]` line in `docs/TASKS.md` — nothing else up front. If there is no unchecked line, report "all tasks done" and stop. Never invent new tasks.

2. **Owner input.** If the task is marked `(owner input)`, or its acceptance needs a business decision (prices, menu, brand, keywords, photos), ask the owner only for what you need before the work can start, and stop until they answer. Never fill these with guesses. Picks and approvals of finished work (e.g. choosing a mockup) happen at step 6, after you build it.

3. **Implement.** Read only the docs and files the task needs. When the task has code, work test-first (write the failing test, watch it fail, then implement).

4. **QA.** If `package.json` has a `qa:fast` script, run `npm run qa:fast` and fix failures. If not, note "qa:fast not set up yet (before T00)" and continue. Never run `qa:full`.

5. **Review.** Invoke the `reviewer` agent with the task ID, its acceptance line, the `git diff`, and the qa:fast summary (not full logs).
   - `VERDICT: FAIL` → fix the BLOCKING items and review again.
   - Still FAIL after 2 rounds → stop. Report the remaining BLOCKING items. Do not tick the task, do not commit.

6. **Owner check.** Tell the owner exactly what to look at (URL or file, and what should be visible). Wait for their OK.

7. **Finish.** Tick the task in `docs/TASKS.md` (`- [x]`), then commit with message `<type>: <ID> <title>`. No co-author line, no Claude attribution. Remind the owner to run `/clear` before the next `/next-task`.

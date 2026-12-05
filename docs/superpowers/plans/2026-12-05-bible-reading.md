# Bible Reading Tracker Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Arabic RTL tool that plans and tracks reading attempts through chosen Bible books over N days.

**Architecture:** `public/bible.js` (ES module: book data + pure schedule math, testable with `bun test`) imported by `src/pages/tools/bible-reading.astro` (UI, localStorage state, `cloud.js` sync). Registered in `src/data/tools.ts` so dashboard/manifest/SW pick it up.

**Tech Stack:** Astro page, vanilla JS module, Lucide UMD, Firebase via `/cloud.js`, Bun test.

**Spec:** `docs/superpowers/specs/2026-12-05-bible-reading-design.md`

## Global Constraints
- Van Dyck 66 books, Arabic names; OT = first 39.
- `<html lang="ar" dir="rtl" class="dark">`, `/style.css` tokens, `.stp-nav-back` link "← الأدوات".
- localStorage key `bible-v1`, sync `tool: 'bible'`.
- Tool id `bible`, file `tools/bible-reading.html`, `mobile: true`, manifest `manifest-bible.webmanifest`, icon `tool-bible.svg` (Lucide `book-open`), accent `#0d9488` → `#0f766e`.

## Review Focus
- Fewer chapters than days (Jonah in 7 days): some days empty; never crash, never split a chapter.
- Today before start date / after end date: show "starts on…" / only missed list.
- Editing books/dates keeps read marks (keyed `b:c`).
- Two devices offline: merge by plan id, newest `upd` wins.
- Dates across DST: day index computed from `YYYY-MM-DD` via UTC.

---

### Task 1: Book data + schedule

**Files:** Create `public/bible.js`, Test `tests/bible.test.js`

**Interfaces — Produces:**
- `BOOKS: {name: string, v: number[]}[]` (66, `v[i]` = verses in chapter i+1)
- `OT = 39`
- `schedule(books: number[], days: number) => {b, c}[][]` — `days` arrays; chapter goes to day `floor((before + v/2) / total * days)`
- `dayIndex(start: 'YYYY-MM-DD', today: 'YYYY-MM-DD') => number`

- [ ] Test: book count 66, chapters 1189, verses 31102, OT chapters 929; `schedule([31],7)` (Jonah) has 7 days, 4 chapters total, order preserved; `schedule(all,30)` every chapter exactly once, max/min day verse ratio < 1.6; `dayIndex('2026-03-28','2026-03-30') === 2`.
- [ ] Run `bun test tests/bible.test.js` → fail, implement, pass, commit.

### Task 2: Page + registration

**Files:** Create `src/pages/tools/bible-reading.astro`, `public/icons/tool-bible.svg` (+192/512 PNG via resvg); Modify `src/data/tools.ts`, `src/pages/sw.js.ts` (precache `./bible.js`).

- State `{plans:[{id,books,days,start,failed,read:{'b:c':ts},created,upd}], gone:{}, cur}`; done = every chapter read.
- Views: `#today` (current plan: progress, today's chapters as tap-to-tick chips grouped by book, "اللي فاتك", "mark all" per group) and `#plans` (list with status + menu).
- Plan dialog (new/edit): scope chips (كله/قديم/جديد) + book grid, days (chips 7/30/90/365 + input), start date; live summary line.
- Menu: الخطة كلها (full schedule dialog), تعديل, فاشلة/رجّعها, ابدأها من جديد, امسح (undo toast).
- [ ] `bun run build` passes; `dist/tools/bible-reading.html` and `dist/manifest-bible.webmanifest` exist; manual check in `bun dev`; commit.

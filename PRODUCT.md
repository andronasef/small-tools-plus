# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
One person: Andrew, self-employed, no fixed job. Uses the tools on phone and laptop equally. Timezone Africa/Cairo.

## Product Purpose
Small Tools Plus is a collection of single-file personal web tools. The flagship is **Work System**: it makes Andrew behave like an employee of himself — a fixed daily target, days off earned by working, and life rewards bought with points. Success = he plans each day, works the plan, and doesn't sink hours into one task.

## Positioning
Not a generic to-do or timer. The mechanism is **credited time**: each task's time counts only up to estimate + 20%; past that, only the estimate counts. Work days are judged by credited hours, every 5 work days earn 2 days off (accumulating), and points buy rewards Andrew defines himself (size 1–10).

## Operating Context
- Evening/morning: plan the next day (most important moment, per Andrew).
- During the day: one running timer at a time, live warnings near the estimate and at the overrun limit.
- Occasionally: take a day off, redeem a reward, look back at history.

## Capabilities and Constraints
- Static files on GitHub Pages (small.andronasef.com), no build step, no server. Each tool is one `.html` file listed as a card in `index.html`.
- Data lives in `localStorage` behind a single `DB` object and syncs across devices via `cloud.js` (Firebase Google sign-in + Firestore, one doc per tool at `users/{uid}/tools/{tool}`). Firestore rules allow only the owner's account.
- Defaults: 5h daily target, 4h threshold for a work day, 20% overrun, 10 pts/credited hour + 20 bonus per work day, 5 work days → 2 days off, leave blocked at balance 0.
- English LTR UI.

## Product Principles
- Planning tomorrow must be fast and pleasant; it is the most important moment.
- The credited-time rule must be visible and understandable, never a surprise.
- Polished, not basic: Andrew explicitly rejected a plain/basic look.
- Derive totals from raw data; never store running balances.

# Bible Reading Tracker — design (short)

**Why:** track reading-through plans ("whole Bible in a month", "NT in 3 months", "Jonah in 7 days"), see what to read today, and keep a list of what was missed.

**Goals**
- Attempts (محاولات): pick scope (whole / OT / NT / any set of books), duration in days, start date.
- Today screen: today's chapters (tick each), "missed" list (earlier days not ticked), overall progress.
- Attempts history with status: active / done (all ticked) / failed (manual).
- Per-attempt menu: full schedule, edit (start, days, books → plan recomputes), mark failed / restore, restart (new attempt, same settings), delete (undo toast).
- Google sign-in sync via `public/cloud.js`, doc `users/{uid}/tools/bible`.

**Non-goals:** verse text, reminders/notifications, deuterocanon.

**Constraints:** Van Dyck 66 books, Arabic RTL UI, dark, offline, `.stp-nav-back` link, Lucide `book-open` icon, `mobile: true`.

**Approaches**
- Split by chapter count: simple but uneven (Ps 119 = 176 verses vs Ps 117 = 2).
- **Split by verse weight, never mid-chapter (picked):** chapter goes to day `floor((before + verses/2) / total * days)`. Balanced, monotonic, one line.
- Split mid-chapter by verse: most even, but awkward to read and track. Rejected.

**Decided**
- Read marks are keyed by chapter (`book:chapter`), not by day, so editing dates/duration never loses progress.
- Sync conflict: merge plans by id, newest edit wins (same as Player).

**Left to builder:** layout details, Arabic copy.

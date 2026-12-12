# StudySprint MVP — Spec

Status: ready-for-agent

## Goal

A tiny flashcard app, built in ~2 hours. Users create decks, add cards
(front = question, back = answer), and study a deck using Leitner boxes.

Stack: Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest.
Deployed on Vercel. No login, no AI, no paid APIs.

## Decisions

| # | Topic | Decision |
|---|-------|----------|
| 1 | Data ownership | One shared global dataset. No login, no owner. Anyone with the URL sees and studies the same decks. Documented in README as a known limitation. |
| 2 | CRUD | Create + delete only. Create deck, add card, delete card, delete deck (cascades to its cards). No editing. |
| 3 | Scheduling | None. A session contains **all** cards in the deck. |
| 4 | Grading | Self-graded: show front → "Show answer" → "I got it" / "I missed it". |
| 5 | Session flow | Order fixed at session start. One pass, no re-queue of missed cards. End with summary (got / missed) and "Study again". |
| 6 | Persistence | Each answer saved immediately via a Server Action (`box`, `last_reviewed_at`). |
| 7 | Supabase access | Server-only (Server Components + Server Actions) with `SUPABASE_SECRET_KEY`. RLS enabled, no policies. |
| 8 | Pages | `/`, `/decks/[id]`, `/decks/[id]/study`. No extras. |

## Domain rules

- **Leitner move**: correct → `min(box + 1, 5)`; wrong → `1`. Boxes are 1..5.
- **Study order**: `box` ascending; ties broken by `last_reviewed_at` ascending,
  with never-reviewed (`null`) cards first; final tiebreak `created_at` ascending
  (keeps the order deterministic).
- **Validation (server-side)**:
  - Deck name: required (non-blank after trim), max 200 characters.
  - Card front and back: each required (non-blank after trim), max 200 characters.
  - Invalid input returns an error message shown next to the form; nothing is written.

## Data model

```sql
decks (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 1 and 200),
  created_at  timestamptz not null default now()
)

cards (
  id               uuid primary key default gen_random_uuid(),
  deck_id          uuid not null references decks(id) on delete cascade,
  front            text not null check (char_length(front) between 1 and 200),
  back             text not null check (char_length(back)  between 1 and 200),
  box              int  not null default 1 check (box between 1 and 5),
  last_reviewed_at timestamptz,
  created_at       timestamptz not null default now()
)
```

RLS enabled on both tables with no policies (publishable key gets nothing).

## Pages

- **`/`**: list of decks (name, link), create-deck form, delete button per deck.
- **`/decks/[id]`**: deck name, list of cards (front, back, box number),
  add-card form, delete button per card, "Study" button. 404 if deck not found.
- **`/decks/[id]/study`**: one card at a time in study order: front → "Show answer"
  → back + "I got it" / "I missed it". After the last card: summary
  ("Got N, missed M") with "Study again" and "Back to deck". Empty deck shows
  "No cards yet" with a link back.

## Security

- `SUPABASE_SECRET_KEY` and `SUPABASE_URL` read from `process.env` in server-only
  code (`import "server-only"`). Never in client components, never logged.
- `.env*` is gitignored. A `.env.example` with empty values is committed.

## Testing

- Vitest unit tests written **first** for: `nextBox`, `sortForStudy`,
  `validateDeckName`, `validateCard`.
- Manual smoke test of each page before deploy.

## Out of scope

Login / per-user data, editing decks or cards, time-based scheduling / due dates,
typed answers, re-queuing missed cards, stats / progress bars, reset progress,
import/export, AI.

## Tickets

Vertical slices; each delivers a working, demoable path through schema → server → UI → tests.

1. `01-scaffold.md` — Next.js + Tailwind + Vitest project setup (blocked by: none)
2. `02-decks.md` — Decks table, server-only client, `validateDeckName`, home page (blocked by: 01)
3. `03-cards.md` — Cards table, `validateCard`, deck page (blocked by: 02)
4. `04-study-mode.md` — `nextBox`, `sortForStudy`, study session + summary (blocked by: 03)
5. `05-deploy.md` — Vercel deploy + README, ready-for-human (blocked by: 02)

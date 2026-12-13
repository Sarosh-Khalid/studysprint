# StudySprint

A tiny flashcard app. Create decks, add cards (front = question, back = answer),
and study a deck using Leitner boxes.

**Live:** https://studysprint-pink.vercel.app/

Stack: Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest.
Deployed on Vercel. No login, no AI, no paid APIs.

## Setup

1. Create a [Supabase](https://supabase.com) project.
2. In the Supabase SQL editor, run every file under `supabase/migrations/`
   in filename order. Today that is:
   1. `0001_decks.sql`
   2. `0002_cards.sql`
3. Copy `.env.example` to `.env.local` and fill in:
   - `SUPABASE_URL`: your project URL
   - `SUPABASE_SECRET_KEY`: your project's secret key (server-only)
4. Install and run:

   ```bash
   npm install
   npm run dev
   ```

## Commands

| Command         | What it does                 |
|-----------------|------------------------------|
| `npm run dev`   | Start the dev server         |
| `npm test`      | Run the Vitest unit tests    |
| `npm run lint`  | Run ESLint                   |
| `npm run build` | Production build             |

## Pages

- `/`: list of decks, create a deck, delete a deck (also deletes its cards).
- `/decks/[id]`: cards in the deck with their box number, add or delete
  cards, and a "Study" button.
- `/decks/[id]/study`: one card at a time. "Show answer", then "I got it" or
  "I missed it". Ends with a summary ("Got N, missed M") with "Study again"
  and "Back to deck". An empty deck shows "No cards yet".

## Leitner rules

- Every card is in a box from 1 to 5. New cards start in box 1.
- **I got it**: the card moves up one box (max 5).
- **I missed it**: the card goes back to box 1.
- Each answer is saved right away.
- **Study order**: lowest box first. Within a box, cards never reviewed come
  first, then the least recently reviewed. Ties are broken by creation time.
- A session goes through every card in the deck once. Missed cards are not
  re-queued.

## Security

- Supabase is only accessed from server code (Server Components and Server
  Actions) through `lib/supabase.ts`, which imports `server-only`.
- `SUPABASE_SECRET_KEY` comes from `process.env` and never reaches the browser.
- RLS is enabled on both tables with no policies, so the public (publishable)
  key can read or write nothing.
- `.env*` files are gitignored. Only `.env.example` (empty values) is committed.
- Deck names and card fronts and backs are validated on the server: each is
  required and at most 200 characters.

## Deploying (Vercel)

1. Import the repo in Vercel.
2. Set `SUPABASE_URL` and `SUPABASE_SECRET_KEY` as environment variables.
3. Deploy. After that, every push to `main` deploys automatically.

## Known limitations

- **No login.** All data is one shared dataset: anyone with the URL can see,
  add, study and delete every deck and card.
- **No editing.** Decks and cards can only be created and deleted.
- **No time-based scheduling.** There are no due dates: a session includes all
  cards in the deck, whatever their box.

## Out of scope

Login / per-user data, editing decks or cards, time-based scheduling / due
dates, typed answers, re-queuing missed cards, stats / progress bars, resetting
progress, import/export, AI.

# 02: Decks: create, list, delete on the home page

**What to build:** On `/`, a user sees all decks (newest first, each linking to `/decks/[id]`), creates a deck with a name, and deletes a deck. Invalid names show an error beside the form and nothing is written. Empty state: "No decks yet — create one above."

This is the first tracer bullet through every layer: schema → server-only Supabase client → validation → Server Actions → page.

**Blocked by:** 01

**Status:** ready-for-agent

Notes:
- Schema: the `decks` table from `spec.md` (Data model), check constraint on name, RLS enabled with no policies. Ship as the first migration under `supabase/migrations/`.
- Supabase client is server-only (`import "server-only"`), reads `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from `process.env`, and throws a clear error (never printing values) if either is missing.
- Commit `.env.example` with empty `SUPABASE_URL=` and `SUPABASE_SECRET_KEY=`.
- `validateDeckName(name: unknown)` → `{ ok: true, value } | { ok: false, error }`. Pure, no Supabase/React imports. **Tests first.** Remove the placeholder test from 01.
- Server Actions `createDeck` (validates, inserts, revalidates `/`) and `deleteDeck(id)`.
- Packages (ask before installing): `@supabase/supabase-js`, `server-only`.
- Human step: run the migration in the Supabase SQL editor and fill `.env.local`.

- [ ] `validateDeckName` tests cover: empty, whitespace-only, non-string, exactly 200 chars (ok), 201 chars (error), trims surrounding whitespace; all pass.
- [ ] Creating a deck shows it in the list without a manual refresh.
- [ ] Blank or >200-char names show an error and write nothing.
- [ ] Deleting a deck removes it.
- [ ] `decks` table exists in Supabase with its constraint and RLS enabled.
- [ ] Importing the Supabase client from a client component fails the build; the secret key never appears in client bundles or logs.

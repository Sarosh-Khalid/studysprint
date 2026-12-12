# 02 — Database schema + server-only Supabase client

Status: ready-for-agent
Blocked by: 01

## What

Create the `decks` and `cards` tables and a server-only Supabase client.

## Tasks

- `supabase/migrations/0001_init.sql` with the schema from `spec.md` (Data model),
  including check constraints, `on delete cascade`, and
  `alter table ... enable row level security` on both tables (no policies).
- Index on `cards(deck_id)`.
- `src/lib/supabase.ts`: `import "server-only"`; creates a client from
  `process.env.SUPABASE_URL` and `process.env.SUPABASE_SECRET_KEY`; throws a clear
  error (without printing values) if either is missing.
- `.env.example` with `SUPABASE_URL=` and `SUPABASE_SECRET_KEY=` (empty).

## Human step

Run the migration SQL in the Supabase SQL editor and fill `.env.local`.

## Packages (ask before installing)

`@supabase/supabase-js`, `server-only`.

## Acceptance criteria

- [ ] Tables exist in Supabase with constraints and RLS enabled.
- [ ] Importing `src/lib/supabase.ts` from a client component fails the build.
- [ ] Secret key never appears in client bundles or logs.

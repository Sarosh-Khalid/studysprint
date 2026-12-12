-- 0001: decks table (spec.md, Data model).
-- Access is server-only via SUPABASE_SECRET_KEY; RLS is enabled with no
-- policies so the publishable key can read or write nothing.

create table decks (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 1 and 200),
  created_at  timestamptz not null default now()
);

alter table decks enable row level security;

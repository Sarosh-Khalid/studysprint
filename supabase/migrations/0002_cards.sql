-- 0002: cards table (spec.md, Data model).
-- Deleting a deck deletes its cards (on delete cascade).
-- RLS is enabled with no policies, as for decks: server-only access.

create table cards (
  id               uuid primary key default gen_random_uuid(),
  deck_id          uuid not null references decks(id) on delete cascade,
  front            text not null check (char_length(front) between 1 and 200),
  back             text not null check (char_length(back)  between 1 and 200),
  box              int  not null default 1 check (box between 1 and 5),
  last_reviewed_at timestamptz,
  created_at       timestamptz not null default now()
);

create index cards_deck_id_idx on cards (deck_id);

alter table cards enable row level security;

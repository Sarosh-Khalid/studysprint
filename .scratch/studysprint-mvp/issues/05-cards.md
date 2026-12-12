# 05 — Deck page: list, add, delete cards

Status: ready-for-agent
Blocked by: 04

## What

`/decks/[id]` shows a deck's cards and lets the user add and delete them.

## Tasks

- Server Component loads the deck; `notFound()` if missing (including invalid uuid).
- List cards (front, back, "Box N") ordered by `created_at` asc.
- Add-card form (front, back) → Server Action `addCard(deckId, ...)`: runs
  `validateCard`; on error shows the message; on success inserts (box defaults to 1)
  and revalidates the page.
- Delete button per card → Server Action `deleteCard(id)`.
- "Study" button links to `/decks/[id]/study`; "Back to decks" links to `/`.

## Acceptance criteria

- [ ] New cards appear with "Box 1".
- [ ] Missing front/back or >200 chars shows an error and writes nothing.
- [ ] Deleting a card removes it.
- [ ] Unknown deck id shows a 404.

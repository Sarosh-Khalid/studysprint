# 04 — Home page: list, create, delete decks

Status: ready-for-agent
Blocked by: 02, 03

## What

`/` shows all decks and lets the user create and delete them.

## Tasks

- Server Component fetches decks ordered by `created_at` desc.
- Each deck links to `/decks/[id]`.
- Create-deck form → Server Action `createDeck`: runs `validateDeckName`; on error
  returns the message to show beside the form; on success inserts and revalidates `/`.
- Delete button per deck → Server Action `deleteDeck(id)` (cards cascade).
- Empty state: "No decks yet — create one above."

## Acceptance criteria

- [ ] Creating a deck shows it in the list without a manual refresh.
- [ ] Blank or >200-char names show an error and write nothing.
- [ ] Deleting a deck removes it and its cards.
- [ ] No Supabase calls from client components.

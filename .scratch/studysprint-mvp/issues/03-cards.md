# 03: Cards: add, list, delete on the deck page

**What to build:** `/decks/[id]` shows the deck name and its cards (front, back, "Box N", oldest first). A user adds a card (front + back; starts in Box 1) and deletes cards. Invalid input shows an error beside the form and nothing is written. An unknown or malformed deck id shows a 404. Deleting a deck on `/` now also removes its cards. The page links "Back to decks" (`/`) and "Study" (`/decks/[id]/study`; the page itself arrives in 04).

**Blocked by:** 02

**Status:** ready-for-agent

Notes:
- Schema: the `cards` table from `spec.md` (Data model) as a second migration: check constraints, `box` default 1 and range 1..5, `on delete cascade` to `decks`, index on `cards(deck_id)`, RLS enabled with no policies.
- `validateCard({ front, back }: unknown)` → `{ ok: true, value: { front, back } } | { ok: false, error }`. Each side trimmed, required, max 200 chars. Pure. **Tests first.**
- Server Actions `addCard(deckId, ...)` (validates, inserts, revalidates) and `deleteCard(id)`.
- Human step: run the new migration in Supabase.

- [ ] `validateCard` tests cover, for each side: empty, whitespace-only, non-string, exactly 200 chars (ok), 201 chars (error), trimming; all pass.
- [ ] New cards appear with "Box 1".
- [ ] Missing front/back or >200 chars shows an error and writes nothing.
- [ ] Deleting a card removes it; deleting a deck removes its cards.
- [ ] Unknown deck id shows a 404.
- [ ] No Supabase calls from client components.

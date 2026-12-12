# 06 — Study mode

Status: ready-for-agent
Blocked by: 03, 05

## What

`/decks/[id]/study` runs one pass through the deck using Leitner order.

## Tasks

- Server Component loads deck + cards, orders them with `sortForStudy`, and passes the
  list to a client component. `notFound()` if the deck is missing.
- Client component state: current index, answer revealed, got/missed counts.
  Order is fixed for the session.
- Flow: show front → "Show answer" → show back + "I got it" / "I missed it".
- Each grade calls Server Action `recordAnswer(cardId, correct)`: reads the card's
  current box, computes `nextBox`, updates `box` and `last_reviewed_at = now()`.
  The new box is computed on the server, never trusted from the client.
- Show progress text "Card X of N".
- After the last card: summary "Got N, missed M" with "Study again" (reloads the
  page so the new order is used) and "Back to deck".
- Empty deck: "No cards yet" + link back to the deck.

## Acceptance criteria

- [ ] Cards appear lowest box first, never-reviewed first within a box.
- [ ] "I got it" moves a card up one box (max 5); "I missed it" sends it to box 1,
      visible on the deck page afterwards.
- [ ] Missed cards are not repeated within the session.
- [ ] Summary counts match the answers given.
- [ ] Client never receives or sends the secret key.

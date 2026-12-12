# 04: Study session with Leitner boxes

**What to build:** `/decks/[id]/study` runs one pass through every card in the deck, in study order. For each card: show the front → "Show answer" → show the back with "I got it" / "I missed it", plus "Card X of N". Each grade is saved immediately and moves the card between Leitner boxes. After the last card: summary "Got N, missed M" with "Study again" (reloads so the new order is used) and "Back to deck". An empty deck shows "No cards yet" with a link back. Unknown deck → 404.

**Blocked by:** 03

**Status:** ready-for-agent

Notes:
- `nextBox(box, correct)`: correct → `min(box + 1, 5)`; wrong → `1`. Pure. **Tests first.**
- `sortForStudy(cards)`: new array sorted by `box` asc, then `last_reviewed_at` asc with `null` first, then `created_at` asc. Does not mutate input. Pure. **Tests first.**
- The page loads the deck and cards on the server, orders them with `sortForStudy`, and hands the fixed list to a client component that holds index / revealed / got / missed.
- Server Action `recordAnswer(cardId, correct)` reads the card's current box, computes `nextBox` on the server (never trusts a box from the client), and updates `box` and `last_reviewed_at = now()`.
- One pass only: missed cards are not re-queued.

- [ ] `nextBox` tests: 1→2 on correct; 4→5; 5 stays 5; any box → 1 on wrong; all pass.
- [ ] `sortForStudy` tests: lower box first; within a box null `last_reviewed_at` first, then oldest; `created_at` tiebreak; input unchanged; empty array; all pass.
- [ ] Cards appear lowest box first, never-reviewed first within a box.
- [ ] "I got it" moves a card up one box (max 5); "I missed it" sends it to box 1; visible on the deck page afterwards.
- [ ] Missed cards are not repeated within the session.
- [ ] Summary counts match the answers given.
- [ ] The client never receives or sends the secret key.

# 03 — Domain logic: Leitner, study order, validation (TDD)

Status: ready-for-agent
Blocked by: 01

## What

Pure, framework-free functions with Vitest tests written **first**.

## Functions

- `nextBox(box: number, correct: boolean): number` — correct → `min(box + 1, 5)`;
  wrong → `1`.
- `sortForStudy(cards)` — returns a new array sorted by `box` asc, then
  `last_reviewed_at` asc with `null` first, then `created_at` asc. Does not mutate input.
- `validateDeckName(name: unknown)` → `{ ok: true, value } | { ok: false, error }`.
  Trims; required; max 200 chars.
- `validateCard({ front, back }: unknown)` → same result shape, value `{ front, back }`.
  Each trimmed; required; max 200 chars.

## Required test cases

- `nextBox`: 1→2 on correct; 4→5; 5 stays 5; any box → 1 on wrong.
- `sortForStudy`: lower box first; within a box, null `last_reviewed_at` first, then
  oldest; `created_at` tiebreak; input array unchanged; empty array.
- Validation: empty, whitespace-only, non-string, exactly 200 chars (ok),
  201 chars (error), trims surrounding whitespace.

## Location

`src/lib/leitner.ts`, `src/lib/validation.ts` + `*.test.ts` alongside.
Remove the placeholder test from ticket 01.

## Acceptance criteria

- [ ] All listed cases covered and passing with `npm test`.
- [ ] No Supabase or React imports in these files.

# 01 — Project scaffold

Status: ready-for-agent
Blocked by: —

## What

Set up the Next.js app in the repo root so `npm run dev | test | lint | build` all work.

## Tasks

- Scaffold Next.js (App Router, TypeScript, Tailwind, ESLint, `src/` dir) into the
  existing repo without overwriting `CLAUDE.md`, `.gitignore`, `docs/`, `.scratch/`.
- Add Vitest with an `npm test` script (`vitest run`).
- Add one trivial passing test to prove the runner works (delete it in ticket 03).
- Replace the default home page with a plain "StudySprint" heading.

## Packages (ask before installing)

`next`, `react`, `react-dom`, `tailwindcss` (via create-next-app), `vitest`.

## Acceptance criteria

- [ ] `npm run dev` serves "StudySprint" at `/`.
- [ ] `npm test`, `npm run lint`, `npm run build` all pass.
- [ ] No `.env` files committed.

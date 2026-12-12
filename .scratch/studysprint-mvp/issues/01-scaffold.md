# 01: Project scaffold

**What to build:** A runnable Next.js app (App Router, TypeScript, Tailwind, ESLint) in the repo root, with Vitest wired to `npm test`. Visiting `/` shows a plain "StudySprint" heading. This is the prefactor every later slice builds on.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

Notes:
- Scaffold into the existing repo without overwriting `CLAUDE.md`, `.gitignore`, `docs/`, `.scratch/`.
- Packages (ask before installing): `next`, `react`, `react-dom`, `tailwindcss` (via create-next-app), `vitest`.
- One trivial passing test proves the runner works; ticket 02 replaces it with real tests.

- [ ] `npm run dev` serves "StudySprint" at `/`.
- [ ] `npm test`, `npm run lint`, `npm run build` all pass.
- [ ] No `.env` files committed.

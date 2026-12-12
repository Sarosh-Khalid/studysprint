# 07 — Deploy to Vercel + README

Status: ready-for-human
Blocked by: 06

## What

Ship the app and document it.

## Tasks

- README: what it is, setup steps (create Supabase project, run
  `supabase/migrations/0001_init.sql`, copy `.env.example` → `.env.local`),
  commands, Leitner rules, **known limitations** (no login: all data shared and
  publicly editable; no editing; no time-based scheduling), and what's out of scope.
- Human: create the Vercel project, set `SUPABASE_URL` and `SUPABASE_SECRET_KEY`
  env vars in Vercel, deploy.
- Smoke test on the deployed URL: create deck → add cards → study → check boxes.

## Acceptance criteria

- [ ] `npm test`, `npm run lint`, `npm run build` pass before deploy.
- [ ] Deployed URL works end to end.
- [ ] README includes the live URL and known limitations.

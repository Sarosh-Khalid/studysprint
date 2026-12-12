# 05: Deploy to Vercel + README

**What to build:** A live URL for StudySprint, deployed from the repo so later slices ship on push, and a README that explains the app.

Deploying right after the first tracer bullet (02) surfaces Vercel and env-var problems early. The final end-to-end smoke test runs once 04 is done.

**Blocked by:** 02

**Status:** ready-for-human

Notes:
- README: what it is; setup (create Supabase project, run the migrations under `supabase/migrations/` in order, copy `.env.example` → `.env.local`); commands; Leitner rules; **known limitations** (no login: all data is shared and publicly editable; no editing; no time-based scheduling); out of scope.
- Human: create the Vercel project, set `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in Vercel env vars, deploy.

- [ ] `npm test`, `npm run lint`, `npm run build` pass before deploy.
- [ ] Deployed URL serves the home page and can create/delete decks.
- [ ] README includes the live URL and known limitations.
- [ ] After 04 lands: smoke test on the live URL (create deck → add cards → study → check boxes on the deck page) passes.

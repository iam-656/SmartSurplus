# Progress — Donation Needs Board (SmartSurplus)

## Current State
- **Iteration:** `v1.0` (MVP)
- **Active Slice:** `S1` — built & local checks passed; ready for `S2` (atomic pledge, AI/manual flow, confirm/reject, donor Status)
- **Git:** initialized on `main`, remote `origin` → `https://github.com/iam-656/SmartSurplus.git`
- **Private ignores:** configured in `.git/info/exclude` and verified with `git check-ignore`
- **GitHub CLI (`gh`):** not installed — tracking slices here instead of GitHub Issues

## Slice Checklist (`v1.0`)
- [x] **S0** — Foundation: repo, Next.js + TS + Tailwind + tokens, Vitest + Playwright + CI skeleton, Supabase schema & RLS base (`0001`–`0011`), Clerk webhook, `/api/health` (`B-01`–`B-03`, `B-53`–`B-55`) — local `check:behaviors`, `typecheck`, `test:unit`, `test:integration` passed; follow-up: upgrade `next` (CVE-2025-66478), apply migrations to Supabase, push PR
- [x] **S1** — Org profile, admin approval, needs CRUD, donate board + filters + progress bar, need detail (`B-04`–`B-17`, `B-59`) — `0012_s1_rpcs.sql`, schemas/ledger math, `NeedCard`, `AppNav`, pages, `check:behaviors` (9 IDs), `typecheck`, `test:unit` (7/7), `test:integration` (3/3) passed
- [ ] **S2** — Atomic pledge function, AI/manual pledge flow, AI quota, org confirm/reject, donor Status tab (`B-18`–`B-36`)
- [ ] **S3** — Per-pledge chat + report/block, RLS contact protection tests, impact counters, seed/demo mode, safety basics, a11y/responsive (`B-37`–`B-52`, `B-56`–`B-58`)
- [ ] **S4** — P1 features that fit (`F-19`, `F-20`, `F-18`, `F-16`+`F-17`), full test run, real-phone check
- [ ] **S5** — Bug fixes only, demo video, write-up, README

## Last Session Notes (2026-12-18)
- External setup completed by owner: Clerk dev instance (email code + native Supabase third-party auth + 7 test accounts), Supabase `smartsurplus-dev` & `smartsurplus-test` (Clerk auth + PostGIS), OpenRouter free key, Vercel project linked, Clerk webhook configured, GitHub Actions environment `smartsurplus-test` secrets added.
- Consistency check passed with warnings:
  - `constitution.md` is at `.project/constitution/constitution.md` (not `.project/constitution.md`).
  - `screens.md` is not present (wireframes exist in `.project/wireframes/`).
  - Minor naming drift between master `dev-contracts.md` (`follows`, `notices`, `POST /api/ai/need-draft`) and draft `v1.1/contract-delta.md` (`notifications`, `POST /api/ai/text-to-need`). Follow master `dev-contracts.md` for v1.0.


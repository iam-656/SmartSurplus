---
project: Donation Needs Board
artifact: constitution.md
version: v1.0
updated: 2026-12-15
---

# Constitution

Place this file at `.project/constitution.md`. It is the highest-priority file: if another file conflicts with it, stop and flag the conflict.

## Purpose (2 lines)
Organizations post specific needs (item, quantity, deadline); donors pledge items with an AI-assisted photo step; the organization confirms receipt; counts move only on confirmation.
Built solo with a coding agent for Arbiter Hacks V1 (Theme Track). Deadline 2026-12-21 about 10:00 am Pakistan time; submit by the evening of 2026-12-20.

## Source of truth and scope control
- Order of authority: this file, then `scope.md`, `stack-adrs.md`, `research.md`, then `.project/design/*`.
- A feature not listed under *Build now* in `scope.md` is not built. To add one, edit `scope.md` first (dated, one-line reason).
- Refuse any task that conflicts with the *Never build* list in `scope.md`. The ones that matter most while coding:
  - AI never verifies an organization, confirms a donation, or certifies food as safe. AI only suggests or warns.
  - No wording such as "verified", "trusted", "approved by us" unless literally true. Organizations carry the label **Not verified**.
  - No donor phone or address visible to anyone without an active pledge. No beneficiary personal data. No government IDs, card or bank data. No money handling.
  - No engagement-maximizing ranking, streaks, or dark patterns.
- Cut order if time runs short (from `scope.md`): P2-6, P2-5, P2-4, P2-3, P2-2, P2-1, P1-5, P1-4, P1-3, then P1-1 and P1-2 together. Never cut P0.

## Targets and stack (names only; see `stack-adrs.md`)
- Target: responsive web app (360, 768, 1280 px), phone first.
- Next.js (App Router) + TypeScript; Tailwind + Radix/shadcn with custom tokens; Next.js Route Handlers + Postgres functions.
- Supabase Postgres + RLS + Realtime + Storage (private bucket); PostGIS for distance.
- Clerk (email code) with Supabase third-party auth integration, webhook sync, first-login fallback.
- OpenRouter free vision models behind one server wrapper; Leaflet + OpenStreetMap.
- Vercel Hobby; GitHub (public repo) with GitHub Actions.
- Tests: Vitest (+ React Testing Library), pgTAP via Supabase CLI, Playwright (+ axe).

## Budget and region constraints
- **Free plans only.** A card is attached only if a tool needs it for a free trial, and only with the owner's explicit approval. No OpenRouter top-up.
- OpenRouter free models: about 50 calls a day for the whole project (failed calls count). Tests use mocks; app caps are 3 per user per day and 40 global per day.
- Supabase free: pauses after a week idle, no automatic backups, 1 GB storage. Keep alive with the scheduled health ping; compress photos; export data before submission.
- Vercel Hobby: non-commercial; a team that exceeds limits can be paused. No load tests, no large images.
- Clerk: use the development instance for the demo (shows a "Development mode" badge; do not hide it). Email delivery can be slow or land in spam, so demo and test accounts are pre-created.
- Known sign-up friction from Pakistan (international cards, regional restrictions): never assume a service accepts a local payment method; check before depending on it.
- Free-tier limits change. The owner re-checks every pricing page the day before submission.

## Security non-negotiables
- No secrets in code, logs, client bundles, prompts, or git history. Use `.env.example` with names only.
- Authorization is enforced in the database (RLS, deny by default) and on the server for every action. UI hiding is not security.
- RLS is enabled on every table in the `public` schema, in the same migration that creates the table.
- Protected reads and writes use the signed-in user's token. The service-role key is used only in server code for the Clerk webhook and account deletion, never in a code path a client can steer.
- Validate all input on the server (Zod in route handlers; constraints and checks in Postgres). Treat AI output as untrusted input.
- Logs contain ids only: never phone numbers, emails, addresses, photo URLs, message text, or tokens.
- Clerk to Supabase uses the **third-party auth integration**, not the deprecated JWT-template method. Verify the webhook signature on every request.
- The owner reviews by hand: RLS policies, database functions, the webhook, the AI wrapper, account deletion, and anything touching secrets.

## Testing non-negotiables
- Acceptance tests (`tests/acceptance/`) are owned by the human. The agent never edits, skips, or deletes them. If a test seems wrong, stop and flag it.
  - ASSUMPTION: the agent may draft acceptance tests from the B-IDs in a PR; once the owner approves and merges them they are locked.
- Every behavior ID in `expected-behavior.md` has at least one test whose title starts with `B-<id>:`.
- Every new table or policy gets a pgTAP test. Every new flow gets a Playwright test. Tests never use live AI calls except the separate evaluation script.
- A test may not be made to pass by weakening the assertion, adding a retry, or special-casing test data in app code.

## Definition of Done (per slice)
- Listed in `scope.md`; unit + integration + acceptance tests pass; concurrency tests pass where tagged.
- Secret scan (gitleaks), static scan (lint, type-check, `npm audit`), and build-output scan (no secret names or service-role key in the client bundle) pass.
- Works at 360 px and 1280 px; has empty, loading, and error states; no real personal data in demos.
- PR linked to the issue and behavior IDs; merged through a pull request with green CI; reviewed in two stages (agent self-review, then owner review for security-critical code).
- Deviation from the standard template: the "smoke load test" item is replaced by the database concurrency tests (B-25, B-26, B-32), because `stack-adrs.md` forbids load tests on Vercel Hobby.

## Privacy
- `.project/`, `.agents/`, `AGENTS.md`, `CLAUDE.md` are never committed or pushed (add to `.gitignore` on day 1). The repo is public, so this matters.
- Only wireframe screenshots in `docs/screenshots/` may be public.
- Demo and seed data use fake names and fake contact details only. Sample photos only. All demo numbers are labeled "Sample data".
- Design as if a GDPR-style law applies: notice, purpose limits, deletion on request.

## Third-party skills and tools
- Read every file of a third-party skill before use; never run unknown scripts.
- Pin dependency versions; no new dependency without a one-line reason in the PR.

## DevOps level for this release
- **Level 2** required: CI (lint, type-check, unit, database tests, end-to-end smoke) and automatic deploy (Vercel Git integration).
- Level 4 minimal only: runtime logs, `/api/health`, scheduled uptime ping. Level 3 (containers, infrastructure as code) is not in v1.0.

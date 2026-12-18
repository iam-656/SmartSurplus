---
spec_version: 1
project: Donation Needs Board
updated: 2026-12-15
targets:
  - platform: web
    framework: Next.js (App Router) + TypeScript
    e2e_tool: playwright          # ADR 16
layers:
  unit: vitest                    # ADR 14
  integration: pgtap (supabase test db) + vitest   # ADR 15
  component: vitest + react-testing-library        # ADR 14
  e2e: playwright (web)           # ADR 16
commands:                         # ALL UNVERIFIED: the project does not exist yet; the agent must create these npm scripts and confirm each runs
  install: npm ci
  test_all: npm run test:all      # lint, typecheck, test:unit, test:db, test:integration, test:e2e
  test_one: npm run test:one -- "B-{ID}"   # runs vitest -t and playwright -g with the same title prefix
  test_smoke: npm run test:smoke  # playwright --grep @smoke plus unit tests tagged @smoke
  test_e2e_headless: npx playwright test
  ci: npm run ci                  # same steps as GitHub Actions
paths:
  unit: tests/unit
  integration: tests/integration  # vitest: webhook, route handlers, AI wrapper with mocks
  integration_db: supabase/tests/database   # added key: pgTAP files (RLS, functions, constraints)
  acceptance: tests/acceptance    # human-owned, protected; Playwright specs mapped to B-IDs
  fixtures: tests/fixtures
  reports: test-results           # playwright-report/ is also written here in CI
naming:
  file: "<feature-slug>.<layer>.spec.ts   # pgTAP: <nn>_<topic>.test.sql"
  title: "B-<id>: <behavior title>"       # smoke tests append @smoke
selectors: roles and accessible names first; data-testid only where no role fits
environments:
  - name: local
    secrets_needed: [NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY, CLERK_SECRET_KEY, CLERK_WEBHOOK_SIGNING_SECRET, SUPABASE_SERVICE_ROLE_KEY, OPENROUTER_API_KEY, ALLOW_SEED, AI_MODE]
  - name: ci
    secrets_needed: [NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY, CLERK_SECRET_KEY, CLERK_WEBHOOK_SIGNING_SECRET, SUPABASE_SERVICE_ROLE_KEY, ALLOW_SEED, AI_MODE]   # CI never gets OPENROUTER_API_KEY; AI_MODE=mock
  - name: preview
    secrets_needed: [NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY]   # smoke checks only
artifacts_on_failure: [screenshot, video, trace]
ci:
  runner_os: ubuntu-latest
  triggers: [pull_request, push_main, nightly]
  smoke_on_pr: true
  full_on: [push_main, nightly]
  timeout_minutes: 20
  retries: 1
---

# Test spec

## 1. Scope
- **Unit (Vitest):** quantity and remaining math, status transition rules, Zod schemas (including AI output and the hostile-output cases of B-19), weight estimate, error-code mapping, rate-limit helpers, the AI wrapper with mocked responses, webhook handler with signed fixtures (B-03).
- **Database (pgTAP):** the most dangerous behaviors live here: RLS for every table (B-38, B-41 to B-43, B-54, B-58 policy side, B-59), constraints, `create_pledge`, `confirm_pledge`, `cancel_pledge`, `reject_pledge`, concurrency (B-25, B-26, B-32), invariant test (B-28), `consume_ai_quota` (B-20), `delete_account_data` (B-52). Tests set the caller by setting `request.jwt.claims`; no Clerk needed.
- **Integration (Vitest):** route handlers (`/api/webhooks/clerk`, `/api/ai/pledge-prefill`, `/api/reports`, `/api/account`, `/api/health`) against the test Supabase project with mocked AI.
- **Component (Vitest + RTL):** need card ledger and bar numbers, form validation messages, empty, loading, and error states (B-47).
- **E2E (Playwright):** user-visible flows and two-actor flows. Chromium only for PR runs.
- **Critical journeys:**
  - **J-01 Core loop (most important test):** organization posts a need (B-10), donor pledges with AI mocked (B-18), organization confirms received with actual quantity (B-30), donor Status shows Received (B-34), progress bar and impact counters change (B-14, B-44). A journey is not a behavior: its title starts with `J-01:` and it asserts via the same steps as the B-IDs it lists.
  - **J-02 Manual path:** AI fails (mock), pledge completes manually (B-19).
  - **J-03 Safety:** report an organization, admin suspends it, donor no longer sees it (B-50, B-09, B-08).
  - **J-04 Deletion:** donor with an active pledge deletes the account (B-52).

## 2. Per-target notes
- **Web browsers:** Playwright projects `chromium-360` (360x740), `chromium-768`, `chromium-1280` with screenshots. WebKit is run nightly only (ASSUMPTION: one engine on PRs saves free CI minutes; free minutes for public repositories are UNVERIFIED).
- **Real devices:** the owner checks one real Android phone, the real email-code sign-in, and a mobile-data connection on Sat 12-19. Not automated.
- **Known limits:** Clerk email-code sign-in is not automated in CI (delivery is slow or lands in spam). E2E signs in with pre-created demo and test accounts using Clerk's testing support. ASSUMPTION: `@clerk/testing` or a backend-created sign-in token works with the development instance; this is UNVERIFIED and must be proven on Tue 12-15 with a 1-hour time box. Fallback: a test-only sign-in route disabled outside `AI_MODE=mock` and `NODE_ENV=test`, reviewed by the owner.
- Realtime tests must pass with realtime disabled too (polling fallback): run B-16 and B-37 in both modes.

## 3. Structure and conventions
- Layout: `tests/unit/`, `tests/integration/`, `tests/acceptance/<feature-slug>/`, `tests/fixtures/` (signed webhook payloads, recorded AI responses, sample photos), `supabase/tests/database/`.
- One behavior ID per test title: `B-30: Confirm received with the actual quantity @smoke`. Every B-ID in `expected-behavior.md` has at least one test; a test may cover only one B-ID. Error, empty, permission, and concurrency cases listed under a behavior are separate `test()` cases with the same B-ID prefix plus a suffix (`B-30: ... / exceeds need`).
- Page objects and flows in `tests/acceptance/_support/`: `signInAs(role)`, `createNeed()`, `pledge()`, `confirmReceived()`. Two-actor tests use two Playwright browser contexts.
- `tests/acceptance/` is human-owned and protected (see constitution). The agent drafts from B-IDs; after owner approval it is locked.
- Tags: `@smoke` on behaviors tagged smoke in `expected-behavior.md`; the smoke set is B-01, B-04, B-06, B-10, B-14, B-18, B-19, B-30, B-34, B-37, B-41, B-44, B-46, B-48, B-53. Journey J-01 is also `@smoke`.
- Coverage map: a script (`npm run check:behaviors`) fails CI if any active B-ID has no test title, or a test title cites an unknown or deprecated B-ID.

## 4. Test data and isolation
- **Never production or real personal data.** Fixtures use fake names, fake phone numbers, and sample photos only.
- Database tests (pgTAP): each file runs in a transaction and rolls back.
- E2E and integration run against a dedicated free Supabase **test project** (the second free project), not the demo project (ASSUMPTION: the owner creates it; if Docker works locally, `supabase start` is an alternative for local runs). Reset with `npm run seed -- --reset`, which requires `ALLOW_SEED=true` and refuses any project whose URL is not on the owner's test allowlist (name only in config, no values in this file).
- Test accounts: pre-created donors D1 to D3, organization O1 (approved) and O2 (approved), organization O3 (pending), admin A1. Credentials live in the CI secret store; names only here.
- AI: `AI_MODE=mock` everywhere except `npm run eval:ai`, a separate script that runs the labeled evaluation set of about 20 sample photos against live models, never in CI, and spends from the 50 calls a day budget (spread over two days). Tests never call OpenRouter.
- Clerk webhook tests use payloads signed with a test secret, not the real one.
- Time-dependent behaviors (B-13 expiry, B-20 UTC day) use an injectable clock or fixtures with past and future deadlines, never `sleep`.

## 5. Multi-user and concurrency scenarios required (by B-ID)
- **B-25** 15 parallel pledges of 1 against remaining 10; and two pledges of 6 against remaining 10 (pgTAP using parallel connections, or a Vitest script with `Promise.all` against the test project; pick the one that really runs in parallel).
- **B-26** duplicate idempotency key, sequential and parallel.
- **B-32** confirm twice in parallel; confirm racing with donor cancel.
- **B-35** deliver racing with confirm.
- **B-28** randomized invariant run (at least 200 operations, fixed seed printed on failure).
- **B-01** webhook and first-login fallback racing.
- **B-03** same event id delivered in parallel.
- **B-20** 10 parallel AI quota requests by one user.
- **B-11** need edit racing with a pledge.
- **B-52** account deletion racing with organization confirm.
- **B-62** (P1) double-tap follow.
- **B-16, B-37, B-38, B-39** two-browser-context tests (donor and organization; plus an outsider context for B-38).
- **J-01** is a two-actor test (organization context and donor context).

## 6. Pass criteria
- **All `@smoke` tests pass on every PR; the full suite passes on push to main and nightly.** A red main blocks new work.
- **Flaky-test policy:** one CI retry is allowed. A test that passes only on retry is reported as flaky in the CI summary and must be fixed or deleted with owner approval within one working day. Retries never apply to the pgTAP concurrency tests: a flaky concurrency test is a real bug until proven otherwise. Do not weaken assertions, add sleeps, or skip tests to get green; `.skip` and `.only` fail the lint step.
- Security gates (each must pass): `gitleaks` secret scan, build-output scan (no secret names in the client bundle, B-55), RLS meta test (B-54), log capture test (B-56), `npm audit` (failing on high or critical; UNVERIFIED tooling to confirm).
- Accessibility: axe has no serious or critical violations on the listed screens (B-46).
- **Coverage:** a signal, not a goal. Report line coverage for `src/lib` and the database function branches, but there is no percentage gate. The behavior-to-test map is the real coverage measure.
- Performance: no load test (Vercel Hobby rules). Latency targets in `dev-contracts.md` section 6 are checked once by the owner on seeded data, manually.

## 7. Out of scope and known limitations
- Load and stress tests; visual regression beyond viewport screenshots; automated testing of the real email-code delivery; native or iOS testing; testing with live AI models in CI; third-party service outages; penetration testing; localization (F-24); P2 features.
- WebKit and Firefox are not run on PRs.
- Live OpenRouter behavior is only sampled by `npm run eval:ai`; results are reported as accuracy, not as pass or fail.
- Supabase Realtime throttling and free-tier pausing cannot be reproduced in tests; the polling fallback and the health ping are the mitigations.

## 8. Assumptions and unverified commands
- ASSUMPTION: every command in the header is UNVERIFIED because the repo does not exist yet. The agent must create the npm scripts (`test:all`, `test:one`, `test:smoke`, `test:db`, `test:integration`, `test:e2e`, `check:behaviors`, `eval:ai`, `seed`, `ci`) in slice S0 and confirm each runs before relying on this file.
- ASSUMPTION: `supabase test db` needs Docker locally. If Docker is not workable on the owner's machine, pgTAP files run against the test Supabase project through CI instead (open decision 1 in `stack-adrs.md`).
- ASSUMPTION: Clerk sign-in for tests via testing tokens or a backend-created sign-in token (see section 2); UNVERIFIED.
- ASSUMPTION: a second free Supabase project is available as the test project (the pricing page read on 2026-12-15 lists 2 active projects).
- ASSUMPTION: GitHub Actions minutes are sufficient for a public repository and the 20-minute timeout (UNVERIFIED).
- ASSUMPTION: `@axe-core/playwright` is used as listed in the ADR.
- Nightly runs also act as the Supabase keep-alive; if nightly is cut to save minutes, keep the separate 3-day health ping.

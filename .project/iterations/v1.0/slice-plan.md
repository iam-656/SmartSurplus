# Slice Plan — v1.0 (MVP)

Aligned to `.project/design/mvp.md`, `.project/design/dev-contracts.md`, and `.project/design/test-spec.md`.

## S0 — Foundation & First Vertical Check (Deployable Alone)
**Behaviors:** `B-01`, `B-02`, `B-03`, `B-53`, `B-54`, `B-55`
**Contracts:** Migrations `0001_extensions_enums` through `0011_ping` (schema + RLS base), `GET /api/health`, `POST /api/webhooks/clerk`.

| Task | Exact Path(s) | Verification Command |
|---|---|---|
| S0.1 Scaffold Next.js (App Router) + TS + Tailwind + Radix/shadcn + design tokens | `package.json`, `tsconfig.json`, `next.config.ts`, `src/app/layout.tsx`, `src/app/globals.css`, `src/lib/tokens.ts` | `npm run build` |
| S0.2 Add test runner configs & npm scripts (`test:unit`, `test:db`, `test:integration`, `test:e2e`, `test:smoke`, `test:all`, `test:one`, `check:behaviors`) | `vitest.config.ts`, `playwright.config.ts`, `scripts/check-behaviors.mjs`, `package.json` | `npm run test:unit` |
| S0.3 Add Supabase client helpers (user-token + server-only service-role) & env validation | `src/lib/env.ts`, `src/lib/supabase/server.ts`, `src/lib/supabase/client.ts`, `src/lib/supabase/admin.ts` | `npm run lint && npx tsc --noEmit` |
| S0.4 Create ordered SQL migrations with RLS enabled in every table's migration | `supabase/migrations/0001_extensions_enums.sql` … `0011_ping.sql` | Apply to `smartsurplus-test` / `smartsurplus-dev` |
| S0.5 Implement `GET /api/health` (`B-53`) and `POST /api/webhooks/clerk` (`B-03`) | `src/app/api/health/route.ts`, `src/app/api/webhooks/clerk/route.ts` | `npm run test:integration` |
| S0.6 Implement Clerk middleware & role/first-login sync (`B-01`, `B-02`) | `src/middleware.ts`, `src/app/page.tsx`, `src/app/(auth)/sign-in/[[...sign-in]]/page.tsx` | `npm run test:smoke` |
| S0.7 Add GitHub Actions CI workflow (uses `environment: smartsurplus-test`, `AI_MODE=mock`, gitleaks, lint, typecheck, unit, integration, build, smoke) | `.github/workflows/ci.yml` | Push branch & confirm green CI |

## Upcoming Slices (Outline — detailed before each slice starts)
- **S1:** Org profile, admin approval, needs CRUD, donate board + filters + progress bar, need detail (`B-04`–`B-17`, `B-59`)
- **S2:** Atomic pledge function, AI/manual pledge flow, AI quota, org confirm/reject, donor Status tab (`B-18`–`B-36`)
- **S3:** Chat + report/block, RLS contact protection tests, impact counters, seed/demo mode, safety basics, a11y/responsive (`B-37`–`B-52`, `B-56`–`B-58`)
- **S4:** P1 features that fit (`F-19`, `F-20`, `F-18`, `F-16`+`F-17`), full test run, real-phone check
- **S5:** Bug fixes only, demo video, write-up, README


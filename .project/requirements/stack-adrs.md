# stack-adrs.md

- **Project:** Donation Needs Board (working title)
- **Last updated:** 2026-12-15
- **Format:** one record per decision: **Decision, Options considered, Reason** (3 lines max), then **Cost, Fit, Friction, Exit path**.
- **Cost rule:** limits below were read from the linked page on **2026-12-15**. Anything not read this session is marked `UNVERIFIED - check before relying on it`. **Free tiers change: confirm on each pricing page the day before submission.**
- **Why this file exists:** the coding agent (Kilo Code) and the owner both treat it as the source of truth.

## Builder context

- Builder is in **Pakistan**, working **solo**, and a **coding agent writes the code**; the owner sets up third-party services and reviews security-critical code. `[stated by owner]`
- **Owner rule: no paid tools.** A card is attached only if a tool requires one for a free trial; otherwise use free plans. `[stated by owner, 2026-12-15]`
- Consequences used throughout: no OpenRouter credit top-up; no paid plans; prefer services whose free plan needs no card; expect international-card and regional friction wherever it is noted.

## Platform targets

- **Decision:** responsive **web app** (phone first, desktop layout for laptops).
- **Options considered:** native mobile app; desktop app; PWA only; responsive web.
- **Reason:** one codebase, no app-store review, easiest for one person and a coding agent. Installable PWA is a later add-on (see `scope.md`).

## DevOps ladder level for v1.0

- **Level 1 (CI) and Level 2 (automatic deploy): required.** Level 4 (monitoring): minimal only, meaning logs, a health route, and a scheduled uptime ping. **Level 3 (containers, infrastructure as code): not in v1.0**, because Vercel and Supabase make it unnecessary.

## Summary

| # | Decision area | Chosen | Runner-up |
|---|---|---|---|
| 1 | Frontend framework | Next.js (App Router) + TypeScript | Vite + React |
| 2 | UI layer | Tailwind + Radix/shadcn, custom tokens | Hand-written CSS |
| 3 | Backend | Next.js Route Handlers + Postgres functions | Hono/Express service |
| 4 | Database | Supabase Postgres + RLS | Firebase Firestore |
| 5 | Auth | Clerk (email code) | Supabase Auth + SMTP |
| 6 | Clerk ↔ Supabase link | Third-party auth integration + webhook sync | Supabase Auth only |
| 7 | Realtime and chat | Supabase Realtime (polling fallback) | Polling only |
| 8 | File storage | Supabase Storage (private) | Cloudflare R2 |
| 9 | AI | OpenRouter free models behind one wrapper | Gemini free tier |
| 10 | Maps and location | Leaflet + OpenStreetMap, PostGIS | MapLibre |
| 11 | Hosting | Vercel Hobby | Cloudflare Workers |
| 12 | CI/CD | GitHub Actions + Vercel Git deploys | GitLab CI |
| 13 | Monitoring | Vercel logs + health route + uptime ping | Sentry |
| 14 | Testing: unit | Vitest | Jest |
| 15 | Testing: integration (database and API) | pgTAP via Supabase CLI + Vitest | Vitest against a test project only |
| 16 | Testing: end to end | Playwright | Cypress |
| 17 | Security baseline | RLS everywhere, server-only secrets | — |
| 18 | Working with the coding agent | Spec-first, migrations only, tests required | — |

---

## 1. Frontend framework

- **Decision:** Next.js (App Router) with TypeScript.
- **Options considered:** Next.js; Vite + React; SvelteKit.
- **Reason:** server routes (webhook, AI proxy) and the UI live in one repo; native on Vercel; coding agents know it well.
- **Cost:** framework is open source; hosting cost in ADR 11.
- **Fit:** very widely used in production; strong CV value for an industry-bound student; high coding-agent reliability (large training coverage). Platform target: web.
- **Friction:** none for sign-up. Server components can leak data if misused, so protected reads must use the user's token, never the service-role key.
- **Exit path:** moderate. React components are portable to Vite; route handlers need rewriting.

## 2. UI layer

- **Decision:** Tailwind CSS + Radix primitives through shadcn/ui, restyled with our own design tokens.
- **Options considered:** Tailwind + shadcn/ui; hand-written CSS only; a ready-made kit with default theme.
- **Reason:** accessible behavior for free (dialogs, sheets, tabs) plus full control over look; default themes look generic, which the owner wants to avoid.
- **Cost:** open source, free. `UNVERIFIED - check before relying on it` (not searched; no usage limits apply).
- **Fit:** industry-standard; coding agents generate it well; works at 360 px to 1280 px.
- **Friction:** none. Needs discipline to avoid default styling: tokens, one signature component (the need card with a received / pledged / remaining bar), two chosen fonts, specific copy, no gradient or glass effects.
- **Exit path:** easy. Components are copied into the repo, not locked to a vendor.

## 3. Backend

- **Decision:** Next.js Route Handlers for the webhook and AI calls; business rules that must be atomic (pledge, confirm receipt) live in **Postgres functions**.
- **Options considered:** Route Handlers + Postgres functions; separate Hono or Express service; Supabase Edge Functions.
- **Reason:** no extra service to deploy; atomic counts belong next to the data (row locks).
- **Cost:** included in Vercel Hobby. Function duration and invocation limits: `UNVERIFIED - check before relying on it`.
- **Fit:** common production pattern; coding agent handles route handlers well; Postgres functions need human review.
- **Friction:** none beyond Vercel sign-up.
- **Exit path:** moderate. Postgres functions move with the database; route handlers can become an Express or Hono service.

## 4. Database

- **Decision:** Supabase (Postgres) with row level security (RLS) on every table.
- **Options considered:** Supabase; Firebase Firestore; Neon Postgres.
- **Reason:** our key requirement is a count that is never wrong (needed, pledged, received, remaining) and contact data that stays hidden. SQL transactions and RLS fit both.
- **Cost (read 2026-12-15, https://supabase.com/pricing):** free plan lists 500 MB database, 5 GB egress, 1 GB file storage, 200 concurrent realtime connections, 50 MB maximum upload; **projects pause after 1 week of inactivity**. **No automatic backups on the free plan** (https://www.dreamhost.com/guides/supabase/supabase-cost-as-you-grow/). Does the free plan require a card to sign up: `UNVERIFIED - check before relying on it`. PostGIS: enabling it in the dashboard is documented (https://supabase.com/docs/guides/database/extensions/postgis); availability on the free plan is `UNVERIFIED - check before relying on it`.
- **Fit:** Postgres is the most widely used open-source production database; strong learning value (SQL, RLS, transactions); coding agents write SQL well but **RLS policies need human review**.
- **Friction:** projects pause when idle, so a scheduled ping keeps it awake and the owner exports data regularly. Local Supabase development usually needs Docker, which can be heavy on a low-spec laptop (`UNVERIFIED - check before relying on it`). Fallback: a second free Supabase project as the dev and test database (the pricing page lists 2 active projects).
- **Exit path:** easy for data and SQL (`pg_dump`, standard Postgres). Realtime and Storage are Supabase-specific.

## 5. Authentication

- **Decision:** Clerk with six-digit email codes. Role (donor or organization) is stored in our own `profiles` table.
- **Options considered:** Clerk; Supabase Auth + SMTP provider; Firebase Auth.
- **Reason:** prebuilt sign-up screens and email codes with no SMTP setup; saves hours for a solo builder. Supabase Auth is the fallback if the integration fails (see ADR 6).
- **Cost:** Clerk Hobby plan: 50,000 monthly retained users since 2026-02-05 (https://clerk.com/articles/clerk-pricing-explained, read this session). Many older articles still say 10,000. Email codes are included. Firebase for comparison: verification emails 1,000 per day on the free plan, and email-link sign-in 5 per day (https://firebase.google.com/docs/auth/limits). **Production domain rule: Clerk's docs conflict.** One Clerk page recommends development keys on `*.vercel.app` preview domains (https://clerk.com/docs/deployments/set-up-preview-environment); another says a production instance may use a `*.vercel.app` address but some features such as the Account Portal do not work (https://clerk.com/docs/guides/development/migrating/vercel); a community example says production needs a domain you own. **Plan: use the development instance for the demo.** Its usage limits: `UNVERIFIED - check before relying on it`.
- **Fit:** widely used; coding agents know Clerk's components; learning value moderate (it hides auth details).
- **Friction:** whether sign-up needs a card: `UNVERIFIED - check before relying on it`. Development instance shows a "Development mode" badge. Email delivery can land in spam, so demo accounts are pre-created.
- **Exit path:** moderate. Our database keeps only the Clerk user ID; moving to Supabase Auth means migrating users (Clerk supports exporting users; password-hash export: `UNVERIFIED - check before relying on it`).

## 6. Clerk ↔ Supabase link

- **Decision:** the **third-party auth integration** (RLS reads the user ID from Clerk's session token), plus a **webhook** to sync profile rows, plus a **first-login fallback** that creates the row if the webhook has not arrived.
- **Options considered:** third-party integration + webhook; the old Clerk "JWT template" method; Supabase Auth only.
- **Reason:** the JWT template method is deprecated (since 2025-04-01); the integration does not sync user records by itself, so webhooks are needed for updates and deletes.
- **Cost:** no extra charge found. `UNVERIFIED - check before relying on it` for Supabase's "third-party monthly active users" allowance (irrelevant at our scale).
- **Fit:** documented by both vendors (https://supabase.com/docs/guides/auth/third-party/clerk ; https://clerk.com/docs/integration/supabase). Agents often produce the deprecated JWT-template version, so **the owner must check that the code follows the current docs**.
- **Friction:** webhook needs a **public URL**, so deploy on day 1. Verify the signature on every request, upsert idempotently, use the service-role key only on the server. Time box: **2 hours**; if the integration does not work, switch to Supabase Auth + SMTP.
- **Exit path:** easy to drop the webhook; RLS policies use a text `user_id` that can map to another provider.

## 7. Realtime and chat

- **Decision:** Supabase Realtime for per-pledge chat and live progress, with polling every few seconds as a fallback.
- **Options considered:** Supabase Realtime; polling only; a third-party service (Pusher, Ably).
- **Reason:** already in the stack; 200 concurrent connections is plenty for a demo.
- **Cost:** 200 concurrent realtime connections on the free plan (Supabase pricing page, 2026-12-15).
- **Fit:** common pattern; coding agent handles subscriptions; RLS must protect messages.
- **Friction:** none.
- **Exit path:** easy; a `messages` table works with any transport.

## 8. File storage (photos)

- **Decision:** Supabase Storage, private bucket, signed URLs, client-side compression before upload.
- **Options considered:** Supabase Storage; Cloudflare R2; Cloudinary.
- **Reason:** same vendor and same security model.
- **Cost:** 1 GB total and 50 MB per file on the free plan (Supabase pricing page, 2026-12-15). R2 and Cloudinary limits: `UNVERIFIED - check before relying on it`.
- **Fit:** simple; storage policies need review.
- **Friction:** small free quota, so compress to a few hundred KB and delete old demo images.
- **Exit path:** easy; files are plain objects.

## 9. AI

- **Decision:** **OpenRouter** free (`:free`) vision-capable models, called only from one server module with a pinned fallback list, then the manual form.
- **Options considered:** OpenRouter free models; Gemini free tier (not chosen by owner); a local model (needs hardware).
- **Reason:** owner's choice; the free tier needs no credit card. **Many free models do not mean more quota: the limit is per account, not per model.**
- **Cost (read 2026-12-15):** free models are limited to **20 requests per minute and 50 per day** unless the account has bought $10 of credits, in which case 1,000 per day (https://openrouter.ai/collections/free-models/). **Failed attempts count.** Free tier needs no credit card (https://openrouter.ai/blog/insights/every-modality-one-api/). `openrouter/free` is a router that picks a random free model (https://openrouter.ai/models/openrouter/free), so it is unsuitable for stable structured output. Some free endpoints may train on prompts (https://github.com/ClawLabsAI/free-ai-models/wiki, 2026-10-22).
- **Owner rule applied:** **no top-up, so plan for 50 calls a day for the whole project.**
  1. Tests and development use mocks and recorded responses, not live calls.
  2. Real calls only for: pinning models (a few), a small evaluation set (about 20 photos, spread over two days), the demo pre-run, and judging.
  3. Per-user cap of 3 AI calls a day and a global daily counter that stops AI at 40, leaving a reserve.
  4. Cache by image hash; no retry loops.
  5. Model names live in config as an ordered fallback list chosen from the free-models page on build day and tested on 3 sample photos each; re-test the day before submission.
  6. Manual form always works. AI suggests; the human confirms. AI never verifies an organization, never confirms a donation, never certifies food.
  7. Use sample photos only; disclose in the privacy notice.
- **Fit:** OpenAI-compatible API; agents write the wrapper easily; Zod validates the output; model quality varies, which is why we measure accuracy.
- **Friction:** low daily quota; free model lists change and models retire.
- **Exit path:** easy. One wrapper, standard chat-completions format.

## 10. Maps and location

- **Decision:** browser geolocation (manual city fallback), organizations drop a pin, distance sorting with PostGIS, Leaflet with OpenStreetMap tiles and attribution.
- **Options considered:** Leaflet + OSM; MapLibre; Google Maps.
- **Reason:** no billing, no card.
- **Cost:** Leaflet and OSM are free. OSM tile usage policy: `UNVERIFIED - check before relying on it` (keep use light, show attribution). Google Maps needs billing, so it is rejected.
- **Fit:** common; agents know Leaflet; privacy: donor coordinates are shown to nobody except the chosen organization after a pledge.
- **Friction:** geolocation permission prompts; a manual fallback is required.
- **Exit path:** easy; coordinates are plain data.

## 11. Hosting

- **Decision:** Vercel Hobby.
- **Options considered:** Vercel; Cloudflare Workers; Netlify (not evaluated).
- **Reason:** owner's choice for ease; native Next.js; preview URL per pull request. Next.js on Cloudflare runs through OpenNext, Cloudflare now recommends vinext for new Next.js apps, and the free Workers plan has a 3 MB compressed size limit and 50 subrequests per invocation (https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/ ; https://vercel.com/kb/guide/next-js-on-vercel-vs-cloudflare). Too uncertain for 5 days.
- **Cost (read 2026-12-15, https://vercel.com/docs/plans/hobby, updated 2026-11-12):** free; **non-commercial, personal use only**; a Hobby team that exceeds its limits can be **paused until 30 days pass**. Specific limits (bandwidth, function time): `UNVERIFIED - check before relying on it`.
- **Fit:** extremely common for Next.js; low friction for agents.
- **Friction:** the docs mention card details only for upgrading to Pro; sign-up itself without a card is likely but `UNVERIFIED - check before relying on it`. Keep traffic low so the team is not paused near judging; compress images; do not run load tests.
- **Exit path:** easy. Standard Next.js can be self-hosted or moved to another host.

## 12. CI/CD

- **Decision:** GitHub (public repo, required by the hackathon) with GitHub Actions for lint, type-check, unit tests and an end-to-end smoke test; Vercel's Git integration deploys previews and production.
- **Options considered:** GitHub Actions; GitLab CI; CircleCI.
- **Reason:** the repo is on GitHub anyway; no extra account.
- **Cost:** free minutes for public repositories: `UNVERIFIED - check before relying on it` (not searched this session). Open-source tools used inside CI are free.
- **Fit:** industry standard; agents write workflow files well.
- **Friction:** needs repository secrets set correctly; never print secrets in logs. A scheduled workflow pings the health route every few days to keep Supabase awake.
- **Exit path:** easy; workflows are plain YAML.

## 13. Monitoring

- **Decision:** Vercel runtime logs, a `/api/health` route, and a scheduled uptime ping. No error-tracking service in v1.0.
- **Options considered:** logs + health route; Sentry; Better Stack.
- **Reason:** DevOps level 4 only at the minimum; avoids another sign-up.
- **Cost:** Vercel logs are included in the free plan (retention: `UNVERIFIED - check before relying on it`). Sentry free tier: `UNVERIFIED - check before relying on it`; optional.
- **Fit:** enough for a demo; logs must contain no phone numbers or addresses.
- **Friction:** none.
- **Exit path:** trivial.

## 14. Testing: unit

- **Decision:** Vitest (with React Testing Library for components).
- **Options considered:** Vitest; Jest.
- **Reason:** fast, TypeScript-friendly, works well with Next.js and modern tooling.
- **Cost:** open source. `UNVERIFIED - check before relying on it` (no usage limits apply).
- **Fit:** common; agents write Vitest tests reliably. Covers quantity math, status transitions, Zod schemas, weight estimates, the AI wrapper (with mocks), and the webhook handler with signed fixtures.
- **Friction:** none.
- **Exit path:** easy; Jest-compatible API.

## 15. Testing: integration (database and API)

- **Decision:** **pgTAP via the Supabase CLI** for RLS policies, constraints and the pledge and confirm functions; Vitest for webhook and route handler integration with signed fixture payloads.
- **Options considered:** pgTAP; Vitest against a dedicated test Supabase project only; no database tests.
- **Reason:** the most dangerous bugs are in security rules and counts, and SQL tests catch them directly. A concurrency test (many pledges at once) proves no over-pledging.
- **Cost:** open source. `UNVERIFIED - check before relying on it`.
- **Fit:** industry-standard for Postgres; **the owner reviews RLS tests by hand**, since an agent can write a test that passes for the wrong reason.
- **Friction:** running pgTAP locally uses the local Supabase stack (Docker). If Docker is not workable, run SQL tests against the second free Supabase project.
- **Exit path:** easy; SQL files.

## 16. Testing: end to end

- **Decision:** Playwright, including two-browser-context chat tests, viewport projects (360, 768, 1280 px) with screenshots, and axe accessibility checks (`@axe-core/playwright`).
- **Options considered:** Playwright; Cypress.
- **Reason:** multiple browser contexts in one test (donor and organization) and built-in viewport and screenshot support.
- **Cost:** open source. `UNVERIFIED - check before relying on it`.
- **Fit:** widely used; agents write Playwright tests well; **the core-loop test is the single most important test**: organization posts a need, donor pledges, organization confirms, progress changes.
- **Friction:** tests use pre-created demo accounts so they do not depend on email delivery. Clerk-specific test helpers: `UNVERIFIED - check before relying on it`.
- **Exit path:** easy.

## 17. Security and privacy baseline

- **Decision (rules, not a product):** RLS on every table and deny by default; donor phone and address visible to an organization only after a pledge to it; service-role and API keys only in server environment variables; Zod validation on every input; rate limits on AI and report routes; organizations hidden until admin approval; report buttons; privacy notice; account deletion; no storage of government IDs, payment data, or beneficiary data.
- **Options considered:** RLS-first (chosen); application-level checks only (rejected, easy to bypass).
- **Reason:** Pakistan has no enacted data-protection law yet, but a GDPR-style draft exists (see `research.md` section 7), so we design as if it applies.
- **Cost:** free. Secret scanning with `gitleaks` in CI and `npm audit`: `UNVERIFIED - check before relying on it`.
- **Fit:** these are the basics every production app needs.
- **Friction:** requires careful review by the owner; agents can leave a table without a policy.
- **Exit path:** n/a.

## 18. Working with the coding agent

- **Decision:** spec-first rules for every task.
- **Options considered:** spec-first with small tasks (chosen); free-form prompting.
- **Reason:** plausible-looking code can be subtly wrong, especially around security and counts.
- **Rules:**
  1. `research.md`, `stack-adrs.md`, `scope.md` are the source of truth. A feature not in `scope.md` is not built.
  2. Database changes go through SQL migration files only.
  3. Small tasks, one pull request each, with tests.
  4. Done means: unit tests, an RLS test for every new table or policy, and a Playwright test for every new flow.
  5. The owner reviews RLS policies, database functions, the webhook, the AI wrapper, and anything touching secrets.
  6. No secrets in code or prompts; use `.env.example`.
  7. Seed data is labeled as sample data with fake contact details.
- **Cost:** the coding agent's own pricing: `UNVERIFIED - check before relying on it`; owner rule is to use free tiers only.
- **Fit:** reduces the main risk of agent-written code.
- **Friction:** costs review time.
- **Exit path:** n/a.

---

## Free-tier limits that can break the demo (all read 2026-12-15; re-check before submission)

| Service | Limit | Mitigation |
|---|---|---|
| OpenRouter free models | 50 requests per day per account (20 per minute); failed calls count | Mocks in tests; caps and counters; cache; pre-run demo; manual fallback |
| Supabase free | Pauses after 1 week of inactivity; no automatic backups; 1 GB storage | Uptime ping; exports; compress images; seed script |
| Vercel Hobby | Non-commercial only; team paused if limits exceeded | Keep traffic low; compress images |
| Clerk | Production domain rule unclear; development instance for demo | Test on day 1 |
| Email codes | Delivery can be slow or land in spam | Pre-created demo accounts |

## Open decisions for the owner

1. Is Docker usable on your machine for local Supabase and pgTAP? If not, use a second free Supabase project for development.
2. Do you accept the 50-AI-calls-per-day plan (no top-up)? It is the plan above.
3. Confirm the development Clerk instance is acceptable for the demo.

---
project: Donation Needs Board
artifact: threat-model.md
version: v1.0
updated: 2026-12-15
---

# Threat model (one page)

| ID | Asset | Actor | Abuse case | Mitigation | Behavior / Rule |
|---|---|---|---|---|---|
| T-01 | Donor phone and address | Organization without a pledge; other donors; scraper | Read contact details they have no reason to see | `private_contacts` in its own table; RLS allows owner and the pledged organization only while the pledge is active; deny by default | B-41, B-42, B-43, B-64 |
| T-02 | Donor trust and donor safety | Fake or abusive organization | Collects donations or contact details under a false identity | Admin approval before visibility; "Not verified" label everywhere; acknowledgement at pledge; report button; admin suspend | B-06, B-07, B-08, B-22, B-50 |
| T-03 | Profiles and roles | Attacker with network access | Forged Clerk webhook creates, changes, or deletes users | Svix signature verified on every request; idempotent by event id; service-role key server-only | B-03 |
| T-04 | Any row (pledges, messages, organizations) | Authenticated user | Privilege escalation to admin or organization; reading or writing others' rows by guessing UUIDs | RLS everywhere; role set once; admin only by owner SQL; functions derive the caller from the token | B-02, B-05, B-24, B-38, B-54 |
| T-05 | Integrity of received counts | Donor or organization | Claim delivery or receipt that did not happen; admin or donor confirms on the organization's behalf | Only the owning organization's confirmation moves received; admin cannot confirm; atomic function | B-30, B-32, B-33 |
| T-06 | Need counts | Concurrent donors, double taps, retries | Over-pledging, duplicate pledges, drifting counts | Row lock in `create_pledge`, check constraint, idempotency key, invariant test | B-25, B-26, B-28 |
| T-07 | Free AI quota (about 50 calls a day) | Any user, scripts | Burn the project's quota so the AI step and the demo fail | Per-user cap 3, global cap 40 with reserve, atomic counter, cache by image hash, manual path always works. Residual risk: many accounts can still exhaust the global cap; accepted, manual form remains | B-20, B-63 |
| T-08 | Pledge data integrity, food safety | Donor with crafted photo; model error | Text in a photo instructs the model; model returns invalid or unsafe claims ("safe to eat") | Zod validation, unknown fields stripped, suggestions only, donor confirms, AI never certifies food; failure falls back to manual | B-19 |
| T-09 | API keys and service-role key | Anyone reading the repo or client bundle | Key leaks via commit, client code, or logs | Server-only env vars, `.env.example` names only, gitleaks, build-output scan | B-55 (Rule: constitution Security) |
| T-10 | Other users' sessions | Malicious text author | Script or markup injected through need, pledge, or chat text | Output escaping by default, no raw HTML rendering, server validation | B-57 |
| T-11 | Donor and organization wellbeing | Harasser or spammer | Abusive or flooding chat messages | Report, block, chat rate limit, admin hide, threads readable by admin only when reported | B-09, B-39, B-40 |
| T-12 | Pledge photos | Outsider; uploader of abusive images | Fetch private photos by guessing paths; upload illegal or personal images | Private bucket, per-folder write policy, party-only read, short signed URLs, type and size checks, reports | B-21, B-58 |
| T-13 | Service availability (free tiers) | Time, traffic | Supabase pauses; storage fills; Vercel team paused | Scheduled health ping, photo compression and retention script, no load tests, data export before submission | B-53 (Rule: dev-contracts 5, 6) |
| T-14 | Donor personal data after leaving | Donor | Data remains after "delete my account" | Idempotent deletion across profile, contacts, photos, messages, and Clerk user | B-52 |
| T-15 | Real people's data in a public demo | Builder error | Real phone numbers or emails appear in demo; seed runs in the wrong environment | Fake contact details only, `ALLOW_SEED` guard, "Demo data" banner | B-48, B-49 |
| T-16 | Personal data in logs | Anyone with log access | Phone, address, or message text ends up in runtime logs | Log ids only; log capture test | B-56 |
| T-17 | Donor photos sent to free AI endpoints | Third-party provider | Free endpoints may train on prompts | Sample or non-personal photos only; notice before first upload; disclosed in privacy notice | B-51 |
| T-18 | Organization contact details | Scraper | Bulk-harvest organization phone and email for spam | Contacts in a table readable only when signed in; anonymous sees city only | B-59 |
| T-19 | Auth integration | Builder or agent error | Deprecated JWT-template method, service-role key used in a user-driven path, table without policy | Constitution rules, owner review of auth and RLS code, meta test that every table has RLS | B-54, B-55 |

## Trust boundaries
1. Browser to Next.js server (untrusted input; Zod validation).
2. Browser to Supabase directly (user token; RLS is the only gate).
3. Next.js server to Supabase with the service-role key (webhook and account deletion only).
4. Next.js server to OpenRouter (photo leaves our control; output untrusted).
5. Clerk to our webhook (signature-verified).
6. Browser to OpenStreetMap tiles (third party sees IP and viewport).

## What is public in the client
Supabase project URL and publishable (anon) key; Clerk publishable key; all public need and organization fields; application code. Nothing else.

## Secrets inventory (names only)
`CLERK_SECRET_KEY`, `CLERK_WEBHOOK_SIGNING_SECRET`, `SUPABASE_SERVICE_ROLE_KEY`, `OPENROUTER_API_KEY`. Public values (not secret): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`. Flags: `ALLOW_SEED`, `AI_MODE` (live or mock).

## Third-party data flows
- Clerk: email address and user id.
- Supabase: all application data, photos, messages.
- OpenRouter and the free model providers: the compressed photo and the need title (nothing personal by rule; sample photos only).
- Vercel: request logs (no personal data by rule).
- OpenStreetMap: tile requests.
- GitHub: code and CI logs (no secrets, no personal data).

## Accepted risks
Anonymous browsing exposes need quantities and organization names. Many-account AI exhaustion (T-07). Admins can read reported threads (T-11). Unregistered but genuine NGOs are approved on admin judgment alone because formal verification is "build later".

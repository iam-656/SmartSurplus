---
project: Donation Needs Board
artifact: dev-contracts.md
version: v1.0
updated: 2026-12-15
---

# Dev contracts

Implementation detail lives only here. Behavior lives in `expected-behavior.md`. Conventions: `snake_case` in SQL; UUID primary keys (`gen_random_uuid()`); `timestamptz` in UTC; all tables have `created_at`. The signed-in user is identified by the Clerk id in `auth.jwt()->>'sub'`, mapped to `profiles.clerk_user_id` by the helper `current_profile_id()`. Functions marked SECURITY DEFINER set `search_path = ''` and re-check the caller inside.

## 1. Data model

Enums: `user_role` (donor, organization, admin); `org_status` (pending, approved, rejected, suspended); `item_category` (clothing, bedding, food, other); `item_condition` (worn, fair, good, new) ordered worst to best; `need_status` (open, closed, fulfilled); `pledge_status` (pledged, delivered, received, rejected, cancelled); `handoff` (dropoff, pickup); `report_target` (need, organization, message, post, profile); `report_reason` (spam, fake, unsafe, abusive, other); `report_status` (open, actioned, dismissed).
Active pledge = status in (pledged, delivered). ASSUMPTION: categories are only these four in v1 (clothes lead the demo; food carries disclaimers).

| Table | Key columns and constraints | Indexes | Read | Write |
|---|---|---|---|---|
| `profiles` | id, clerk_user_id unique not null, role `user_role` (set once), display_name (1-60), city, deleted_at | unique(clerk_user_id) | authenticated: id, display_name, role, city of any non-deleted profile; anon: none | own row via first-login function; webhook (service role) |
| `private_contacts` | profile_id pk fk, phone, address, location geography(Point) | pk | owner; an organization owner while the profile has an active pledge to that organization | owner only |
| `clerk_events` | svix_id pk, received_at | pk | none (service role) | webhook only |
| `organizations` | id, owner_profile_id unique fk, name (2-80), city, location geography(Point) not null, accepted_categories item_category[], status `org_status` default pending, is_demo bool default false, status_reason | gist(location), (status) | anon and authenticated when status = approved; owner always | owner insert/update own non-status columns; status only via admin functions |
| `organization_contacts` | organization_id pk fk, phone, email, address | pk | authenticated when organization approved; owner always; never anon | owner |
| `needs` | id, organization_id fk, category, item_name (1-80), quantity_needed int check 1..10000, quantity_pledged int default 0 check >= 0, quantity_received int default 0 check >= 0, `check (quantity_pledged + quantity_received <= quantity_needed)`, deadline timestamptz, min_condition `item_condition` default worn, condition_rules (<= 500), status `need_status` default open, is_demo | (organization_id), (status, deadline), (category) | anon and authenticated when organization approved and status = open (or fulfilled for the owner); owner always | via functions only (no direct insert/update) |
| `need_dropoff` | need_id pk fk, details (<= 500) | pk | authenticated when the need is visible; owner always; never anon | via `create_need` / `update_need` |
| `pledges` | id, need_id fk, organization_id fk (denormalized), donor_profile_id fk, item_name, quantity int check 1..10000, condition `item_condition`, condition_notes (<= 200), handoff, status `pledge_status` default pledged, photo_path, ai_used bool, ai_suggestion jsonb, acknowledged_unverified_at not null, food_ack_at, actual_quantity int, reject_reason, idempotency_key text, delivered_at, resolved_at | unique(donor_profile_id, idempotency_key); (need_id, status); (organization_id, status); (donor_profile_id) | donor (own); organization owner (own organization's) | via functions only |
| `messages` | id, pledge_id fk, sender_profile_id fk, body (1-1000), hidden bool default false | (pledge_id, created_at) | the pledge's donor and organization owner; admin only where an open report targets a message in that pledge | insert by a party, not blocked, within the rate limit; hide via admin function |
| `blocks` | blocker_id, blocked_id, pk(both) | pk | blocker | blocker |
| `reports` | id, reporter_id fk, target_type, target_id uuid, reason, details (<= 500), status, unique(reporter_id, target_type, target_id) | (status, created_at) | reporter (own); admin (all) | via `POST /api/reports`; admin updates status |
| `admin_actions` | id, admin_id fk, action text, target_type, target_id, note | (created_at) | admin | admin functions |
| `ai_usage_daily` | day date pk, total int | pk | none | `consume_ai_quota` |
| `ai_usage_user` | day date, profile_id fk, count int, pk(day, profile_id) | pk | owner (own count) | `consume_ai_quota` |
| `ai_cache` | image_hash text pk, result jsonb, model text | pk | none (server) | server |
| `weight_table` | category item_category pk, kg_per_item numeric, note text (always "ASSUMPTION" unless a source is added) | pk | anyone | migration only |
| `posts` (P1) | id, organization_id fk, kind (update, thank_you, need_link), body (1-1000), need_id nullable | (organization_id, created_at) | anon and authenticated for approved organizations | approved organization owner |
| `follows` (P1) | follower_id, organization_id, pk(both) | pk | follower | follower |
| `notices` (P1) | id, profile_id, kind, ref_id, read_at | (profile_id, created_at) | owner | system functions |

Storage: private bucket `pledge-photos`, path `<profile_id>/<uuid>.<ext>`. Insert: the donor into their own folder only, 400 KB target, 10 MB hard cap, types jpeg, png, webp. Select: the donor; the organization owner while the pledge is active; an admin only through a report-linked signed URL. Signed URL lifetime 60 minutes.
Realtime: `needs` (progress) and `messages` (chat) channels, both filtered by RLS.

Rate limits stored in the database (serverless has no memory): reports 10 per hour per user (counted from `reports`); chat 30 messages per minute per user (trigger counting `messages`); AI per section 4.

## 2. Migrations (ordered; each creates its tables with RLS in the same file; reversible unless marked)
1. `0001_extensions_enums` - postgis, pgcrypto, all enums. Down: drop types.
2. `0002_profiles_contacts_events` - profiles, private_contacts, clerk_events, `current_profile_id()`, first-login function.
3. `0003_organizations` - organizations, organization_contacts, admin_actions, approval functions.
4. `0004_needs` - needs, need_dropoff, `create_need`, `update_need`, `close_need`, board view `needs_board` (security invoker, computes remaining).
5. `0005_pledges` - pledges, `create_pledge`, `mark_delivered`, `cancel_pledge`, `confirm_pledge`, `reject_pledge`.
6. `0006_chat_safety` - messages, blocks, reports, rate-limit triggers.
7. `0007_ai` - ai_usage_daily, ai_usage_user, ai_cache, `consume_ai_quota`.
8. `0008_storage_policies` - bucket and policies.
9. `0009_impact` - weight_table (seeded), `impact_stats()`.
10. `0010_account_deletion` - `delete_account_data()`. Not reversible (data removal).
11. `0011_ping` - `ping()` for the health route.
12. `0012_p1_social` (P1 only) - posts, follows, notices.
Seed data is a script (`npm run seed`), not a migration. It refuses to run unless `ALLOW_SEED=true`.

## 3. API

Route handlers (Next.js). All JSON. Errors use `{ "error": { "code": "<CODE>", "message": "<human text>", "detail": {} } }`. Authenticated routes read the Clerk session and call Supabase with the user's token.

| Method and path | Auth | Request | Response | Errors |
|---|---|---|---|---|
| `GET /api/health` | none | - | 200 `{status:"ok", db:"ok"\|"down"}` | 503 when db down |
| `POST /api/webhooks/clerk` | Svix signature | Clerk event body | 200 `{ok:true}` | 401 bad signature; 400 malformed |
| `POST /api/ai/pledge-prefill` | donor | `{photo_path, need_id}` | 200 `{suggestion:{item_name, category, quantity, condition, warnings[]}, source:"model"\|"cache", ai_calls_left_today}` | 403 FORBIDDEN; 422 INVALID_INPUT; 429 AI_QUOTA_USER or AI_QUOTA_GLOBAL; 503 AI_UNAVAILABLE |
| `POST /api/ai/need-draft` (P1) | approved organization | `{text}` (<= 300 chars) | 200 `{draft:{category, item_name, quantity, deadline, min_condition, condition_rules}}` | same as above |
| `POST /api/reports` | signed in | `{target_type, target_id, reason, details?}` | 201 `{id}`; repeat returns 200 with the same id | 401; 422; 429 RATE_LIMITED |
| `DELETE /api/account` | signed in | - | 200 `{deleted:true}`; idempotent and retryable | 502 when Clerk deletion fails (retry safe) |

Database RPCs (called with the user token). Each derives the caller from the token, never from a parameter.

| RPC | Caller | Effect | Errors |
|---|---|---|---|
| `create_need(...)`, `update_need(id, ...)`, `close_need(id)` | approved organization owner | validate, write need and `need_dropoff`; update recomputes status (raising quantity reopens a fulfilled need; lowering below received + pledged is refused) | ORG_NOT_APPROVED, FORBIDDEN, INVALID_INPUT |
| `create_pledge(need_id, qty, item_name, condition, notes, handoff, photo_path, ai_used, ai_suggestion, ack_unverified, ack_food, contact?, idempotency_key)` | donor | `select ... for update` on the need; checks status, deadline, organization approved, condition >= min_condition, acknowledgements, qty <= remaining; inserts pledge; adds qty to `quantity_pledged`; stores contact if pickup; idempotent on (donor, key) | NEED_CLOSED, NEED_EXPIRED, ORG_NOT_APPROVED, NEED_FULL, QTY_EXCEEDS_REMAINING (detail.remaining), CONDITION_BELOW_MINIMUM, ACK_REQUIRED, INVALID_INPUT, FORBIDDEN |
| `mark_delivered(pledge_id)` | pledge donor | pledged to delivered | ALREADY_RESOLVED, FORBIDDEN |
| `cancel_pledge(pledge_id)` | pledge donor | active to cancelled; subtracts qty from pledged | ALREADY_RESOLVED, FORBIDDEN |
| `confirm_pledge(pledge_id, actual_qty)` | owning organization owner | locks pledge then need; active to received; `quantity_pledged -= quantity`; `quantity_received += actual_qty`; fulfilled when received >= quantity_needed; refuses if pledged + received would exceed quantity_needed | ALREADY_RESOLVED, EXCEEDS_NEED, INVALID_INPUT, FORBIDDEN |
| `reject_pledge(pledge_id, reason)` | owning organization owner | active to rejected; subtracts qty from pledged | ALREADY_RESOLVED, INVALID_INPUT, FORBIDDEN |
| `approve_organization(id)`, `reject_organization(id, reason)`, `suspend_organization(id, reason)` | admin | status change plus `admin_actions` row | FORBIDDEN |
| `review_report(id, action)` | admin | dismiss, suspend target, or hide message; logs action | FORBIDDEN |
| `consume_ai_quota(kind)` | donor or approved organization | atomically increments user (cap 3) and global (cap 40) for the UTC day, in one statement | AI_QUOTA_USER, AI_QUOTA_GLOBAL |
| `impact_stats()` | anyone | returns pledged, received, needed, fulfilment rate (null when needed = 0), estimated kg, `includes_demo` flag | - |
| `delete_account_data()` | signed in | anonymize profile, delete contacts and photo records, cancel active pledges with count restoration, anonymize messages; organization owner: suspend organization and close needs; idempotent | - |
| `ping()` | anon | returns 1 | - |

Direct table access with RLS (no custom route): insert into `messages`, `blocks`; select from `needs_board`, `organizations`, `pledges`, `messages`.

## 4. Auth and authorization rules

Role x resource x action. "own" = rows belonging to the caller. "party" = the pledge's donor or the pledged organization's owner.

| Resource | Anonymous | Donor | Organization (pending) | Organization (approved) | Admin |
|---|---|---|---|---|---|
| Board, need detail (public fields) | read | read | read own | read | read |
| Organization contacts, need drop-off | none | read (approved orgs) | own | own and others' approved | read |
| Organization profile | read (approved) | read (approved) | create, update own | update own | read, change status |
| Create, edit, close needs | none | none | none | own only | none |
| Create pledge | none | yes | none | none | none |
| Mark delivered, cancel pledge | none | own | none | none | none |
| Confirm or reject pledge | none | none | none | own organization's pledges | **none (human decision of the receiving organization)** |
| Donor private contact | none | own | none | only donors with an active pledge to it | none (v1) |
| Pledge photo | none | own | none | active pledges to it | report-linked only |
| Messages | none | party | none | party | report-linked read; hide |
| Reports | none | create, read own | create | create | read all, update |
| Blocks | none | own | own | own | none |
| Impact stats | read | read | read | read | read |
| Admin actions, AI tables, clerk_events | none | none | none | none | admin_actions read only |
| Role | none | set once at onboarding | set once | set once | set only by owner via SQL |

Rules: deny by default. Service-role key only in the webhook and account-deletion route. Clerk to Supabase uses the third-party auth integration (not the deprecated JWT template). First-login fallback creates the profile idempotently on conflict(clerk_user_id).

## 5. Background jobs and events
- Scheduled GitHub Actions workflow: call `/api/health` every 3 days (keeps the free Supabase project awake) and on the nightly CI run.
- No other jobs. Expiry is computed from `deadline`, not by a job. Photo retention: delete photos 30 days after a pledge is resolved, by a manual script in v1 (ASSUMPTION).
- Events: Clerk webhook (`user.created`, `user.updated`, `user.deleted`); Supabase Realtime on `needs` and `messages`.

## 6. Non-functional
- Latency (p95, seeded data of about 200 needs, normal broadband): board list under 1.5 s; pledge RPC under 500 ms server time; chat delivery under 2 s via realtime, under 10 s via polling (every 5 s).
- AI: timeout 20 s with no retry loop; per user 3 per day, global 40 per day, cache by image hash; model names in config as an ordered fallback list; Zod validates output and strips unknown fields; the server downloads the photo with the user's token.
- Photos compressed on the client to 400 KB or less (longest side 1280 px) before upload.
- Rate limits: reports 10 per hour; chat 30 per minute; AI as above.
- Logging: ids and error codes only. **Never log** phone, email, address, message text, photo paths or URLs, tokens, keys, or full request bodies.
- Retention: see section 5; account deletion is immediate and idempotent.
- Accessibility floor: WCAG AA contrast, 44 px targets, visible focus.
- Hosting limits to respect: no load tests; low traffic; compress images.

## 7. Error codes
`INVALID_INPUT` 422; `FORBIDDEN` 403; `UNAUTHENTICATED` 401; `NEED_CLOSED`, `NEED_EXPIRED`, `NEED_FULL`, `QTY_EXCEEDS_REMAINING`, `ORG_NOT_APPROVED`, `CONDITION_BELOW_MINIMUM`, `ACK_REQUIRED`, `ALREADY_RESOLVED`, `EXCEEDS_NEED` 409/422; `RATE_LIMITED`, `AI_QUOTA_USER`, `AI_QUOTA_GLOBAL` 429; `AI_UNAVAILABLE` 503.

## 8. Traceability (every table, endpoint, RPC is used by at least one behavior)

| Item | Behaviors |
|---|---|
| profiles, clerk_events, webhook | B-01, B-02, B-03, B-52 |
| private_contacts | B-18, B-41, B-42, B-43, B-52, B-56 |
| organizations, organization_contacts, admin_actions | B-04 to B-09, B-59 |
| needs, need_dropoff, create/update/close_need, needs_board | B-10 to B-17, B-27, B-57, B-59 |
| pledges, create_pledge | B-18, B-22, B-23, B-24, B-25, B-26, B-27, B-28 |
| mark_delivered, cancel_pledge | B-35, B-36 |
| confirm_pledge, reject_pledge | B-29 to B-33 |
| messages, blocks | B-37 to B-40 |
| reports, POST /api/reports, review_report | B-09, B-39, B-50 |
| ai_usage_daily, ai_usage_user, ai_cache, consume_ai_quota, POST /api/ai/pledge-prefill | B-18, B-19, B-20 |
| POST /api/ai/need-draft | B-63 |
| weight_table, impact_stats | B-44, B-45 |
| pledge-photos bucket | B-18, B-21, B-58 |
| DELETE /api/account, delete_account_data | B-52 |
| GET /api/health, ping | B-53 |
| posts | B-60, B-61 |
| follows, notices | B-62 |
| seed script | B-48, B-49 |
| RLS meta test, build and log scans | B-54, B-55, B-56 |
| profile pages (P1) | B-64 |

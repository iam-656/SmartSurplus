---
project: Donation Needs Board
artifact: contract-delta.md
iteration: v1.1
updated: 2026-12-16
---

# Contract Delta (v1.1)

## Data Model / Migrations
1. **`follows` table (new, non-breaking):**
   - `id` (uuid, PK), `donor_id` (uuid, FK → `users.id`), `org_id` (uuid, FK → `organizations.id`), `created_at` (timestamptz).
   - Unique constraint on `(donor_id, org_id)`.
   - RLS: donors can `INSERT`/`DELETE`/`SELECT` only their own rows; `org_id` must reference an `approved` organization.
2. **`notifications` table (new, non-breaking):**
   - `id` (uuid, PK), `user_id` (uuid, FK → `users.id`), `type` (text, e.g. `'new_need'`), `payload` (jsonb), `read_at` (timestamptz, nullable), `created_at` (timestamptz).
   - RLS: users can `SELECT` and `UPDATE` (`read_at`) only their own rows.

## API / Route Handlers
- `POST /api/ai/text-to-need` (`F-19`): Accepts `{ text: string }`, enforces `F-06` daily AI quota, returns `{ item, quantity, unit, deadline, condition_notes }`. Non-breaking addition.
- `POST /api/follows` & `DELETE /api/follows/[orgId]` (`F-18`): Idempotent follow/unfollow. Non-breaking addition.
- `GET /api/profiles/[id]/impact` (`F-20`): Returns `{ items_pledged, items_received, fulfilment_rate, estimated_kg }` with no PII. Non-breaking addition.

## Breaking Changes
- **None.** All `v1.1` schema and API additions are additive and backward-compatible with `v1.0`.


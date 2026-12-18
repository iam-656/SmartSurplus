---
project: Donation Needs Board
artifact: test-spec-delta.md
iteration: v1.1
updated: 2026-12-16
---

# Test Spec Delta (v1.1)

No new test tools, platforms, or environments are required. Existing `vitest`, `pgtap`, and `playwright` setup in `test-spec.md` covers `v1.1`.

## New Test Coverage Mapping
- **pgTAP (`supabase/tests/database/`):** RLS policies for `follows` and `notifications` (`B-66`, `B-67`).
- **Integration (`tests/integration/`):** `POST /api/ai/text-to-need` with `AI_MODE=mock` and quota-exhausted fallback (`B-63`, `B-65`).
- **E2E (`tests/acceptance/`):**
  - `B-67`: Unfollow stops future notices (`@smoke`).
  - `B-68`: Profile page empty & privacy states (`@regression`).


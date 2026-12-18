---
project: Donation Needs Board
artifact: hardening-plan.md
updated: 2026-12-16
---

# Hardening Plan (Separate from Feature Work)

## Security
- **RLS & Contact Protection (`F-11`):** Verify pgTAP tests cover `follows` and `notifications` tables and confirm zero PII leakage on `/api/profiles/[id]/impact` (`B-68`).
- **AI Endpoint Abuse (`F-06`, `F-19`):** Verify per-user daily AI quota enforcement on `/api/ai/text-to-need` and ensure `OPENROUTER_API_KEY` is never exposed to client bundles.

## Reliability
- **Concurrency (`F-07`):** Re-run ≥ 15 parallel pledge requests against a need with 10 remaining; assert `0` over-pledges.
- **AI Fallback (`B-65`):** Verify `AI_MODE=mock` and timeout/error paths never block manual need creation.

## Performance & Accessibility
- **Profile Impact Queries (`F-20`):** Ensure impact aggregation queries complete in ≤ 500 ms (p95) without N+1 queries.
- **Responsive & A11y (`F-13`):** Verify 360 px mobile layout and keyboard/screen-reader accessibility on the new Follow button and AI Quick-fill box.

## Test Cleanup
- Keep `@smoke` and `@regression` tags aligned with `test-spec.md` naming (`B-<id>: <behavior title>`).


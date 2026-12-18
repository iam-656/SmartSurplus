---
project: Donation Needs Board
artifact: mvp.md
version: v1.0
updated: 2026-12-15
---

# MVP (v1.0)

## Core assumption being tested
> Organizations will state specific needs (item, quantity, deadline), donors will fill them quickly, and organizations will confirm receipt, so that useful items are matched instead of wasted.

Riskiest parts: A1 (organizations can state needs) and A4 (organizations confirm receipt). Both must be one-tap easy. Also tested: A2 (donors prefer a needs board), A3 (photo pre-fill saves time), A6 (donors accept a "Not verified" label with safeguards). Definitions: `research.md` section 11.

**The core story judges must see working:** organization posts a need, donor pledges with the AI photo step, organization confirms receipt, the progress bar changes, impact numbers update.

## In scope (feature IDs, in order of value)
1. F-13 design tokens and F-01 sign-in and roles (foundation; F-11 policies are written from the first migration)
2. F-02 organization profile, F-03 admin approval
3. F-04 create, edit, close needs
4. F-05 donate board with progress bar and filters
5. F-07 atomic pledge function
6. F-06 pledge flow with AI pre-fill and manual fallback
7. F-08 organization confirms receipt or rejects
8. F-09 donor Status tab
9. F-11 contact protection (completed and proven by database tests)
10. F-12 impact counters
11. F-14 seed data and demo mode
12. F-10 per-pledge chat
13. F-15 safety basics

If P0 is done by end of Fri 12-18, add P1 in this order: F-19, F-20, F-18, F-16 with F-17 together (reverse of the cut order).

## Out of scope (and why)
- F-16 to F-20 (P1): tests no new assumption; only after P0 is stable.
- F-21 to F-26 (P2): cut first; not needed for the core story.
- All *Build later* items in scope.md section 2: each has a trigger that has not fired.
- Everything on the *Never build* list in scope.md (AI verification, money, beneficiary data, bulk messaging, and so on).
- Formal organization verification: v1 uses admin approval plus the "Not verified" label only.
- Courier or delivery integration, pickup scheduling: v1 prefers organization drop-off; pickup is a donor-supplied option handled in chat.

## Success signal (observable, with a number)
Product signals (all must be true at submission):
- The core loop runs end to end in the Playwright journey J-01 on CI, and live in the demo video in under 3 minutes.
- An organization posts a need in 2 minutes or less (median of 5 timed runs by the owner or a tester).
- A pledge completes in about 3 minutes or less with AI and with the manual path (median of 10 timed trials on sample photos).
- 0 over-pledges in the concurrency test (at least 15 parallel pledges against a need with 10 remaining).
- Confirming receipt takes 2 taps or fewer from the Donations tab.

Assumption evidence (record exactly what was done, even if small):
- A1 and A4: at least 1 conversation with a real NGO coordinator, quotes recorded. If it does not happen, the write-up says so.
- A2 and A6: at least 5 people click through the pledge flow and the "Not verified" step, comments recorded.
- A3: seconds saved with and without AI on 10 timed pledges.
- AI accuracy: share of suggestions accepted without edit on a labeled set of about 20 sample photos. Reported honestly; there is no pass threshold (ASSUMPTION: a target of 60 percent or more is a hope, not a gate).

## Suggested slice candidates (thin end-to-end pieces; the IDE finalizes)
Aligned to the checkpoints in scope.md. Each slice includes its tests and its RLS policies.

| Slice | Day (Pakistan) | Contents | Behaviors |
|---|---|---|---|
| S0 | Tue 12-15 | Repo, CI skeleton, Vercel, Clerk and Supabase linked, schema and RLS base, webhook deployed and tested, design tokens, health route | B-01 to B-03, B-53, B-54, B-55 |
| S1 | Wed 12-16 | Org profile, admin approval, needs create/edit/close, board with progress bar and filters, need detail page | B-04 to B-17, B-59 |
| S2 | Thu 12-17 | Atomic pledge function, pledge flow with AI and manual path, AI quota, org confirm and reject, donor Status tab | B-18 to B-36 |
| S3 | Fri 12-18 | Chat with report and block, contact protection tests, impact counters, seed and demo mode, safety basics, a11y and responsive pass | B-37 to B-52, B-56 to B-58 |
| S4 | Sat 12-19 | P1 features that fit; full test run; real-phone and real-inbox checks; feature freeze at night | B-60 to B-64 (only those that fit) |
| S5 | Sun 12-20 | Bug fixes only; video, write-up, README | none new |

Decision rules (from scope.md): if the Clerk and Supabase link fails after a 2-hour time box, switch to Supabase Auth with SMTP; if AI is unreliable, ship the manual path first; if P0 is not done by end of Friday, freeze P1 and P2.

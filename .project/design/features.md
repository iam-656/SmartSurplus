---
project: Donation Needs Board
artifact: features.md
version: v1.0
updated: 2026-12-15
---

# Features

Release values: **MVP** = scope.md tier P0 (never cut). **P1** = scope.md tier P1 (build only after P0 is stable; cut order applies). **later** = not designed in detail; see scope.md.
IDs are permanent. The "scope" column is the item in `scope.md`.

| ID | Feature | User value (1 line) | Release | Scope | Status |
|---|---|---|---|---|---|
| F-01 | Sign-up, sign-in, and role choice (donor or organization) | I can get in with an email code and land on the right home screen. | MVP | P0-1 | planned |
| F-02 | Organization profile with "Not verified" label | Donors see who the organization is and how to reach it, and that it is not verified. | MVP | P0-2 | planned |
| F-03 | Admin approval of organizations and report review | Fake organizations stay invisible until approved; abuse reports get handled. | MVP | P0-3 | planned |
| F-04 | Create, edit, and close needs | An organization states exactly what it needs (item, quantity, deadline, condition rules) in under 2 minutes. | MVP | P0-4 | planned |
| F-05 | Donate board with filters and progress bar | A donor sees what is needed nearby, how much is received, promised, and still missing. | MVP | P0-5 | planned |
| F-06 | Pledge flow with AI photo pre-fill | A donor pledges items in about 3 minutes; AI suggests, the donor corrects. | MVP | P0-6 | planned |
| F-07 | Atomic pledge function | Counts are never wrong; nobody can over-pledge. | MVP | P0-7 | planned |
| F-08 | Organization Donations tab (confirm received or reject) | An organization records what actually arrived; only then does "remaining" drop. | MVP | P0-8 | planned |
| F-09 | Donor Status tab | A donor sees each pledge move from Pledged to Received (or Cancelled), with proof of arrival. | MVP | P0-9 | planned |
| F-10 | Per-pledge chat with report and block | A donor and organization coordinate drop-off in one thread, without sharing phone numbers first. | MVP | P0-10 | planned |
| F-11 | Contact protection (RLS) | My phone and address are visible only to the organization I pledged to, only while the pledge is active. | MVP | P0-11 | planned |
| F-12 | Impact counters | Anyone can see items pledged, received, fulfilment rate, and estimated kg, with assumptions labeled. | MVP | P0-12 | planned |
| F-13 | Responsive UI and design system | The app is usable on a 360 px phone and a laptop, and is accessible. | MVP | P0-13 | planned |
| F-14 | Seed data and demo mode | One command rebuilds a clearly labeled sample world with two ready demo accounts. | MVP | P0-14 | planned |
| F-15 | Safety basics (reports, privacy notice, food disclaimer, account deletion, rate limits) | I can report a problem, read the rules, and delete my account, each within two taps. | MVP | P0-15 | planned |
| F-16 | Feed of organization posts | Donors see updates and thank-yous, nearest first, with a Near me / My interests / All toggle. | P1 | P1-1 | planned |
| F-17 | Organization Post tab | An organization posts an update, thank-you, or link to a need. | P1 | P1-2 | planned |
| F-18 | Following | Donors follow organizations and get an in-app notice of a followed organization's new need. | P1 | P1-3 | planned |
| F-19 | Text-to-need AI for organizations | An organization types "50 blankets by Friday, clean used is fine" and gets an editable need. | P1 | P1-4 | planned |
| F-20 | Donor and organization profile pages with impact numbers | Each person or organization has a page showing their confirmed impact. | P1 | P1-5 | planned |
| F-21 | Public comment threads on posts and needs | Public Q&A on a need, with report and pinned answer. | later | P2-1 | not designed |
| F-22 | Interest-based feed ranking beyond category match | Better feed relevance. | later | P2-2 | not designed |
| F-23 | Organizations following organizations | Organizations discover each other. | later | P2-3 | not designed |
| F-24 | Urdu and right-to-left | Interface in Urdu. Use logical CSS properties now. | later | P2-4 | not designed |
| F-25 | Installable web app (PWA) and polished empty states | Add to home screen. | later | P2-5 | not designed |
| F-26 | Email notifications | Email when a pledge changes. | later | P2-6 | not designed |

Everything in scope.md section 2 (*Build later*: formal verification, couriers, multi-city, surplus-food module, pickup scheduling, ratings, WhatsApp or SMS, native apps, upcycling, rewards, analytics exports, Urdu review, own image model) has no F-ID until its trigger fires.

## Dependencies (build order hints)
- F-11 (contact protection) and F-13 (tokens) are cross-cutting: they ship with the first slice, not at the end.
- F-07 must exist before F-06 can complete a pledge. F-08 needs F-07. F-09 needs F-08.
- F-03 gates F-05: donors only ever see approved organizations.
- F-19 reuses the AI wrapper and quota from F-06.

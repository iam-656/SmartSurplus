# scope.md

- **Project:** Donation Needs Board (working title)
- **Last updated:** 2026-12-15
- **Deadline:** 2026-12-20, 9:00 pm PST = **2026-12-21, about 10:00 am Pakistan time.** Plan to submit by the evening of 2026-12-20 Pakistan time.
- **Rule for the coding agent:** anything not listed under *Build now* is not built. To add a feature, edit this file first.
- **Owner decision (2026-12-15):** the full scope stays in play because the coding agent writes the code. This file keeps that decision and adds a cut order, so features are dropped in a planned way if time runs short.
- **Assumption IDs** (A1–A6) are defined in `research.md` section 11. Risk IDs (R1–R14) are in `research.md` section 10.

## Core assumption this product tests

> **Organizations will state specific needs (item, quantity, deadline), donors will fill them quickly, and organizations will confirm receipt, so that useful items are matched instead of wasted.**

If A1 (organizations can state needs) and A4 (organizations confirm receipt) are false, the product has no content. Everything in the MVP exists to make those two steps one-tap easy and to test them with at least one real person.

**The core story judges must see working:** an organization posts a need → a donor pledges items with an AI-assisted photo step → the organization confirms receipt → the progress bar changes → impact numbers update.

## Why a cut order is still needed

The agent writes code fast, but the owner's time still goes to service setup, reviewing security-critical code, integration debugging, real-device testing, the demo video, and the write-up. Those do not shrink with a faster coder.

---

## 1. BUILD NOW

### Tier P0: MVP (the smallest product that tests the core assumption)

Each item names the assumption or risk it tests. "Enabler" means it tests nothing by itself but the test cannot happen without it.

| # | Feature | Assumption or risk it tests | Done when |
|---|---|---|---|
| P0-1 | Sign-up and sign-in (Clerk email code); choose role (donor or organization); profile row created by webhook with first-login fallback | Enabler for A1, A2 | A new user registers, picks a role, lands on the right home screen |
| P0-2 | Organization profile: name, city, address pin, phone, email, accepted item types, label **"Not verified"** | **A6** (donors accept an unverified label with safeguards); R3 | Profile shows contact details and the label |
| P0-3 | Admin approval page for new organizations; report review | R3 (fake organizations); enabler for A6 | Unapproved organizations are invisible to donors |
| P0-4 | Create, edit, and close needs: category, item, quantity, deadline, condition rules, drop-off details | **A1** (organizations can state needs) | An organization posts a need in under 2 minutes |
| P0-5 | Donate board: needs list with filters (category, distance, urgency) and a received / pledged / remaining progress bar | **A2** (donors prefer a needs board) | Filters work; bars match the data |
| P0-6 | Pledge flow: photo → AI pre-fill (item, quantity, condition) → donor edits → drop-off or pickup → "not verified" acknowledgement → confirm | **A3** (AI pre-fill saves time), A2, A6 | Pledge completes in about 3 minutes; manual path works when AI fails |
| P0-7 | Pledge function in the database: locks the need, rejects over-pledging, keeps counts consistent | R7 (over-pledging); enabler for A4 | Concurrency test passes |
| P0-8 | Organization Donations tab: incoming pledges, donor photo, **Confirm received (actual quantity)** or reject | **A4** (organizations confirm receipt) | Remaining count drops only after confirmation |
| P0-9 | Donor Status tab: timeline per pledge (Pledged → Delivered → Received or Cancelled) | A2, A4 (donor sees proof of arrival) | Statuses match organization actions |
| P0-10 | Per-pledge chat (realtime with polling fallback), with report and block | Enabler for A2 (drop-off coordination); R13 | Two browsers exchange messages |
| P0-11 | **Contact protection (RLS):** donor phone and address visible to an organization only after a pledge to it | R6 (privacy); security basic | Database tests prove it |
| P0-12 | Impact counters: items pledged, received, fulfilment rate, estimated kg (weight table labeled as assumptions) | Measures A1 and A4 in the demo; Theme criterion (35% impact) | Numbers correct; seeded numbers labeled sample data |
| P0-13 | Responsive UI and design system (tokens, signature need card, 360 / 768 / 1280 layouts, accessible controls) | A2 (usable on a phone) | Viewport and accessibility tests pass |
| P0-14 | Seed data and demo mode: sample organizations with **fake** contact details, sample needs, "Demo data" banner, two ready demo accounts | R2 (cold start); keeps demo independent of email delivery | One command rebuilds demo data |
| P0-15 | Safety basics: report buttons, privacy notice, food disclaimer, account deletion, rate limits | R3, R5, R6; security basics | Each reachable in two taps |

### Tier P1: strong additions (once P0 is stable)

| # | Feature | What it supports | Notes |
|---|---|---|---|
| P1-1 | Feed: organization posts (update, thank-you, link to a need), nearest first with simple interest and urgency boost, toggle Near me / My interests / All | Tests no new assumption; supports donor retention and the "welfare service" feel | No engagement-based ranking |
| P1-2 | Organization Post tab to create posts | Feeds P1-1 | Only organizations can post |
| P1-3 | Following: follow organizations; Following tab; in-app notice of a followed organization's new need | Retention; tests whether donors return | Chronological |
| P1-4 | Text-to-need AI for organizations ("50 blankets by Friday, clean used is fine" → editable need) | Strengthens A1 by cutting organization effort | Same wrapper and quota rules as the pledge AI |
| P1-5 | Donor and organization profile pages with impact numbers | Finishes the Profile tab | Minimal fields |

### Tier P2: nice to have (cut first)

| # | Feature | Note |
|---|---|---|
| P2-1 | Public comment threads on posts and needs (two levels deep, report, pin an answer) | Needs moderation |
| P2-2 | Interest-based feed ranking beyond a category match | Simple version in P1-1 is enough |
| P2-3 | Organizations following organizations | Not needed for the core story |
| P2-4 | Urdu and right-to-left | Use logical CSS properties now to keep this cheap |
| P2-5 | Installable web app (PWA) and polished empty states | |
| P2-6 | Email notifications | In-app status is enough |

P1 and P2 items test no assumption on their own, which is the reason they are cut first.

### Cut order and checkpoints

**Cut in this order if time runs short:** P2-6 → P2-5 → P2-4 → P2-3 → P2-2 → P2-1 → P1-5 → P1-4 → P1-3 → P1-1 and P1-2 together. **Never cut P0.**

| Date (Pakistan time) | Target | Decision rule |
|---|---|---|
| Tue 12-15 (today) | Repo, Vercel, Clerk and Supabase connected, schema and RLS, webhook deployed and tested, design tokens | If Clerk ↔ Supabase does not work after a 2-hour time box, switch to Supabase Auth + SMTP |
| Wed 12-16 | P0-2 to P0-5 | |
| Thu 12-17 | P0-6 to P0-9 | If AI is unreliable, ship the manual path first; AI is a pre-fill, not a dependency |
| Fri 12-18 | P0-10 to P0-15 | **P0 must be done by the end of this day**; otherwise freeze P1 and P2 |
| Sat 12-19 | P1 features that fit; full test run; real-phone and real-inbox checks; **feature freeze at night** | Unfinished work is cut |
| Sun 12-20 | Record the 2–3 min video; write-up and Theme paragraph; README; confirm public repo; **submit by evening** | Bug fixes only |
| Mon 12-21 before 10:00 am | Buffer only | |

**Before the deadline, also try to:** speak to at least one NGO coordinator and a few donors (tests A1, A2, A4, A5, A6) and record exactly what was said and done. AI-call budget for the whole project is about 50 calls a day (see `stack-adrs.md` ADR 9), so plan live AI use deliberately.

### Definition of done for any feature
1. Listed in this file. 2. Tests per `stack-adrs.md` (unit, database, end-to-end as relevant). 3. Works at 360 px and 1280 px. 4. Has empty, loading, and error states. 5. Uses no real personal data in demos. 6. Merged through a pull request with green CI.

### Submission checklist (Arbiter Hacks V1, Theme Track)
- [ ] Public repo with README (setup, free services used, how to run, limitations)
- [ ] 2–3 minute demo video (YouTube or Vimeo) showing the core story
- [ ] Written description: what it does, how it was built, what is next
- [ ] Extra Theme paragraph: the waste problem and how success is measured (use `research.md` section 9)
- [ ] Source and year beside every statistic
- [ ] Clear statement that demo data is sample data and organizations are not verified

---

## 2. BUILD LATER (each item has a trigger)

| Feature | Build when (trigger) |
|---|---|
| Formal organization verification (document upload, checks against official sources, periodic re-check, badge levels) | At least 3 real organizations ask to join, or before any public launch beyond the demo |
| Courier or delivery integration | At least 5 completed or failed pledges show that donors could not travel to the organization, and a courier with a documented free or approved API route exists |
| Multi-city and international expansion | One city has at least 10 organizations posting needs weekly; the data model already stores coordinates and country |
| Restaurant, wedding-hall and event surplus-food module | A legal check of the provincial food-authority rules is done and at least one food business and one NGO agree to a pilot (see `research.md` section 7) |
| Pickup scheduling and volunteer logistics | At least 3 organizations name pickup as their main blocker |
| Ratings and reputation | At least 50 completed pledges exist |
| WhatsApp or SMS notifications and chatbot | Organizations ask for it and a free or approved API route is confirmed |
| Native mobile apps | PWA install and usage data show donors want an app |
| Upcycling guidance and tutorial matching (the original idea) | Organizations report items they cannot use and donors ask what else to do with them. A marketplace stays out until payments, delivery and moderation can be handled |
| Rewards, points and badges | After retention data exists; must reward confirmed donations, not volume |
| Advanced analytics and exports for organizations | An organization asks for a report |
| Native-speaker review of Urdu content | The interface is stable and a reviewer is available |
| Fine-tuning our own image model | API accuracy stays below target on the evaluation set and at least 500 labeled photos exist |

## 3. NEVER BUILD (and why)

| Never | Why |
|---|---|
| AI that certifies food as safe or fit to eat | A wrong answer can make someone sick. AI may only warn; the donor is responsible and the organization decides |
| AI or any automatic process that verifies an organization or confirms a donation | Verification and receipt must be human decisions, or the trust claim is false |
| Wording such as "verified", "trusted", "approved by us" or implied partnership unless literally true | Misleads donors and judges |
| Showing a donor's phone or address publicly, or to anyone without a pledge | Safety and privacy |
| Collecting personal data of beneficiaries (names or details of orphans, widows, patients) | Sensitive and unnecessary; organizations post needs, not people |
| Storing government ID numbers, card data, or bank details | Not needed and high risk |
| Handling money in the product | Out of scope and legally sensitive |
| Scraping or bulk-downloading YouTube or other content to train a model | Breaks platform rules and is unnecessary |
| Selling or sharing user data, or advertising | Against the product's purpose and trust |
| Unsolicited bulk messages to organizations or donors | Spam; Pakistan has telecom spam regulations (`research.md` section 7) |
| Real donor photos in demos or tests with free AI models | Free endpoints may train on prompts |
| Claiming real-world impact from sample data | The demo numbers are samples |
| Engagement-maximizing feed ranking, streaks, dark patterns | The product is a service, not an attention platform |
| Real organizations' phone numbers or emails in the public demo without permission | People could be contacted about an unfinished app |
| Paid tools or a card-required plan without the owner's explicit approval | Owner rule: free plans only; a card only if a free trial requires it |

## 4. Change control

- Every change to this file gets a date and a one-line reason at the bottom.
- The coding agent must refuse tasks that conflict with the *Never build* list.
- If a P0 item is at risk, drop a lower tier first and note it here.

**Change log**

- 2026-12-15: Initial version; owner kept full scope; cut order added to protect P0.
- 2026-12-15: Rewritten to the required format: every P0 item names the assumption or risk it tests; every *Build later* item has a trigger; security basics are in P0 (P0-11, P0-15); "no paid tools" added to *Never build*.

---
project: Donation Needs Board
artifact: expected-behavior.md
version: v1.0
updated: 2026-12-15
---

# Expected behavior

Rules: IDs are permanent, never reused or renumbered. `Status`: active | changed (point to new ID) | deprecated. Tags: smoke | regression. `Origin: threat T-xx` means the behavior exists to test a mitigation in `threat-model.md`.
Vocabulary: **active pledge** = status `pledged` or `delivered`. **remaining** = needed - received - pledged (active). Roles: donor, organization (pending or approved), admin, anonymous.
Error codes are defined in `dev-contracts.md`. Numbers marked ASSUMPTION can be corrected by the owner before the IDE sees this file.

---

## F-01 Sign-up, sign-in, role

## B-01 Sign up, choose a role, land on home
- Feature: F-01
- Status: active
- Tags: smoke
- Given a new visitor with an email address
- When they request a code, enter the correct six-digit code, and choose "donor" or "organization"
- Then a profile row with that role exists and they land on the donor Donate board or the organization Needs home
- Error/edge: wrong or expired code shows an error and creates nothing; closing the tab before choosing a role returns them to the role step on next sign-in; if the webhook has not arrived, first login creates the profile row
- Concurrency: webhook and first-login fallback arriving together produce exactly one profile row
- Origin: design

## B-02 Role cannot be escalated or changed by the user
- Feature: F-01
- Status: active
- Tags: regression
- Given a signed-in donor
- When they try to set their own role to admin or organization through the API, or change a role already chosen
- Then the request is rejected with FORBIDDEN and the role is unchanged
- Error/edge: admin is granted only by the owner through SQL, never through the app
- Origin: threat T-04

## B-03 Clerk webhook sync is signed and idempotent
- Feature: F-01
- Status: active
- Tags: regression
- Given a webhook request from Clerk
- When the signature is valid, the matching profile is created or updated; when `user.deleted` arrives, the profile is anonymized
- Then the same event delivered twice changes nothing the second time
- Error/edge: invalid or missing signature returns 401 and changes nothing; unknown event types return 200 and are ignored; malformed body returns 400
- Concurrency: two deliveries of the same event id in parallel produce one effect
- Origin: threat T-03

---

## F-02 Organization profile

## B-04 Organization creates a profile and is shown as "Not verified"
- Feature: F-02
- Status: active
- Tags: smoke
- Given a signed-in user with role organization and no profile yet
- When they submit name, city, address, map pin, phone, email, and accepted item types
- Then the organization exists with status pending, and its name is followed by the label "Not verified" on every screen that shows it
- Error/edge: missing name, city, pin, or contact shows a field-level error and saves nothing; invalid phone or email format is rejected; one organization per account (ASSUMPTION)
- Origin: design

## B-05 Only the owner edits an organization
- Feature: F-02
- Status: active
- Tags: regression
- Given organization X owned by user A, and user B (donor or another organization)
- When B tries to update or delete X
- Then the request is rejected with FORBIDDEN; A's edits succeed and are shown immediately
- Origin: threat T-04

---

## F-03 Admin approval and reports

## B-06 Pending organizations are invisible to donors
- Feature: F-03
- Status: active
- Tags: smoke
- Given an organization with status pending, with a need drafted
- When a donor or anonymous visitor opens the board, searches, or visits the organization or need URL directly
- Then the organization and its needs do not appear and direct URLs return "not found"
- Error/edge: the owner can still see their own pending organization with a "Waiting for approval" notice; empty board shows the empty state, not an error
- Origin: threat T-02

## B-07 Admin approves an organization
- Feature: F-03
- Status: active
- Tags: regression
- Given an admin and a pending organization
- When the admin approves it
- Then its status becomes approved, its needs become visible, and an admin_actions row records who and when
- Error/edge: a non-admin calling approve gets FORBIDDEN; approving an already approved organization is a no-op without error
- Origin: threat T-02

## B-08 Admin rejects or suspends an organization
- Feature: F-03
- Status: active
- Tags: regression
- Given an approved organization with open needs and active pledges
- When the admin suspends it
- Then its needs disappear from the board and new pledges are refused with ORG_NOT_APPROVED; existing pledges stay visible to their donor and the organization with a notice
- Error/edge: suspending logs an admin_actions row; a rejected pending organization sees the reason
- Origin: threat T-02

## B-09 Admin report queue
- Feature: F-03
- Status: active
- Tags: regression
- Given open reports exist
- When an admin opens the report review page
- Then reports are listed newest first with target and reason, and the admin can dismiss a report or suspend the reported organization or hide the reported message
- Error/edge: no open reports shows "No open reports"; non-admins get FORBIDDEN and see no reports
- Origin: threat T-11

---

## F-04 Needs

## B-10 Approved organization creates a need
- Feature: F-04
- Status: active
- Tags: smoke
- Given an approved organization
- When it submits category, item, quantity, deadline, minimum condition, condition rules, and drop-off details (target: under 2 minutes)
- Then the need appears on the board with received 0, pledged 0, remaining equal to quantity
- Error/edge: quantity below 1 or above 10000 rejected; deadline in the past rejected; item over 80 characters rejected; a pending organization cannot create needs (ORG_NOT_APPROVED)
- Origin: design

## B-11 Organization edits a need
- Feature: F-04
- Status: active
- Tags: regression
- Given a need with received 5 and active pledges totaling 10
- When the organization changes the quantity
- Then it may raise it, or lower it down to received plus pledged (15) but not below; text fields and deadline can change
- Error/edge: lowering below 15 returns INVALID_INPUT naming the minimum; raising the quantity of a fulfilled need reopens it; another organization's edit attempt is FORBIDDEN
- Concurrency: an edit and a pledge arriving together keep the invariant: received + pledged never exceeds quantity
- Origin: design

## B-12 Organization closes a need
- Feature: F-04
- Status: active
- Tags: regression
- Given an open need with one active pledge
- When the organization closes the need
- Then it leaves the board, new pledges return NEED_CLOSED, and the existing pledge can still be confirmed or rejected; the donor sees "This need was closed; the organization may still confirm your pledge"
- Error/edge: closing twice is a no-op
- Origin: design

## B-13 Expired and full needs
- Feature: F-04
- Status: active
- Tags: regression
- Given a need whose deadline has passed, and another with remaining 0 but active pledges
- When a donor views the board and the need pages
- Then the expired need is not listed, its page shows "Expired", and pledging returns NEED_EXPIRED; the full need is listed after open needs with a "Fully pledged" badge and a disabled pledge button
- Error/edge: when a pledge on the full need is cancelled or rejected, remaining rises and the button is enabled again; a need with received equal to quantity becomes fulfilled and leaves the board; active pledges on an expired or closed need can still be confirmed
- Origin: design

---

## F-05 Donate board

## B-14 Board lists open needs with a progress bar
- Feature: F-05
- Status: active
- Tags: smoke
- Given approved organizations with open needs
- When a donor opens the Donate tab
- Then each need card shows organization name with "Not verified", city, item, deadline, and a bar with received, pledged, and remaining whose numbers equal the database values
- Error/edge: no needs shows the empty state "No open needs right now"; load failure shows an error with retry
- Origin: design

## B-15 Filters and sorting
- Feature: F-05
- Status: active
- Tags: regression
- Given a board with needs in several categories, distances, and deadlines
- When the donor filters by category, distance (5, 10, 25 km; ASSUMPTION), and urgency (due within 7 days; ASSUMPTION), alone or combined, and sorts by distance or urgency
- Then only matching needs appear, in the chosen order
- Error/edge: location permission denied shows a manual city picker and distance sorting uses the picked city; no match shows "No needs match" with a clear-filters button
- Origin: design

## B-16 Progress updates without reload
- Feature: F-05
- Status: active
- Tags: regression
- Given two donors viewing the same need
- When donor A completes a pledge
- Then donor B's bar shows the new pledged amount within 5 seconds, by realtime or by polling fallback
- Error/edge: realtime disconnected falls back to polling without an error message
- Concurrency: simultaneous pledges all reflect in the final shown numbers
- Origin: design

## B-17 Need detail and share link
- Feature: F-05
- Status: active
- Tags: regression
- Given an approved organization's open need
- When anyone opens `/needs/<id>`
- Then they see item, quantity bar, deadline, condition rules, organization name with "Not verified", and a "Share on WhatsApp" button whose text contains the need title and link and no donor data
- Error/edge: unknown id, pending organization, or hidden need returns "not found"; anonymous visitors see the need but are asked to sign in to pledge
- Origin: design

---

## F-06 Pledge flow

## B-18 Pledge with AI pre-fill
- Feature: F-06
- Status: active
- Tags: smoke
- Given a signed-in donor on an open need and a photo of items
- When they upload the photo, review the AI suggestion (item, quantity, condition), edit it, choose drop-off or pickup, tick the "Not verified" acknowledgement, and confirm
- Then a pledge with status pledged exists, the need's pledged amount rises by the pledged quantity, and the pledge appears in the donor's Status tab (target: about 3 minutes)
- Error/edge: pickup requires address and phone, stored in private contacts; the photo is compressed to 400 KB or less before upload; leaving the flow midway creates nothing
- Origin: design

## B-19 AI failure falls back to the manual form
- Feature: F-06
- Status: active
- Tags: smoke
- Given the AI call times out (20 seconds), errors, returns invalid JSON, or returns fields outside the schema
- When the donor is on the photo step
- Then the manual form is shown with a short message and the pledge can still be completed; invalid fields from the model are discarded, never saved
- Error/edge: text inside the photo that tries to give instructions has no effect beyond the suggested fields; AI output never marks an item as safe or fit to eat, and any food warning is shown as a warning only
- Origin: threat T-08

## B-20 AI quotas and cache
- Feature: F-06
- Status: active
- Tags: regression
- Given a donor who has made 3 AI calls today (UTC day), or a global total of 40
- When they request another suggestion
- Then they get AI_QUOTA_USER or AI_QUOTA_GLOBAL and see the manual form; the same image hash returns the cached suggestion without using quota
- Error/edge: a failed model call still counts against the quota; the next UTC day resets the user count
- Concurrency: 10 parallel requests by one user consume at most 3 calls
- Origin: threat T-07

## B-21 Photo validation
- Feature: F-06
- Status: active
- Tags: regression
- Given a donor choosing a photo
- When the file is not JPEG, PNG, or WebP, or is larger than 10 MB before compression
- Then it is rejected with a clear message and nothing is uploaded
- Error/edge: a file renamed to .jpg with a different real type is rejected; compression failure shows the manual path without a photo (photo optional)
- Origin: threat T-12

## B-22 Required acknowledgements
- Feature: F-06
- Status: active
- Tags: regression
- Given the final step of the pledge flow
- When the donor has not ticked the "This organization is not verified; I choose to donate" box, or, for food items, the food disclaimer box
- Then the confirm button is disabled and a direct API call returns ACK_REQUIRED; the acknowledgement time is stored with the pledge
- Origin: threat T-02

## B-23 Condition below the minimum is blocked
- Feature: F-06
- Status: active
- Tags: regression
- Given a need with minimum condition "good"
- When the donor sets the condition to "worn"
- Then the pledge is refused with CONDITION_BELOW_MINIMUM showing the rule, and the donor may edit the condition or leave
- Origin: design

## B-24 Only donors pledge
- Feature: F-06
- Status: active
- Tags: regression
- Given an organization or admin account, or an anonymous visitor
- When they try to pledge
- Then the pledge button is not offered and a direct call returns FORBIDDEN (anonymous: sign-in required)
- Origin: threat T-04

---

## F-07 Pledge function

## B-25 No over-pledging under concurrency
- Feature: F-07
- Status: active
- Tags: regression
- Given a need with remaining 10
- When 15 donors each pledge 1 at the same moment
- Then exactly 10 pledges succeed, 5 get NEED_FULL, pledged is 10 and remaining is 0
- Error/edge: two donors pledging 6 each: exactly one succeeds and the other gets QTY_EXCEEDS_REMAINING with remaining 4
- Concurrency: this is the concurrency case
- Origin: threat T-06

## B-26 Double submit is idempotent
- Feature: F-07
- Status: active
- Tags: regression
- Given a donor who taps confirm twice or retries after a network error with the same idempotency key
- When both requests reach the server
- Then one pledge exists and both responses return the same pledge id
- Concurrency: the two requests arriving in parallel still produce one pledge
- Origin: threat T-06

## B-27 Pledges to unavailable needs are rejected
- Feature: F-07
- Status: active
- Tags: regression
- Given a need that is closed, expired, from a non-approved organization, or has remaining 0
- When a donor submits a pledge
- Then the response is NEED_CLOSED, NEED_EXPIRED, ORG_NOT_APPROVED, or NEED_FULL respectively and no row or count changes
- Error/edge: quantity 0, negative, or non-integer returns INVALID_INPUT
- Origin: design

## B-28 Count invariant holds
- Feature: F-07
- Status: active
- Tags: regression
- Given any sequence of at least 200 random pledge, cancel, deliver, confirm, reject, and need-edit operations by several actors
- When checked after every operation
- Then need.pledged equals the sum of active pledge quantities, need.received equals the sum of confirmed actual quantities, no count is negative, and received + pledged never exceeds quantity
- Origin: threat T-06

---

## F-08 Organization Donations tab

## B-29 Organization sees its incoming pledges
- Feature: F-08
- Status: active
- Tags: regression
- Given an organization with pledges in several statuses
- When it opens the Donations tab
- Then it sees only its own pledges grouped by status, each with donor display name, donor photo, item, quantity, condition, and drop-off or pickup
- Error/edge: no pledges shows "No donations yet"; another organization's pledges never appear
- Origin: design

## B-30 Confirm received with the actual quantity
- Feature: F-08
- Status: active
- Tags: smoke
- Given a pledge of 10 in status pledged or delivered on a need with quantity 50
- When the organization taps "Confirm received" and enters actual quantity 8
- Then the pledge becomes received with actual 8, the need's received rises by 8, pledged falls by 10, remaining is 42, the donor's timeline shows Received, and impact counters rise by 8 (target: 2 taps)
- Error/edge: actual 0, negative, or non-integer returns INVALID_INPUT; an actual quantity that would push received + pledged above quantity returns EXCEEDS_NEED with a hint to raise the need
- Origin: threat T-05

## B-31 Reject a pledge with a reason
- Feature: F-08
- Status: active
- Tags: regression
- Given an active pledge
- When the organization rejects it with a reason
- Then the pledge becomes rejected, pledged falls by its quantity, remaining rises, and the donor sees the reason
- Error/edge: reason is required (1 to 200 characters)
- Origin: design

## B-32 Resolution races are safe
- Feature: F-08
- Status: active
- Tags: regression
- Given one active pledge
- When the organization double-taps confirm, or confirms in two tabs, or confirms while the donor cancels
- Then exactly one action wins; the loser gets ALREADY_RESOLVED; received is increased at most once and counts stay consistent
- Concurrency: this is the concurrency case
- Origin: threat T-05

## B-33 Only the owning organization resolves a pledge
- Feature: F-08
- Status: active
- Tags: regression
- Given a pledge to organization X
- When the donor, organization Y, or an admin calls confirm or reject
- Then the response is FORBIDDEN and nothing changes (receipt is a human decision by the receiving organization)
- Origin: threat T-05

---

## F-09 Donor Status tab

## B-34 Timeline per pledge
- Feature: F-09
- Status: active
- Tags: smoke
- Given a donor with pledges
- When they open the Status tab
- Then each pledge shows a timeline Pledged, Delivered, Received (with actual quantity) or Cancelled or Rejected (with reason), matching the organization's actions
- Error/edge: no pledges shows "You have not pledged yet" with a link to the board; a donor sees only their own pledges
- Origin: design

## B-35 Donor marks delivered
- Feature: F-09
- Status: active
- Tags: regression
- Given a pledge in status pledged
- When the donor taps "I delivered it"
- Then the status becomes delivered and the organization's Donations tab shows it; delivered does not change need counts
- Error/edge: marking delivered on a resolved pledge returns ALREADY_RESOLVED
- Concurrency: simultaneous deliver and confirm leaves the pledge received
- Origin: design

## B-36 Donor cancels a pledge
- Feature: F-09
- Status: active
- Tags: regression
- Given an active pledge
- When the donor cancels it
- Then the status becomes cancelled, pledged falls by its quantity, remaining rises, and the donor's contact details become hidden from the organization
- Error/edge: cancelling a received or rejected pledge returns ALREADY_RESOLVED
- Origin: design

---

## F-10 Chat

## B-37 Two users exchange messages
- Feature: F-10
- Status: active
- Tags: smoke
- Given a pledge between donor A and organization X
- When A sends "I can come at 5 pm" and X replies
- Then each sees the other's message in the thread within 2 seconds by realtime, or within 10 seconds by polling fallback, in order
- Error/edge: empty or whitespace-only message rejected; over 1000 characters rejected; a thread with no messages shows an empty state
- Origin: design

## B-38 Only the two parties read a thread
- Feature: F-10
- Status: active
- Tags: regression
- Given a pledge thread
- When another donor, another organization, or an anonymous client reads or inserts messages by guessing the pledge id
- Then they get no rows or FORBIDDEN; an admin can read messages only for threads that have an open report
- Origin: threat T-04

## B-39 Block and report in chat
- Feature: F-10
- Status: active
- Tags: regression
- Given an abusive message in a thread
- When the recipient reports the message and blocks the sender
- Then a report is created, and the blocked sender's later messages in threads with the blocker are rejected with FORBIDDEN while the pledge itself remains processable
- Error/edge: a user cannot block themselves; unblocking is not offered in v1 (ASSUMPTION)
- Origin: threat T-11

## B-40 Chat rate limit
- Feature: F-10
- Status: active
- Tags: regression
- Given a user sending messages quickly
- When they send a 31st message within one minute
- Then it is rejected with RATE_LIMITED and the earlier 30 are kept
- Origin: threat T-11

---

## F-11 Contact protection

## B-41 Organization sees donor contact only during an active pledge
- Feature: F-11
- Status: active
- Tags: smoke
- Given donor A with a phone and address on file
- When A has no pledge to organization X, then pledges to X, then the pledge is confirmed, cancelled, or rejected
- Then X cannot read A's phone or address before the pledge, can read them while the pledge is active, and cannot after it is resolved (ASSUMPTION: visible only while pledged or delivered)
- Error/edge: donor display name is visible in the thread; phone and address are not shown in chat text by the system
- Origin: threat T-01

## B-42 Nobody else reads donor contact
- Feature: F-11
- Status: active
- Tags: regression
- Given donor A's contact row
- When an anonymous client, another donor, or a user from an organization A never pledged to queries it, including direct database queries with their token
- Then zero rows are returned; only A and, for active pledges, the pledged organization can read it (admin cannot, except through a report-linked review; ASSUMPTION: admins have no contact access in v1)
- Origin: threat T-01

## B-43 Contact access is per organization
- Feature: F-11
- Status: active
- Tags: regression
- Given donor A with active pledges to organization X only
- When organization Y queries A's contact
- Then Y gets zero rows
- Origin: threat T-01

---

## F-12 Impact counters

## B-44 Counters show correct totals
- Feature: F-12
- Status: active
- Tags: smoke
- Given fixture data with known pledges
- When anyone opens the impact view
- Then items pledged (active plus received), items received (sum of actual quantities), and fulfilment rate (received divided by needed, over open and fulfilled needs) match the fixture values
- Error/edge: no data shows zeros and the rate as "—", never a divide-by-zero or NaN; cancelled and rejected pledges are not counted as pledged
- Origin: design

## B-45 Estimated kilograms are labeled as assumptions
- Feature: F-12
- Status: active
- Tags: regression
- Given received items of several categories
- When the estimate is shown
- Then kg equals the sum of received quantity times the weight-table value, and the figure carries the label "Estimated, based on assumed weights"; a category with no weight is excluded and the note says so
- Origin: design

---

## F-13 Responsive UI

## B-46 Responsive and accessible on key screens
- Feature: F-13
- Status: active
- Tags: smoke
- Given the board, need detail, pledge flow, Donations tab, Status tab, and chat
- When rendered at 360, 768, and 1280 px
- Then there is no horizontal scroll, tap targets are at least 44 px, focus is visible, text contrast meets WCAG AA, and axe reports no serious or critical violations; reduced-motion preference disables animation
- Origin: design

## B-47 Loading, empty, and error states exist
- Feature: F-13
- Status: active
- Tags: regression
- Given the board, Donations, Status, and chat screens
- When data is loading, empty, or a request fails (simulated)
- Then a skeleton, an empty message with a next action, or an error message with a retry button is shown respectively, never a blank screen
- Origin: design

---

## F-14 Seed and demo mode

## B-48 One command rebuilds demo data
- Feature: F-14
- Status: active
- Tags: smoke
- Given an environment with `ALLOW_SEED=true`
- When the seed command runs (twice in a row)
- Then sample organizations (approved, flagged demo, fake contact details), sample needs, and two demo accounts (one donor, one organization) exist, with identical counts after the second run
- Error/edge: without `ALLOW_SEED=true` the command refuses and changes nothing
- Origin: threat T-15

## B-49 Demo labeling
- Feature: F-14
- Status: active
- Tags: regression
- Given any screen showing a demo organization, need, or impact number
- When it is viewed
- Then a "Demo data" banner is visible and impact figures from demo data are labeled "Sample data"; no real organization phone or email is present in demo rows
- Origin: threat T-15

---

## F-15 Safety basics

## B-50 Report anything in two taps, with a limit
- Feature: F-15
- Status: active
- Tags: regression
- Given a need, organization, message, or post
- When a signed-in user taps Report and chooses a reason
- Then a report row exists within two taps; reporting the same target again returns the same report
- Error/edge: the 11th report in an hour returns RATE_LIMITED; anonymous users cannot report (sign-in prompt)
- Origin: threat T-02

## B-51 Notices reachable in two taps
- Feature: F-15
- Status: active
- Tags: regression
- Given any screen
- When the user opens Privacy or the food disclaimer
- Then each is reachable within two taps; the privacy notice states that photos are sent to a third-party AI service, that free models may use prompts, and that donors should upload sample or non-personal photos only; the pledge flow shows this note before the first upload
- Origin: threat T-17

## B-52 Account deletion
- Feature: F-15
- Status: active
- Tags: regression
- Given a donor with an active pledge, a photo, contact details, and messages
- When they delete their account
- Then the profile is anonymized, contact rows and photos are deleted, active pledges are cancelled with need counts restored, messages show "Deleted user", the Clerk user is deleted, and they cannot sign in
- Error/edge: if the Clerk deletion fails the user sees an error and retrying completes without restoring counts twice; an organization owner's deletion suspends the organization and closes its needs
- Concurrency: deletion while the organization confirms the same pledge leaves counts consistent
- Origin: threat T-14

## B-53 Health route
- Feature: F-15
- Status: active
- Tags: smoke
- Given the deployed app
- When `GET /api/health` is called without authentication
- Then it returns 200 with status ok and a database reachability flag, and contains no secrets, user data, or version-sensitive internals
- Error/edge: database unreachable returns 503 with db "down"; the scheduled ping calls this route
- Origin: threat T-13

---

## Cross-cutting security behaviors

## B-54 Row level security is on everywhere
- Feature: F-11
- Status: active
- Tags: regression
- Given the database after all migrations
- When a meta test lists every table in the public schema
- Then every table has RLS enabled and at least one policy (or is deliberately deny-all); the anon role cannot read any table except the approved public needs and organization data
- Error/edge: a new table without RLS fails CI
- Origin: threat T-04

## B-55 No secrets in the client or repo
- Feature: F-11
- Status: active
- Tags: regression
- Given a production build
- When the build-output scan and the secret scan run
- Then the client bundle contains no service-role key, Clerk secret, webhook secret, or OpenRouter key names or values, and git history has no findings
- Origin: threat T-09

## B-56 No personal data in logs
- Feature: F-11
- Status: active
- Tags: regression
- Given a run of the core loop with known phone, email, address, and message text
- When server logs are captured
- Then none of those values or photo URLs appear
- Origin: threat T-16

## B-57 User text is escaped
- Feature: F-04
- Status: active
- Tags: regression
- Given text such as `<script>alert(1)</script>` entered in need, organization, pledge, or chat fields
- When it is displayed to others
- Then it appears as plain text and nothing executes
- Origin: threat T-10

## B-58 Photos are private
- Feature: F-06
- Status: active
- Tags: regression
- Given a pledge photo in storage
- When anyone other than the donor, the pledged organization (while the pledge is active), or an admin handling a report requests the object or a guessed path
- Then access is denied; signed URLs expire after 60 minutes (ASSUMPTION)
- Origin: threat T-12

## B-59 Anonymous visitors see limited fields
- Feature: F-05
- Status: active
- Tags: regression
- Given an anonymous visitor on the board or a need page
- When they read organization or need data
- Then they see name, city, item, quantities, deadline, and rules, but not organization phone, email, street address, or drop-off details, which appear after sign-in (ASSUMPTION: anonymous browsing is allowed so shared links work)
- Origin: threat T-18

---

## P1 behaviors (build only after P0 is stable)

## B-60 Feed ordering and toggle
- Feature: F-16
- Status: active
- Tags: regression
- Given posts from several approved organizations
- When a donor opens the Feed and picks Near me, My interests, or All
- Then posts are ordered nearest first with a simple interest and urgency boost, with no engagement-based ranking; empty feed shows an empty state
- Origin: design

## B-61 Only approved organizations post
- Feature: F-17
- Status: active
- Tags: regression
- Given an approved organization, a pending organization, and a donor
- When each tries to create a post (update, thank-you, or link to a need)
- Then only the approved organization succeeds; others get FORBIDDEN; empty text and over 1000 characters are rejected
- Origin: design

## B-62 Following
- Feature: F-18
- Status: active
- Tags: regression
- Given a donor and an approved organization
- When the donor follows it and the organization publishes a new need
- Then the Following tab lists the organization's items chronologically and an in-app notice appears; unfollow removes both
- Concurrency: double-tapping follow creates one follow row
- Origin: design

## B-63 Text-to-need draft
- Feature: F-19
- Status: active
- Tags: regression
- Given an approved organization typing "50 blankets by Friday, clean used is fine"
- When it requests a draft
- Then an editable need form is pre-filled and nothing is published until the organization confirms; AI failure or quota shows the manual form; it uses the same quota as the pledge AI
- Origin: threat T-07

## B-64 Profile pages show impact
- Feature: F-20
- Status: active
- Tags: regression
- Given a donor and an organization with confirmed pledges
- When their profile pages are opened
- Then each shows confirmed totals; a donor's page never shows phone, address, or email to others
- Origin: threat T-01

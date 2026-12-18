---
project: Donation Needs Board
artifact: behavior-delta.md
iteration: v1.1
updated: 2026-12-16
---

# Behavior Delta (v1.1)

Existing behaviors `B-62` (Following), `B-63` (Text-to-need draft), and `B-64` (Profile pages show impact) in `expected-behavior.md` are **unchanged** and remain active.  
New edge, error, empty, and permission behaviors added for `v1.1` start at `B-65`:

## B-65: Text-to-need AI quota & fallback
- **Feature:** `F-19`
- **Origin:** iteration v1.1
- **Tag:** `regression`
- **Given** an approved organization is on the New Need screen and has exhausted its daily AI quota (or the AI provider times out / returns an error)
- **When** the organization submits free text to generate a need draft
- **Then** the system displays a non-blocking notice ("AI draft unavailable — fill in the form manually") and preserves the manual form without losing any typed text.
- **Permission/Error case:** Unauthenticated or unapproved organizations receive `403 Forbidden` if calling the text-to-need endpoint directly.

## B-66: Following unapproved or non-existent organization
- **Feature:** `F-18`
- **Origin:** iteration v1.1
- **Tag:** `regression`
- **Given** a signed-in donor attempts to follow an organization that is not approved or does not exist
- **When** the follow action is submitted
- **Then** the system rejects the request with `404 Not Found` (or `403 Forbidden` for unapproved) and does not create a follow record.
- **Empty case:** A donor with 0 followed organizations sees an empty state on the Following list with a link to the Donate board.

## B-67: Unfollow stops future notices
- **Feature:** `F-18`
- **Origin:** iteration v1.1
- **Tag:** `smoke`
- **Given** a donor is following an approved organization
- **When** the donor clicks "Unfollow" and the organization subsequently publishes a new need
- **Then** no new in-app notice is created for that donor.

## B-68: Profile page empty & privacy states
- **Feature:** `F-20`
- **Origin:** iteration v1.1
- **Tag:** `regression`
- **Given** a donor or organization has `0` confirmed receipts
- **When** their profile page is viewed
- **Then** impact counters render `0` (not `null` or `NaN`), and no private contact fields (phone, email, address) are exposed to unauthorized viewers.


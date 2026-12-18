---
project: Donation Needs Board
artifact: theme.md
version: v1.0
updated: 2026-12-15
---

# Theme

Produce this before wireframes. Contrast ratios below are hand calculations; confirm with axe before relying on them.

## Subject and audience
A practical needs ledger for people in Pakistani cities who have clothes, blankets, or food to give, and for NGO coordinators handling incoming goods on a phone. Tone: plain, warm, specific, like a well-kept notice board at a community center. Not a charity-fundraising mood board.

## Palette (named hex values and roles)
| Name | Hex | Role |
|---|---|---|
| Paper | `#F7F2E8` | Page background |
| Ink | `#1E2420` | Body text, headings |
| Kiln | `#B8452B` | Primary action, links on Paper (white text on Kiln is about 5.4:1) |
| Pine | `#2F5D50` | Received, success (white on Pine is about 7.5:1) |
| Saffron | `#E0A33A` | Promised (pledged), attention (Ink on Saffron is about 6.7:1) |
| Wool | `#E4D9C3` | Surfaces, borders, remaining segment |
| Slate | `#5B6670` | Secondary text (about 5.2:1 on Paper) |

Dark mode: not in v1.0 (ASSUMPTION; tokens are CSS variables so it can be added). Never rely on color alone: the progress bar segments also carry text labels and distinct fill patterns (solid, diagonal hatch, outline).

## Type
- Headings and big numbers: **Fraunces** (soft serif), weights 600 and 700.
- Body and UI: **Public Sans**, weights 400, 500, 600.
- Load through `next/font` (self-hosted at build, no runtime request to a font host). Fallbacks: Georgia for headings, system-ui for body.
- Scale (px): 14 (captions only), 16 (body minimum), 18, 22, 28, 36. Line height 1.5 body, 1.2 headings. Numbers in the progress ledger use tabular figures.
- Urdu later (F-24): use logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline`, `text-align: start`) now.

## Layout and spacing rules
- 4 px base unit; spacing steps 4, 8, 12, 16, 24, 32, 48.
- Phone (360 px): single column, 16 px side padding, bottom tab bar. Donor tabs: Donate, Status, Profile (P1 adds Feed, Following). Organization tabs: Needs, Donations, Profile (P1 adds Post).
- Tablet (768 px): two-column card grid, bottom bar becomes a top bar.
- Laptop (1280 px): left rail navigation, content max width 1120 px, board as a three-column grid, chat as a side panel.
- One primary action per screen, in Kiln. Destructive actions (cancel, reject, delete) use an outlined style, never Kiln fill.
- Tap targets at least 44 x 44 px.

## Components
- Radius 6 px on cards, inputs, and buttons; 2 px on tags. No pill-shaped everything.
- Borders: 1.5 px Wool-dark (`#CDBF9F`). No drop shadows; elevation is shown with borders. Focus ring: 3 px Ink outline with 2 px offset.
- **Signature need card (the ledger):** top line organization name then a small "Not verified" tag with a visible border; item name in Fraunces; a three-figure ledger "Received 12 · Promised 20 · Still needed 18" with "of 50" beneath; a segmented bar (Pine solid, Saffron hatched, Wool outline) whose segment widths equal the numbers; deadline as plain text ("Needed by Fri 19 Dec"); condition rule as one line; one Kiln button "Pledge items".
- Tags: "Not verified" (always shown next to an organization name), "Demo data", "Fully pledged", "Expired".
- Timeline (Status tab): vertical list, filled dot = reached, outline dot = pending; Received shows the actual quantity.
- Chat: plain bubbles, Paper-on-Wool for the other person, Wool border for you; no avatars beyond initials.
- States (every list and form needs all three):
  - Empty: one sentence plus a next action ("No open needs right now. Check back soon or follow an organization.").
  - Loading: skeletons that match the card shape; no spinners alone.
  - Error: plain sentence, what happened, a Retry button; never a raw error code.
- Copy: specific verbs and real quantities ("Confirm received", "I delivered it"), no exclamation marks, no filler greetings.

## Banned defaults (this project)
- Purple or blue-violet gradients, gradient text, glassmorphism, blur backdrops, glow, neon.
- Inter as the only font; centered hero with a stock illustration; three identical feature cards with icons.
- Emoji used as icons or decoration; generic heart or hands-clasped clip art; stock photos of smiling volunteers.
- Everything pill-shaped; heavy drop shadows; confetti; streaks, badges, points (these are `later` and risk dark patterns).
- Fake testimonials, fake logos, fake partnership claims, lorem ipsum, "Welcome back!" greetings.
- The words "verified", "trusted", or "approved by us" anywhere in the interface.
- Hiding the Clerk "Development mode" badge.

## Quality floor
- Responsive at 360, 768, 1280 px with no horizontal scroll.
- Visible focus on every interactive element; full keyboard operation.
- Text contrast at least 4.5:1 (3:1 for large text and UI borders).
- `prefers-reduced-motion` disables all transitions and animation.
- Images have alt text; form fields have labels; errors are tied to fields with `aria-describedby`.
- Icons come from one set (lucide) at one stroke width, always with a text label on actions.

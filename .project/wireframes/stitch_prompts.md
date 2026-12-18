# Stitch prompts (desktop first)
Paste one prompt per screen into Stitch. Each prompt already includes the shared base block, so it works on its own. Device type: Desktop. Generate SC-06, SC-09 and SC-10 first, as they carry the core loop. Then run the rest in this order: SC-05, SC-11, SC-07, SC-08, SC-01 to SC-04, SC-12 to SC-15. Export each screen as `SC-<id>-<name>.png` and upload it for review.
I added a few lines to the prompts that weren't in the first version, to fix what Stitch got wrong in the three screens I generated:
Chip and tab colors: selected chips and tabs must be Wool with an Ink border and bold text, never Kiln or Pine.
Kiln button: Kiln is only for the single main action per screen or need card.
Disabled button: a need card that can't be pledged shows a disabled Wool button.
Corrections from the canvas fixes:
- Pledge review is two steps, with the confirm button disabled until the box is ticked.
- The Donations buttons must not wrap.
- Status shows rejected, cancelled and closed-need cards.
- The board cards use the item as the heading.
Tip: in Stitch, use one design system for the whole project so screens match. Fraunces may not be offered; pick the closest soft serif and keep Public Sans for body text.

## SC-01 Sign in and role

```
Product: Donation Needs Board, a responsive web app in Pakistan where organizations post specific needs (item, quantity, deadline) and households pledge items to fill them. Audience: donors on low-end Android phones, and NGO coordinators on phones or laptops. Tone: plain, warm and specific, like a well-kept notice board at a community center. Not a charity fundraising mood board.
Design tokens. Page background Paper #F7F2E8. Text Ink #1E2420. Primary action Kiln #B8452B with white text, exactly one per screen. Received Pine #2F5D50. Promised Saffron #E0A33A. Surfaces and the remaining segment Wool #E4D9C3. Secondary text Slate #5B6670. Borders 1.5 px #CDBF9F. Headings and large numbers in Fraunces 600 or 700. Body and UI in Public Sans 400 to 600, 16 px minimum. Corner radius 6 px (tags 2 px). No shadows; use borders for elevation. Tap targets at least 44 px. Destructive actions are outlined, never filled.
Frame: 1280 px wide desktop with left rail navigation (donor: Donate, Status, Profile; organization: Needs, Donations, Profile), content up to 1120 px.
The one memorable element is the need card's ledger: three labeled number columns (Received, Promised, Still needed) above a segmented bar. Pine segment solid, Saffron segment diagonal hatch, Wool segment outlined. Segment widths equal the numbers. Everything else stays quiet.
Every organization name is followed by a small bordered tag reading "Not verified". Demo screens show a "Demo data" banner.
Do not use: purple or blue gradients, gradient text, glass or blur effects, glow; Inter as the only font; a centered hero with a stock illustration; three identical icon cards; emoji or clip-art hearts and hands as icons; pill shapes on everything; drop shadows; confetti, streaks, points or badges; lorem ipsum, fake testimonials or fake logos; the words "verified", "trusted" or "approved by us"; small tracked-out all-caps labels above headings; numbered 01/02/03 markers on content that is not a sequence; a single accented word in headlines; meta text joined with middle dots; arrows added to links; buttons labeled "Submit". Label every button with its real action. Use one line icon set at one stroke width, always with a text label on actions.
Also show these states for the screen where listed: empty (one sentence plus a next action), loading (skeletons shaped like the content), error (what happened plus a Retry button, no error codes).
Selected chips and tabs use a Wool #E4D9C3 fill with an Ink border and bold text, never Kiln or Pine. Kiln is only for the one main action on a screen or on a need card. A card that cannot be pledged shows the same button disabled in Wool with Slate text.

SCREEN: SC-01 Sign in and role.
Job: let a new or returning person sign in with an email code and choose a role once.
Show three steps as three frames. Step 1: heading "Sign in", field "Email address", button "Send code". Step 2: text "Enter the 6-digit code we sent to amna@example.com", six code boxes, link-style button "Send a new code", button "Check code". Error state: "That code is wrong or has expired. Send a new code and try again." Step 3: heading "What do you want to do?", two large option boxes: "Give items to organizations" and "Receive donations for an organization", note "You choose once. You cannot change it later.", button "Continue". Show a small "Development mode" badge in a corner (do not hide it).
```

## SC-02 Organization profile

```
Product: Donation Needs Board, a responsive web app in Pakistan where organizations post specific needs (item, quantity, deadline) and households pledge items to fill them. Audience: donors on low-end Android phones, and NGO coordinators on phones or laptops. Tone: plain, warm and specific, like a well-kept notice board at a community center. Not a charity fundraising mood board.
Design tokens. Page background Paper #F7F2E8. Text Ink #1E2420. Primary action Kiln #B8452B with white text, exactly one per screen. Received Pine #2F5D50. Promised Saffron #E0A33A. Surfaces and the remaining segment Wool #E4D9C3. Secondary text Slate #5B6670. Borders 1.5 px #CDBF9F. Headings and large numbers in Fraunces 600 or 700. Body and UI in Public Sans 400 to 600, 16 px minimum. Corner radius 6 px (tags 2 px). No shadows; use borders for elevation. Tap targets at least 44 px. Destructive actions are outlined, never filled.
Frame: 1280 px wide desktop with left rail navigation (donor: Donate, Status, Profile; organization: Needs, Donations, Profile), content up to 1120 px.
The one memorable element is the need card's ledger: three labeled number columns (Received, Promised, Still needed) above a segmented bar. Pine segment solid, Saffron segment diagonal hatch, Wool segment outlined. Segment widths equal the numbers. Everything else stays quiet.
Every organization name is followed by a small bordered tag reading "Not verified". Demo screens show a "Demo data" banner.
Do not use: purple or blue gradients, gradient text, glass or blur effects, glow; Inter as the only font; a centered hero with a stock illustration; three identical icon cards; emoji or clip-art hearts and hands as icons; pill shapes on everything; drop shadows; confetti, streaks, points or badges; lorem ipsum, fake testimonials or fake logos; the words "verified", "trusted" or "approved by us"; small tracked-out all-caps labels above headings; numbered 01/02/03 markers on content that is not a sequence; a single accented word in headlines; meta text joined with middle dots; arrows added to links; buttons labeled "Submit". Label every button with its real action. Use one line icon set at one stroke width, always with a text label on actions.
Also show these states for the screen where listed: empty (one sentence plus a next action), loading (skeletons shaped like the content), error (what happened plus a Retry button, no error codes).
Selected chips and tabs use a Wool #E4D9C3 fill with an Ink border and bold text, never Kiln or Pine. Kiln is only for the one main action on a screen or on a need card. A card that cannot be pledged shows the same button disabled in Wool with Slate text.

SCREEN: SC-02 Organization profile.
Job: an organization creates its profile; it stays hidden until an admin approves it.
Form fields with labels: Organization name (Al-Noor Welfare Trust), City (Karachi), Address, Map pin (small map with a draggable pin, OpenStreetMap credit), Phone, Email, Accepted item types (chips: Clothing, Bedding, Food, Other). Button "Save profile". Show a top notice in Saffron outline: "Waiting for approval. Donors cannot see your needs until an admin approves this organization." Also a state for rejection: "Not approved. Reason: phone number could not be reached." and field-level errors ("Enter a phone number like 0300 1234567").
```

## SC-03 Admin: approvals and reports

```
Product: Donation Needs Board, a responsive web app in Pakistan where organizations post specific needs (item, quantity, deadline) and households pledge items to fill them. Audience: donors on low-end Android phones, and NGO coordinators on phones or laptops. Tone: plain, warm and specific, like a well-kept notice board at a community center. Not a charity fundraising mood board.
Design tokens. Page background Paper #F7F2E8. Text Ink #1E2420. Primary action Kiln #B8452B with white text, exactly one per screen. Received Pine #2F5D50. Promised Saffron #E0A33A. Surfaces and the remaining segment Wool #E4D9C3. Secondary text Slate #5B6670. Borders 1.5 px #CDBF9F. Headings and large numbers in Fraunces 600 or 700. Body and UI in Public Sans 400 to 600, 16 px minimum. Corner radius 6 px (tags 2 px). No shadows; use borders for elevation. Tap targets at least 44 px. Destructive actions are outlined, never filled.
Frame: 1280 px wide desktop with left rail navigation (donor: Donate, Status, Profile; organization: Needs, Donations, Profile), content up to 1120 px.
The one memorable element is the need card's ledger: three labeled number columns (Received, Promised, Still needed) above a segmented bar. Pine segment solid, Saffron segment diagonal hatch, Wool segment outlined. Segment widths equal the numbers. Everything else stays quiet.
Every organization name is followed by a small bordered tag reading "Not verified". Demo screens show a "Demo data" banner.
Do not use: purple or blue gradients, gradient text, glass or blur effects, glow; Inter as the only font; a centered hero with a stock illustration; three identical icon cards; emoji or clip-art hearts and hands as icons; pill shapes on everything; drop shadows; confetti, streaks, points or badges; lorem ipsum, fake testimonials or fake logos; the words "verified", "trusted" or "approved by us"; small tracked-out all-caps labels above headings; numbered 01/02/03 markers on content that is not a sequence; a single accented word in headlines; meta text joined with middle dots; arrows added to links; buttons labeled "Submit". Label every button with its real action. Use one line icon set at one stroke width, always with a text label on actions.
Also show these states for the screen where listed: empty (one sentence plus a next action), loading (skeletons shaped like the content), error (what happened plus a Retry button, no error codes).
Selected chips and tabs use a Wool #E4D9C3 fill with an Ink border and bold text, never Kiln or Pine. Kiln is only for the one main action on a screen or on a need card. A card that cannot be pledged shows the same button disabled in Wool with Slate text.

SCREEN: SC-03 Admin: approvals and reports.
Job: an admin approves pending organizations and handles reports.
Two sections via tabs "Pending organizations (3)" and "Open reports (2)". Pending row: organization name with "Not verified" tag, city, phone, email, date applied, buttons "Approve" (Kiln) and outlined "Reject with a reason". Report row: reason "Fake", target "Organization: Hamdard Shelter", reporter note, buttons "Dismiss report" and outlined "Suspend organization". Empty state: "No open reports."
```

## SC-04 Organization: Needs list

```
Product: Donation Needs Board, a responsive web app in Pakistan where organizations post specific needs (item, quantity, deadline) and households pledge items to fill them. Audience: donors on low-end Android phones, and NGO coordinators on phones or laptops. Tone: plain, warm and specific, like a well-kept notice board at a community center. Not a charity fundraising mood board.
Design tokens. Page background Paper #F7F2E8. Text Ink #1E2420. Primary action Kiln #B8452B with white text, exactly one per screen. Received Pine #2F5D50. Promised Saffron #E0A33A. Surfaces and the remaining segment Wool #E4D9C3. Secondary text Slate #5B6670. Borders 1.5 px #CDBF9F. Headings and large numbers in Fraunces 600 or 700. Body and UI in Public Sans 400 to 600, 16 px minimum. Corner radius 6 px (tags 2 px). No shadows; use borders for elevation. Tap targets at least 44 px. Destructive actions are outlined, never filled.
Frame: 1280 px wide desktop with left rail navigation (donor: Donate, Status, Profile; organization: Needs, Donations, Profile), content up to 1120 px.
The one memorable element is the need card's ledger: three labeled number columns (Received, Promised, Still needed) above a segmented bar. Pine segment solid, Saffron segment diagonal hatch, Wool segment outlined. Segment widths equal the numbers. Everything else stays quiet.
Every organization name is followed by a small bordered tag reading "Not verified". Demo screens show a "Demo data" banner.
Do not use: purple or blue gradients, gradient text, glass or blur effects, glow; Inter as the only font; a centered hero with a stock illustration; three identical icon cards; emoji or clip-art hearts and hands as icons; pill shapes on everything; drop shadows; confetti, streaks, points or badges; lorem ipsum, fake testimonials or fake logos; the words "verified", "trusted" or "approved by us"; small tracked-out all-caps labels above headings; numbered 01/02/03 markers on content that is not a sequence; a single accented word in headlines; meta text joined with middle dots; arrows added to links; buttons labeled "Submit". Label every button with its real action. Use one line icon set at one stroke width, always with a text label on actions.
Also show these states for the screen where listed: empty (one sentence plus a next action), loading (skeletons shaped like the content), error (what happened plus a Retry button, no error codes).
Selected chips and tabs use a Wool #E4D9C3 fill with an Ink border and bold text, never Kiln or Pine. Kiln is only for the one main action on a screen or on a need card. A card that cannot be pledged shows the same button disabled in Wool with Slate text.

SCREEN: SC-04 Organization: Needs list.
Job: the organization sees its needs and how full each one is.
Header "Your needs", button "Post a need". Cards for: Winter blankets (received 12, promised 20, still needed 18, of 50, needed by Fri 19 Dec), Children's sweaters (closed, 2 pledges still waiting for you), Cooking pots (fulfilled). Each card has buttons "Edit" and "Close need". Empty state: "You have not posted a need yet. Post one so donors can see what you need."
```

## SC-05 New or edit need

```
Product: Donation Needs Board, a responsive web app in Pakistan where organizations post specific needs (item, quantity, deadline) and households pledge items to fill them. Audience: donors on low-end Android phones, and NGO coordinators on phones or laptops. Tone: plain, warm and specific, like a well-kept notice board at a community center. Not a charity fundraising mood board.
Design tokens. Page background Paper #F7F2E8. Text Ink #1E2420. Primary action Kiln #B8452B with white text, exactly one per screen. Received Pine #2F5D50. Promised Saffron #E0A33A. Surfaces and the remaining segment Wool #E4D9C3. Secondary text Slate #5B6670. Borders 1.5 px #CDBF9F. Headings and large numbers in Fraunces 600 or 700. Body and UI in Public Sans 400 to 600, 16 px minimum. Corner radius 6 px (tags 2 px). No shadows; use borders for elevation. Tap targets at least 44 px. Destructive actions are outlined, never filled.
Frame: 1280 px wide desktop with left rail navigation (donor: Donate, Status, Profile; organization: Needs, Donations, Profile), content up to 1120 px.
The one memorable element is the need card's ledger: three labeled number columns (Received, Promised, Still needed) above a segmented bar. Pine segment solid, Saffron segment diagonal hatch, Wool segment outlined. Segment widths equal the numbers. Everything else stays quiet.
Every organization name is followed by a small bordered tag reading "Not verified". Demo screens show a "Demo data" banner.
Do not use: purple or blue gradients, gradient text, glass or blur effects, glow; Inter as the only font; a centered hero with a stock illustration; three identical icon cards; emoji or clip-art hearts and hands as icons; pill shapes on everything; drop shadows; confetti, streaks, points or badges; lorem ipsum, fake testimonials or fake logos; the words "verified", "trusted" or "approved by us"; small tracked-out all-caps labels above headings; numbered 01/02/03 markers on content that is not a sequence; a single accented word in headlines; meta text joined with middle dots; arrows added to links; buttons labeled "Submit". Label every button with its real action. Use one line icon set at one stroke width, always with a text label on actions.
Also show these states for the screen where listed: empty (one sentence plus a next action), loading (skeletons shaped like the content), error (what happened plus a Retry button, no error codes).
Selected chips and tabs use a Wool #E4D9C3 fill with an Ink border and bold text, never Kiln or Pine. Kiln is only for the one main action on a screen or on a need card. A card that cannot be pledged shows the same button disabled in Wool with Slate text.

SCREEN: SC-05 New or edit need.
Job: state a need in under two minutes.
Fields: Category (chips Clothing, Bedding, Food, Other), Item (Winter blankets), Quantity (50), Needed by (Fri 19 Dec), Minimum condition (chips Any, Fair, Good, New), Condition rules (Clean, used is fine), Drop-off details (Gate 2, 10 am to 5 pm). Desktop: a live preview of the need card beside the form, titled "How donors will see it". Button "Post need". Edit mode error: "Quantity cannot go below 15, the amount already received and promised." Include a text box above the form, "Describe it in one line" with button "Draft from text" only in a separate P1 variant.
```

## SC-06 Donate board

```
Product: Donation Needs Board, a responsive web app in Pakistan where organizations post specific needs (item, quantity, deadline) and households pledge items to fill them. Audience: donors on low-end Android phones, and NGO coordinators on phones or laptops. Tone: plain, warm and specific, like a well-kept notice board at a community center. Not a charity fundraising mood board.
Design tokens. Page background Paper #F7F2E8. Text Ink #1E2420. Primary action Kiln #B8452B with white text, exactly one per screen. Received Pine #2F5D50. Promised Saffron #E0A33A. Surfaces and the remaining segment Wool #E4D9C3. Secondary text Slate #5B6670. Borders 1.5 px #CDBF9F. Headings and large numbers in Fraunces 600 or 700. Body and UI in Public Sans 400 to 600, 16 px minimum. Corner radius 6 px (tags 2 px). No shadows; use borders for elevation. Tap targets at least 44 px. Destructive actions are outlined, never filled.
Frame: 1280 px wide desktop with left rail navigation (donor: Donate, Status, Profile; organization: Needs, Donations, Profile), content up to 1120 px.
The one memorable element is the need card's ledger: three labeled number columns (Received, Promised, Still needed) above a segmented bar. Pine segment solid, Saffron segment diagonal hatch, Wool segment outlined. Segment widths equal the numbers. Everything else stays quiet.
Every organization name is followed by a small bordered tag reading "Not verified". Demo screens show a "Demo data" banner.
Do not use: purple or blue gradients, gradient text, glass or blur effects, glow; Inter as the only font; a centered hero with a stock illustration; three identical icon cards; emoji or clip-art hearts and hands as icons; pill shapes on everything; drop shadows; confetti, streaks, points or badges; lorem ipsum, fake testimonials or fake logos; the words "verified", "trusted" or "approved by us"; small tracked-out all-caps labels above headings; numbered 01/02/03 markers on content that is not a sequence; a single accented word in headlines; meta text joined with middle dots; arrows added to links; buttons labeled "Submit". Label every button with its real action. Use one line icon set at one stroke width, always with a text label on actions.
Also show these states for the screen where listed: empty (one sentence plus a next action), loading (skeletons shaped like the content), error (what happened plus a Retry button, no error codes).
Selected chips and tabs use a Wool #E4D9C3 fill with an Ink border and bold text, never Kiln or Pine. Kiln is only for the one main action on a screen or on a need card. A card that cannot be pledged shows the same button disabled in Wool with Slate text.

SCREEN: SC-06 Donate board.
Job: a donor sees what is needed nearby and how much is missing.
Header "Donate". Filter chips: Category, Distance (5, 10, 25 km), Due this week; sort control "Nearest first". Need cards: Winter blankets from Al-Noor Welfare Trust (Karachi, 3.2 km; received 12, promised 20, still needed 18 of 50; needed by Fri 19 Dec; "Clean, used is fine"); Children's sweaters from Hamdard Shelter (received 0, promised 8, still needed 22 of 30; needed by Wed 24 Dec; "Good condition or better"); Cooking pots from Al-Noor Welfare Trust with a "Fully pledged" tag and a disabled button. Each card: button "Pledge items". Phone: single column; desktop: three-column grid. States: empty "No open needs right now. Check back soon." filtered empty "No needs match these filters" with "Clear filters"; location denied "Choose your city" with a city picker.
Cards, exact: Al-Noor Welfare Trust, Karachi, 3.2 km, Winter blankets, 12/20/18 of 50, needed by Fri 19 Dec, Clean, used is fine. Hamdard Shelter, 5.8 km, Children's sweaters, 0/8/22 of 30, Wed 24 Dec, Good or better. Bait-ul-Sukoon, 7.1 km, Wool socks, 25/5/10 of 40, Sun 21 Dec, Any condition. Roshni Care Home, 9.4 km, Adult jackets, 3/12/15 of 30, Tue 23 Dec, Good or better. Al-Noor Welfare Trust, Cooking pots, 40/10/0 of 50, Mon 22 Dec, with a Fully pledged tag and a disabled button. Hamdard Shelter, School bags, 6/4/20 of 30, Thu 25 Dec, New or good. Heading is the item name, never the deadline.
```

## SC-07 Need detail

```
Product: Donation Needs Board, a responsive web app in Pakistan where organizations post specific needs (item, quantity, deadline) and households pledge items to fill them. Audience: donors on low-end Android phones, and NGO coordinators on phones or laptops. Tone: plain, warm and specific, like a well-kept notice board at a community center. Not a charity fundraising mood board.
Design tokens. Page background Paper #F7F2E8. Text Ink #1E2420. Primary action Kiln #B8452B with white text, exactly one per screen. Received Pine #2F5D50. Promised Saffron #E0A33A. Surfaces and the remaining segment Wool #E4D9C3. Secondary text Slate #5B6670. Borders 1.5 px #CDBF9F. Headings and large numbers in Fraunces 600 or 700. Body and UI in Public Sans 400 to 600, 16 px minimum. Corner radius 6 px (tags 2 px). No shadows; use borders for elevation. Tap targets at least 44 px. Destructive actions are outlined, never filled.
Frame: 1280 px wide desktop with left rail navigation (donor: Donate, Status, Profile; organization: Needs, Donations, Profile), content up to 1120 px.
The one memorable element is the need card's ledger: three labeled number columns (Received, Promised, Still needed) above a segmented bar. Pine segment solid, Saffron segment diagonal hatch, Wool segment outlined. Segment widths equal the numbers. Everything else stays quiet.
Every organization name is followed by a small bordered tag reading "Not verified". Demo screens show a "Demo data" banner.
Do not use: purple or blue gradients, gradient text, glass or blur effects, glow; Inter as the only font; a centered hero with a stock illustration; three identical icon cards; emoji or clip-art hearts and hands as icons; pill shapes on everything; drop shadows; confetti, streaks, points or badges; lorem ipsum, fake testimonials or fake logos; the words "verified", "trusted" or "approved by us"; small tracked-out all-caps labels above headings; numbered 01/02/03 markers on content that is not a sequence; a single accented word in headlines; meta text joined with middle dots; arrows added to links; buttons labeled "Submit". Label every button with its real action. Use one line icon set at one stroke width, always with a text label on actions.
Also show these states for the screen where listed: empty (one sentence plus a next action), loading (skeletons shaped like the content), error (what happened plus a Retry button, no error codes).
Selected chips and tabs use a Wool #E4D9C3 fill with an Ink border and bold text, never Kiln or Pine. Kiln is only for the one main action on a screen or on a need card. A card that cannot be pledged shows the same button disabled in Wool with Slate text.

SCREEN: SC-07 Need detail.
Job: show one need in full, with a link to share.
Large ledger and bar, deadline, condition rules, organization name with "Not verified" tag and city, drop-off details (visible only when signed in; otherwise "Sign in to see the drop-off address and phone"), buttons "Pledge items" and outlined "Share on WhatsApp", link "Report this need". States: anonymous visitor, "This need has expired", "This need was closed", "Fully pledged".
```

## SC-08 Pledge step 1: photo

```
Product: Donation Needs Board, a responsive web app in Pakistan where organizations post specific needs (item, quantity, deadline) and households pledge items to fill them. Audience: donors on low-end Android phones, and NGO coordinators on phones or laptops. Tone: plain, warm and specific, like a well-kept notice board at a community center. Not a charity fundraising mood board.
Design tokens. Page background Paper #F7F2E8. Text Ink #1E2420. Primary action Kiln #B8452B with white text, exactly one per screen. Received Pine #2F5D50. Promised Saffron #E0A33A. Surfaces and the remaining segment Wool #E4D9C3. Secondary text Slate #5B6670. Borders 1.5 px #CDBF9F. Headings and large numbers in Fraunces 600 or 700. Body and UI in Public Sans 400 to 600, 16 px minimum. Corner radius 6 px (tags 2 px). No shadows; use borders for elevation. Tap targets at least 44 px. Destructive actions are outlined, never filled.
Frame: 1280 px wide desktop with left rail navigation (donor: Donate, Status, Profile; organization: Needs, Donations, Profile), content up to 1120 px.
The one memorable element is the need card's ledger: three labeled number columns (Received, Promised, Still needed) above a segmented bar. Pine segment solid, Saffron segment diagonal hatch, Wool segment outlined. Segment widths equal the numbers. Everything else stays quiet.
Every organization name is followed by a small bordered tag reading "Not verified". Demo screens show a "Demo data" banner.
Do not use: purple or blue gradients, gradient text, glass or blur effects, glow; Inter as the only font; a centered hero with a stock illustration; three identical icon cards; emoji or clip-art hearts and hands as icons; pill shapes on everything; drop shadows; confetti, streaks, points or badges; lorem ipsum, fake testimonials or fake logos; the words "verified", "trusted" or "approved by us"; small tracked-out all-caps labels above headings; numbered 01/02/03 markers on content that is not a sequence; a single accented word in headlines; meta text joined with middle dots; arrows added to links; buttons labeled "Submit". Label every button with its real action. Use one line icon set at one stroke width, always with a text label on actions.
Also show these states for the screen where listed: empty (one sentence plus a next action), loading (skeletons shaped like the content), error (what happened plus a Retry button, no error codes).
Selected chips and tabs use a Wool #E4D9C3 fill with an Ink border and bold text, never Kiln or Pine. Kiln is only for the one main action on a screen or on a need card. A card that cannot be pledged shows the same button disabled in Wool with Slate text.

SCREEN: SC-08 Pledge step 1: photo.
Job: choose a photo and let AI suggest the item.
Step indicator "Step 1 of 2". Photo box with buttons "Take a photo" and "Choose from gallery". Notice before first upload: "Photos are sent to a third-party AI service. Free models may keep prompts. Upload sample or non-personal photos only." Button "Use this photo". States: "Reading your photo" with skeleton fields; failure "We could not read the photo. Fill in the details yourself." with button "Enter details"; quota "You have used today's 3 photo checks. Fill in the details yourself."; "Only JPEG, PNG or WebP files up to 10 MB."
```

## SC-09 Pledge step 2: review and confirm

```
Product: Donation Needs Board, a responsive web app in Pakistan where organizations post specific needs (item, quantity, deadline) and households pledge items to fill them. Audience: donors on low-end Android phones, and NGO coordinators on phones or laptops. Tone: plain, warm and specific, like a well-kept notice board at a community center. Not a charity fundraising mood board.
Design tokens. Page background Paper #F7F2E8. Text Ink #1E2420. Primary action Kiln #B8452B with white text, exactly one per screen. Received Pine #2F5D50. Promised Saffron #E0A33A. Surfaces and the remaining segment Wool #E4D9C3. Secondary text Slate #5B6670. Borders 1.5 px #CDBF9F. Headings and large numbers in Fraunces 600 or 700. Body and UI in Public Sans 400 to 600, 16 px minimum. Corner radius 6 px (tags 2 px). No shadows; use borders for elevation. Tap targets at least 44 px. Destructive actions are outlined, never filled.
Frame: 1280 px wide desktop with left rail navigation (donor: Donate, Status, Profile; organization: Needs, Donations, Profile), content up to 1120 px.
The one memorable element is the need card's ledger: three labeled number columns (Received, Promised, Still needed) above a segmented bar. Pine segment solid, Saffron segment diagonal hatch, Wool segment outlined. Segment widths equal the numbers. Everything else stays quiet.
Every organization name is followed by a small bordered tag reading "Not verified". Demo screens show a "Demo data" banner.
Do not use: purple or blue gradients, gradient text, glass or blur effects, glow; Inter as the only font; a centered hero with a stock illustration; three identical icon cards; emoji or clip-art hearts and hands as icons; pill shapes on everything; drop shadows; confetti, streaks, points or badges; lorem ipsum, fake testimonials or fake logos; the words "verified", "trusted" or "approved by us"; small tracked-out all-caps labels above headings; numbered 01/02/03 markers on content that is not a sequence; a single accented word in headlines; meta text joined with middle dots; arrows added to links; buttons labeled "Submit". Label every button with its real action. Use one line icon set at one stroke width, always with a text label on actions.
Also show these states for the screen where listed: empty (one sentence plus a next action), loading (skeletons shaped like the content), error (what happened plus a Retry button, no error codes).
Selected chips and tabs use a Wool #E4D9C3 fill with an Ink border and bold text, never Kiln or Pine. Kiln is only for the one main action on a screen or on a need card. A card that cannot be pledged shows the same button disabled in Wool with Slate text.

SCREEN: SC-09 Pledge step 2: review and confirm.
Job: check the AI suggestion, choose hand-off, acknowledge, confirm.
Step indicator "Step 2 of 2". Photo thumbnail, note "Suggested by AI. Check every field." Fields: Item (Wool blanket), Quantity (6), Condition (Good). Hand-off choice "Drop off" or "Pickup" (pickup reveals Address and Phone fields). Need summary with ledger (desktop: side panel). Food variant shows an extra checkbox "I understand I am responsible for the food's safety." Required checkbox "This organization is not verified. I choose to donate." Button "Confirm pledge". Error messages: "Only 4 are still needed. Lower the quantity." and "This need asks for good condition or better. Change the condition or choose another need."
Breadcrumb text: Donate / Winter blankets / Pledge, step 2 of 2. Confirm pledge is disabled until the box is ticked, with the line: Tick the box to continue. If AI failed, fill the fields yourself. Under the hand-off choice add: Pickup asks for your address and phone. Only this organization sees them while the pledge is open. Right column: the need summary card with the ledger, Condition rule and Drop-off details.
```

## SC-10 Organization: Donations tab

```
Product: Donation Needs Board, a responsive web app in Pakistan where organizations post specific needs (item, quantity, deadline) and households pledge items to fill them. Audience: donors on low-end Android phones, and NGO coordinators on phones or laptops. Tone: plain, warm and specific, like a well-kept notice board at a community center. Not a charity fundraising mood board.
Design tokens. Page background Paper #F7F2E8. Text Ink #1E2420. Primary action Kiln #B8452B with white text, exactly one per screen. Received Pine #2F5D50. Promised Saffron #E0A33A. Surfaces and the remaining segment Wool #E4D9C3. Secondary text Slate #5B6670. Borders 1.5 px #CDBF9F. Headings and large numbers in Fraunces 600 or 700. Body and UI in Public Sans 400 to 600, 16 px minimum. Corner radius 6 px (tags 2 px). No shadows; use borders for elevation. Tap targets at least 44 px. Destructive actions are outlined, never filled.
Frame: 1280 px wide desktop with left rail navigation (donor: Donate, Status, Profile; organization: Needs, Donations, Profile), content up to 1120 px.
The one memorable element is the need card's ledger: three labeled number columns (Received, Promised, Still needed) above a segmented bar. Pine segment solid, Saffron segment diagonal hatch, Wool segment outlined. Segment widths equal the numbers. Everything else stays quiet.
Every organization name is followed by a small bordered tag reading "Not verified". Demo screens show a "Demo data" banner.
Do not use: purple or blue gradients, gradient text, glass or blur effects, glow; Inter as the only font; a centered hero with a stock illustration; three identical icon cards; emoji or clip-art hearts and hands as icons; pill shapes on everything; drop shadows; confetti, streaks, points or badges; lorem ipsum, fake testimonials or fake logos; the words "verified", "trusted" or "approved by us"; small tracked-out all-caps labels above headings; numbered 01/02/03 markers on content that is not a sequence; a single accented word in headlines; meta text joined with middle dots; arrows added to links; buttons labeled "Submit". Label every button with its real action. Use one line icon set at one stroke width, always with a text label on actions.
Also show these states for the screen where listed: empty (one sentence plus a next action), loading (skeletons shaped like the content), error (what happened plus a Retry button, no error codes).
Selected chips and tabs use a Wool #E4D9C3 fill with an Ink border and bold text, never Kiln or Pine. Kiln is only for the one main action on a screen or on a need card. A card that cannot be pledged shows the same button disabled in Wool with Slate text.

SCREEN: SC-10 Organization: Donations tab.
Job: record what actually arrived.
Tabs "To receive (2)", "Received", "Rejected". Pledge card: donor name Aisha K., "Delivered today", photo thumbnail, "Wool blanket x 10, condition good, drop-off", field "Actual quantity received" (8), buttons "Confirm received" (Kiln) and outlined "Reject with a reason", line "Still needed drops only after you confirm." Donor phone and address shown only on pickup pledges, with a note "Visible while this pledge is open." Errors: "8 would go over the 50 needed. Raise the quantity of this need first." and "This pledge was already handled." Desktop: chat panel on the right (see SC-12). Empty: "No donations yet."
Two pledge cards. Card 1: Aisha K., Delivered today, Drop-off, photo placeholder, Wool blanket x 10, Condition: good, note: Drop-off, so no contact details are shared; field Actual quantity received 8; buttons Confirm received and Reject with a reason must not wrap; line: Still needed drops only after you confirm. Card 2: Bilal R., Pledged, Pickup, Blanket x 4, note: Phone and address visible while this pledge is open, same two buttons. Chat side panel on the right with Aisha K. messages and two real 44 px outlined buttons Report and Block under the message box.
```

## SC-11 Donor: Status tab

```
Product: Donation Needs Board, a responsive web app in Pakistan where organizations post specific needs (item, quantity, deadline) and households pledge items to fill them. Audience: donors on low-end Android phones, and NGO coordinators on phones or laptops. Tone: plain, warm and specific, like a well-kept notice board at a community center. Not a charity fundraising mood board.
Design tokens. Page background Paper #F7F2E8. Text Ink #1E2420. Primary action Kiln #B8452B with white text, exactly one per screen. Received Pine #2F5D50. Promised Saffron #E0A33A. Surfaces and the remaining segment Wool #E4D9C3. Secondary text Slate #5B6670. Borders 1.5 px #CDBF9F. Headings and large numbers in Fraunces 600 or 700. Body and UI in Public Sans 400 to 600, 16 px minimum. Corner radius 6 px (tags 2 px). No shadows; use borders for elevation. Tap targets at least 44 px. Destructive actions are outlined, never filled.
Frame: 1280 px wide desktop with left rail navigation (donor: Donate, Status, Profile; organization: Needs, Donations, Profile), content up to 1120 px.
The one memorable element is the need card's ledger: three labeled number columns (Received, Promised, Still needed) above a segmented bar. Pine segment solid, Saffron segment diagonal hatch, Wool segment outlined. Segment widths equal the numbers. Everything else stays quiet.
Every organization name is followed by a small bordered tag reading "Not verified". Demo screens show a "Demo data" banner.
Do not use: purple or blue gradients, gradient text, glass or blur effects, glow; Inter as the only font; a centered hero with a stock illustration; three identical icon cards; emoji or clip-art hearts and hands as icons; pill shapes on everything; drop shadows; confetti, streaks, points or badges; lorem ipsum, fake testimonials or fake logos; the words "verified", "trusted" or "approved by us"; small tracked-out all-caps labels above headings; numbered 01/02/03 markers on content that is not a sequence; a single accented word in headlines; meta text joined with middle dots; arrows added to links; buttons labeled "Submit". Label every button with its real action. Use one line icon set at one stroke width, always with a text label on actions.
Also show these states for the screen where listed: empty (one sentence plus a next action), loading (skeletons shaped like the content), error (what happened plus a Retry button, no error codes).
Selected chips and tabs use a Wool #E4D9C3 fill with an Ink border and bold text, never Kiln or Pine. Kiln is only for the one main action on a screen or on a need card. A card that cannot be pledged shows the same button disabled in Wool with Slate text.

SCREEN: SC-11 Donor: Status tab.
Job: show each pledge's progress and proof of arrival.
Cards per pledge with a timeline: filled dot Pledged 14 Dec, filled dot Delivered 15 Dec, filled dot Received 15 Dec "Organization confirmed 8 of 10". Second card: Children's sweaters x 4, Pledged filled, Delivered and Received outlined, buttons "I delivered it" and outlined "Cancel pledge". Rejected variant: "Rejected: already fully stocked". Closed-need note: "This need was closed. The organization may still confirm your pledge." Button "Open chat". Empty: "You have not pledged yet" with a link "See open needs".
Show four cards: Winter blankets x 10 (Pledged 14 Dec, Delivered 15 Dec, Received 15 Dec, Organization confirmed 8 of 10, button Open chat); Children's sweaters x 4 (Pledged 16 Dec, Delivered and Received outlined, buttons I delivered it and outlined Cancel pledge); Cooking pots x 2 (Rejected: Already fully stocked); Wool socks x 12 (Cancelled by you on 13 Dec); and a note on another card: This need was closed. The organization may still confirm your pledge.
```

## SC-12 Pledge chat

```
Product: Donation Needs Board, a responsive web app in Pakistan where organizations post specific needs (item, quantity, deadline) and households pledge items to fill them. Audience: donors on low-end Android phones, and NGO coordinators on phones or laptops. Tone: plain, warm and specific, like a well-kept notice board at a community center. Not a charity fundraising mood board.
Design tokens. Page background Paper #F7F2E8. Text Ink #1E2420. Primary action Kiln #B8452B with white text, exactly one per screen. Received Pine #2F5D50. Promised Saffron #E0A33A. Surfaces and the remaining segment Wool #E4D9C3. Secondary text Slate #5B6670. Borders 1.5 px #CDBF9F. Headings and large numbers in Fraunces 600 or 700. Body and UI in Public Sans 400 to 600, 16 px minimum. Corner radius 6 px (tags 2 px). No shadows; use borders for elevation. Tap targets at least 44 px. Destructive actions are outlined, never filled.
Frame: 1280 px wide desktop with left rail navigation (donor: Donate, Status, Profile; organization: Needs, Donations, Profile), content up to 1120 px.
The one memorable element is the need card's ledger: three labeled number columns (Received, Promised, Still needed) above a segmented bar. Pine segment solid, Saffron segment diagonal hatch, Wool segment outlined. Segment widths equal the numbers. Everything else stays quiet.
Every organization name is followed by a small bordered tag reading "Not verified". Demo screens show a "Demo data" banner.
Do not use: purple or blue gradients, gradient text, glass or blur effects, glow; Inter as the only font; a centered hero with a stock illustration; three identical icon cards; emoji or clip-art hearts and hands as icons; pill shapes on everything; drop shadows; confetti, streaks, points or badges; lorem ipsum, fake testimonials or fake logos; the words "verified", "trusted" or "approved by us"; small tracked-out all-caps labels above headings; numbered 01/02/03 markers on content that is not a sequence; a single accented word in headlines; meta text joined with middle dots; arrows added to links; buttons labeled "Submit". Label every button with its real action. Use one line icon set at one stroke width, always with a text label on actions.
Also show these states for the screen where listed: empty (one sentence plus a next action), loading (skeletons shaped like the content), error (what happened plus a Retry button, no error codes).
Selected chips and tabs use a Wool #E4D9C3 fill with an Ink border and bold text, never Kiln or Pine. Kiln is only for the one main action on a screen or on a need card. A card that cannot be pledged shows the same button disabled in Wool with Slate text.

SCREEN: SC-12 Pledge chat.
Job: a donor and an organization coordinate drop-off.
Header "Chat with Aisha K.", sub line "About: Wool blanket x 10". Bubbles: other person on Wool background, own messages outlined; initials only, no avatars. Messages: "I can come at 5 pm." / "Gate 2 is open until 5." Input "Write a message" with button "Send". Menu on a message: "Report", "Block". States: empty "No messages yet. Say when you can bring the items."; "You are sending messages too fast. Wait a minute."; "You cannot message this person."
```

## SC-13 Impact

```
Product: Donation Needs Board, a responsive web app in Pakistan where organizations post specific needs (item, quantity, deadline) and households pledge items to fill them. Audience: donors on low-end Android phones, and NGO coordinators on phones or laptops. Tone: plain, warm and specific, like a well-kept notice board at a community center. Not a charity fundraising mood board.
Design tokens. Page background Paper #F7F2E8. Text Ink #1E2420. Primary action Kiln #B8452B with white text, exactly one per screen. Received Pine #2F5D50. Promised Saffron #E0A33A. Surfaces and the remaining segment Wool #E4D9C3. Secondary text Slate #5B6670. Borders 1.5 px #CDBF9F. Headings and large numbers in Fraunces 600 or 700. Body and UI in Public Sans 400 to 600, 16 px minimum. Corner radius 6 px (tags 2 px). No shadows; use borders for elevation. Tap targets at least 44 px. Destructive actions are outlined, never filled.
Frame: 1280 px wide desktop with left rail navigation (donor: Donate, Status, Profile; organization: Needs, Donations, Profile), content up to 1120 px.
The one memorable element is the need card's ledger: three labeled number columns (Received, Promised, Still needed) above a segmented bar. Pine segment solid, Saffron segment diagonal hatch, Wool segment outlined. Segment widths equal the numbers. Everything else stays quiet.
Every organization name is followed by a small bordered tag reading "Not verified". Demo screens show a "Demo data" banner.
Do not use: purple or blue gradients, gradient text, glass or blur effects, glow; Inter as the only font; a centered hero with a stock illustration; three identical icon cards; emoji or clip-art hearts and hands as icons; pill shapes on everything; drop shadows; confetti, streaks, points or badges; lorem ipsum, fake testimonials or fake logos; the words "verified", "trusted" or "approved by us"; small tracked-out all-caps labels above headings; numbered 01/02/03 markers on content that is not a sequence; a single accented word in headlines; meta text joined with middle dots; arrows added to links; buttons labeled "Submit". Label every button with its real action. Use one line icon set at one stroke width, always with a text label on actions.
Also show these states for the screen where listed: empty (one sentence plus a next action), loading (skeletons shaped like the content), error (what happened plus a Retry button, no error codes).
Selected chips and tabs use a Wool #E4D9C3 fill with an Ink border and bold text, never Kiln or Pine. Kiln is only for the one main action on a screen or on a need card. A card that cannot be pledged shows the same button disabled in Wool with Slate text.

SCREEN: SC-13 Impact.
Job: show totals honestly.
Four large numbers in Fraunces: Items promised 148, Items received 62, Need filled 42 percent, Estimated weight 214 kg. Label under the kg figure: "Estimated, based on assumed weights." Label on demo numbers: "Sample data". Empty state: zeros, and the percentage shown as a dash.
```

## SC-14 Profile and settings

```
Product: Donation Needs Board, a responsive web app in Pakistan where organizations post specific needs (item, quantity, deadline) and households pledge items to fill them. Audience: donors on low-end Android phones, and NGO coordinators on phones or laptops. Tone: plain, warm and specific, like a well-kept notice board at a community center. Not a charity fundraising mood board.
Design tokens. Page background Paper #F7F2E8. Text Ink #1E2420. Primary action Kiln #B8452B with white text, exactly one per screen. Received Pine #2F5D50. Promised Saffron #E0A33A. Surfaces and the remaining segment Wool #E4D9C3. Secondary text Slate #5B6670. Borders 1.5 px #CDBF9F. Headings and large numbers in Fraunces 600 or 700. Body and UI in Public Sans 400 to 600, 16 px minimum. Corner radius 6 px (tags 2 px). No shadows; use borders for elevation. Tap targets at least 44 px. Destructive actions are outlined, never filled.
Frame: 1280 px wide desktop with left rail navigation (donor: Donate, Status, Profile; organization: Needs, Donations, Profile), content up to 1120 px.
The one memorable element is the need card's ledger: three labeled number columns (Received, Promised, Still needed) above a segmented bar. Pine segment solid, Saffron segment diagonal hatch, Wool segment outlined. Segment widths equal the numbers. Everything else stays quiet.
Every organization name is followed by a small bordered tag reading "Not verified". Demo screens show a "Demo data" banner.
Do not use: purple or blue gradients, gradient text, glass or blur effects, glow; Inter as the only font; a centered hero with a stock illustration; three identical icon cards; emoji or clip-art hearts and hands as icons; pill shapes on everything; drop shadows; confetti, streaks, points or badges; lorem ipsum, fake testimonials or fake logos; the words "verified", "trusted" or "approved by us"; small tracked-out all-caps labels above headings; numbered 01/02/03 markers on content that is not a sequence; a single accented word in headlines; meta text joined with middle dots; arrows added to links; buttons labeled "Submit". Label every button with its real action. Use one line icon set at one stroke width, always with a text label on actions.
Also show these states for the screen where listed: empty (one sentence plus a next action), loading (skeletons shaped like the content), error (what happened plus a Retry button, no error codes).
Selected chips and tabs use a Wool #E4D9C3 fill with an Ink border and bold text, never Kiln or Pine. Kiln is only for the one main action on a screen or on a need card. A card that cannot be pledged shows the same button disabled in Wool with Slate text.

SCREEN: SC-14 Profile and settings.
Job: manage contact details and reach the rules.
Sections: Your name and city; Phone and address (note: "Only an organization you pledge to can see these, and only while the pledge is open"); links "Privacy notice" and "Food safety notice"; outlined destructive button "Delete my account" with a confirm dialog: "This cancels your open pledges and removes your contact details and photos. It cannot be undone." Failure: "We could not finish deleting your account. Try again."
```

## SC-15 Report dialog

```
Product: Donation Needs Board, a responsive web app in Pakistan where organizations post specific needs (item, quantity, deadline) and households pledge items to fill them. Audience: donors on low-end Android phones, and NGO coordinators on phones or laptops. Tone: plain, warm and specific, like a well-kept notice board at a community center. Not a charity fundraising mood board.
Design tokens. Page background Paper #F7F2E8. Text Ink #1E2420. Primary action Kiln #B8452B with white text, exactly one per screen. Received Pine #2F5D50. Promised Saffron #E0A33A. Surfaces and the remaining segment Wool #E4D9C3. Secondary text Slate #5B6670. Borders 1.5 px #CDBF9F. Headings and large numbers in Fraunces 600 or 700. Body and UI in Public Sans 400 to 600, 16 px minimum. Corner radius 6 px (tags 2 px). No shadows; use borders for elevation. Tap targets at least 44 px. Destructive actions are outlined, never filled.
Frame: 1280 px wide desktop with left rail navigation (donor: Donate, Status, Profile; organization: Needs, Donations, Profile), content up to 1120 px.
The one memorable element is the need card's ledger: three labeled number columns (Received, Promised, Still needed) above a segmented bar. Pine segment solid, Saffron segment diagonal hatch, Wool segment outlined. Segment widths equal the numbers. Everything else stays quiet.
Every organization name is followed by a small bordered tag reading "Not verified". Demo screens show a "Demo data" banner.
Do not use: purple or blue gradients, gradient text, glass or blur effects, glow; Inter as the only font; a centered hero with a stock illustration; three identical icon cards; emoji or clip-art hearts and hands as icons; pill shapes on everything; drop shadows; confetti, streaks, points or badges; lorem ipsum, fake testimonials or fake logos; the words "verified", "trusted" or "approved by us"; small tracked-out all-caps labels above headings; numbered 01/02/03 markers on content that is not a sequence; a single accented word in headlines; meta text joined with middle dots; arrows added to links; buttons labeled "Submit". Label every button with its real action. Use one line icon set at one stroke width, always with a text label on actions.
Also show these states for the screen where listed: empty (one sentence plus a next action), loading (skeletons shaped like the content), error (what happened plus a Retry button, no error codes).
Selected chips and tabs use a Wool #E4D9C3 fill with an Ink border and bold text, never Kiln or Pine. Kiln is only for the one main action on a screen or on a need card. A card that cannot be pledged shows the same button disabled in Wool with Slate text.

SCREEN: SC-15 Report dialog.
Job: report anything in two taps.
Dialog titled "Report this need" with options Spam, Fake, Unsafe, Abusive, Other, optional text box (500 characters), buttons "Send report" and "Cancel". States: "You have sent too many reports. Try again in an hour." and sign-in prompt for visitors.
```

## Phone version (after the desktop screens are approved)

Use the same prompt, set the device to Mobile, and replace the frame line with: `Frame: 360 px wide phone, single column, bottom tab bar (donor: Donate, Status, Profile; organization: Needs, Donations, Profile), 16 px side padding. Filter chips scroll sideways instead of wrapping.`

## Fix prompt for screens you already generated

Select the Donate Board, Pledge Step 2 and Organization Donations Tab screens and send:

```
Change the selected filter chip, tab and choice chip styling to a Wool #E4D9C3 fill with a 1.5px Ink #1E2420 border and bold Ink text. Remove Kiln and Pine from every selected chip or tab. Kiln stays only on the single main action per card or screen. Use the same design system on all screens. Replace any text joined with middle dots with separate lines. Keep everything else unchanged.
```

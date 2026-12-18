# research.md

- **Project (working title):** Donation Needs Board
- **Last updated:** 2026-12-15 (all "accessed" dates are 2026-12-15 unless stated)
- **Tag rules:** every claim is tagged `[sourced]` (URL and date) or `[assumption]`. Where a search found nothing, the text says so. No statistic here is invented. If a source's date is not shown on the page, the entry says "date not shown" and the access date is given.
- **Not legal advice.** The owner is not a lawyer. Section 7 is a research summary, not a legal opinion.

---

## 0. Summary and open questions (read this first)

**What the project is.** Organizations post specific item needs (item, quantity, deadline, condition rules). Donors pledge items, with an AI-assisted photo step. The organization confirms receipt, and each need shows received, pledged, and remaining.

**What the research says, in six lines.**
1. Food waste in Pakistan is large, though published estimates disagree (section 3).
2. Pakistanis give a lot, but mostly informally, and about 29% say they would give more if they knew how and where gifts are used (section 3).
3. "Unwanted or inappropriate in-kind donations" is a well-documented problem in humanitarian work, and the literature itself recommends asking organizations what they need first. This supports our idea. **But the evidence is from disaster relief and Western charities, not routine Pakistani NGO operations** (section 5).
4. The concept is not new. Closest products: AMAL, Milkar, Sab Saath, Khidmatgaar (a 2017 research prototype), and Indian Impact (India). We found no Pakistani product with organization-authored, quantity-based needs and a live "remaining" count (section 4). That is negative evidence from a limited search.
5. Pakistan has **no enacted personal-data-protection law as of the 2026 sources we read**; a GDPR-style draft exists. We should still design as if it applies (section 7).
6. The most realistic first users are **university societies running winter or relief drives** and **one or two NGO coordinators** (section 8).

**Open questions for the owner (please confirm or change):**
1. **Primary persona = household donor** (organization coordinator = key supplier, not the primary persona). OK? `[assumption]`
2. **Platform = responsive web app only** (no native app). OK? `[assumption]`
3. **Can you speak to at least one NGO coordinator and a few donors before 2026-12-20?** Even one conversation turns assumptions A1 and A4 (section 11) into evidence.
4. **Clothes vs food first:** food waste statistics are stronger, but winter clothing drives are the most visible local distribution channel right now. Which do you want as the lead example in the demo and video? `[assumption: clothes lead for distribution, food lead for waste statistics]`

---

## 1. Hackathon context

Source: https://arbiter-hacks-v1.devpost.com/ `[sourced]` (read 2026-12-15).

| Item | Detail |
|---|---|
| Deadline | **2026-12-20, 9:00 pm PST** = **2026-12-21, about 10:00 am Pakistan time** `[sourced]` |
| Theme Track | Waste must be central (reduce, sort, recycle); a generic app with a "recycling" label is judged as General `[sourced]` |
| Theme judging | Impact on Waste Problem 35%, Technical Execution 25%, Feasibility 20%, Presentation & Demo Clarity 20% `[sourced]` |
| Required | Public repo; 2–3 min demo video; written description; extra Theme paragraph on the waste problem and how success is measured `[sourced]` |

---

## 2. Audience

### 2.1 Platform targets `[assumption]`
Responsive web app, usable on a low-end Android phone at 360 px width. No native app, no desktop app. Reason: one codebase, no app-store friction, and it is what a solo builder with a coding agent can finish. A desktop layout exists for judges and NGO staff on laptops.

### 2.2 Primary persona: the household donor (archetype, not a real person) `[assumption]`

- **Who:** an adult in a Pakistani city with items to give away: outgrown or surplus clothes, blankets, or cooked or packaged food after an event. Uses a smartphone, mobile data, WhatsApp. Lives or works near at least one organization that could use the items.
- **Job to be done:** *"When I have items to give, I want to know which nearby organization needs exactly this, now, so my trip is not wasted, and I want to know it arrived."*
- **What they do today:**
  - Give directly to people (about 45%) or to charities (about 34%) `[sourced]` Dawn https://www.dawn.com/news/1965933 and Profit/Pakistan Today https://profit.pakistantoday.com.pk/2026/01/09/pakistan-ranks-among-top-global-donors-but-42-unable-to-give-due-to-financial-constraints/ (2026-01-09).
  - Give through campus or workplace drives, for example winter drives run by university societies with Akhuwat Clothes Bank or other NGOs (section 8) `[sourced]`.
  - Coordinate through informal channels. A 2017 Pakistani study notes Facebook and WhatsApp are commonly used to coordinate help, with duplicated responses to the same requests `[sourced]` https://idin.org/sites/default/files/resources/Khidmatgaar%20Research%20August%202017.pdf (2017).
  - Keep items at home when they do not know where to take them `[assumption]`.
- **What would make them succeed:** a pledge in about 3 minutes, a clear statement of what is accepted, a confirmation when the organization receives it `[assumption]`.

### 2.3 Key supplier (not the primary persona): the organization coordinator `[assumption]`
Staff or a volunteer at an NGO who handles incoming donations, probably on a phone, with limited time. If they do not post needs or confirm receipt, the product has no content. Their behaviour is the **riskiest assumption** (A1 and A4, section 11).

### 2.4 Explicitly NOT the audience (v1)
- Cash donors and overseas donors sending money (served by cash products such as Taptap Send; section 4.2).
- Restaurants, wedding halls, supermarkets and other food businesses (regulated surplus-food donors; later, see `scope.md`).
- Volunteers looking for placements (served by Milkar).
- Beneficiaries (orphans, widows, patients) as users or as data subjects. We never collect their personal data.
- Disaster-relief logistics at national scale (different problem).
- Large NGOs that run their own collection logistics at national scale, as the first users. They may join later.

---

## 3. The problem: size and context

| # | Claim | Tag and source (date) | Caveat |
|---|---|---|---|
| E1 | Pakistan household food waste about **212 kg per person per year** (UNEP Food Waste Index 2024) | `[sourced]` DownToEarth https://www.downtoearth.org.in/amp/story/waste/india-needs-more-representative-national-food-waste-studies-says-latest-un-report-95273 (date not shown); Dawn https://www.dawn.com/news/1824187 (2024, date not shown) | Do not write "highest in the world"; sources disagree |
| E2 | Pakistan food waste about **36 million tonnes a year** (Pakistan EPA estimate) | `[sourced]` Express Tribune https://tribune.com.pk/story/2500896/entertainment (date not shown) | Conflicts with E3 |
| E3 | About **26% of production discarded**, roughly **20 million tonnes**, about **USD 4 billion** (Ministry of National Food Security) | `[sourced]` Business Recorder editorial https://www.brecorder.com/news/40414342 (print edition 2026-04-02) | **E1–E3 use different methods. Quote one with its source and write "estimates vary".** |
| E4 | Global: **1.05 billion tonnes** wasted in 2022; **132 kg** per person; **79 kg** per person in households | `[sourced]` Dawn https://www.dawn.com/news/1986621 (date not shown) | |
| E5 | Wasted food worth over **US$1 trillion** a year while up to **783 million** people face hunger | `[sourced]` DownToEarth (link in E1) | |
| E6 | **36%** of Pakistan's population food insecure | `[sourced]` https://eprints.whiterose.ac.uk/id/document/2596389 (date not shown; 2017-era data) | **Dated.** Find a newer figure before use |
| E7 | **~270,000 tonnes** of textiles discarded per year in Pakistan | `[sourced]` AsiaNews https://www.asianews.it/news-en/Used-clothing-boom-aggravates-Pakistans-environmental-crisis-64331.html (2025-11-22) | |
| E8 | Karachi study: **~1.12 kg** of textile waste per person per year in the study areas | `[sourced]` PJSIR https://v3.pjsir.org/index.php/physical-sciences/article/view/581 (date not shown) | Local, not national |
| E9 | Pakistan imported over **800 million kg** of used clothing in 2023 | `[sourced]` Südwind https://www.suedwind.at/wp-content/uploads/2025/12/The-human-cost-of-textile-recycling.pdf (Dec 2025) | |
| E10 | A minister claims under **1%** of imported used textiles reach landfill | `[sourced, weak]` Daily Times https://dailytimes.com.pk/1288243/minister-calls-for-global-support-in-textile-waste-recycling/ (date not shown) | Government claim. **It means clothes are already heavily reused in Pakistan, so our clothes angle is matching to need, not "clothes go to landfill".** |
| E11 | **73%** of Pakistanis donated money in 2024; ranked **17th of 101** countries | `[sourced]` Profit/Pakistan Today (link above, 2026-01-09) | |
| E12 | About **29%** of donors would give more if they knew more about how and where money is spent | `[sourced]` Dawn https://www.dawn.com/news/1965933 (date not shown, 2026) | **Our strongest demand-side statistic** |
| E13 | **18%** of non-monetary givers prefer in-kind giving; charity trust score **10.4/15**, above Asian and global averages | `[sourced]` Dawn (E12) | Do not claim "nobody trusts NGOs" |
| E14 | Informal giving is linked to fear of misuse, wastefulness, and lack of impact | `[sourced]` SSIR https://ssir.org/articles/entry/philanthropy_in_pakistan (date not shown) | |
| E15 | Only **22%** of non-profits are registered with SECP and FBR; **3,184** registered with FBR and **676** with SECP | `[sourced]` PCP https://pcp.org.pk/?p=16592 (date not shown) | Many genuine small NGOs are unregistered |
| E16 | PCP certification is voluntary and not a guarantee of non-profit status | `[sourced]` PCP https://pcp.org.pk/?p=7019 (date not shown) | |

**Theme fit** `[assumption]`: food rescue and clothing reuse are waste-diversion outcomes. The measurable unit is items (and estimated kg) pledged, delivered, and confirmed received.

---

## 4. Existing products and alternatives

Searches run separately (2026-12-15): Pakistani food-donation apps; AMAL; Milkar, Sab Saath and Khidmatgaar; in-kind donation platforms and Indian Impact; clothes donation in Pakistan; Product Hunt waste launches. **The search was not exhaustive.**

### 4.1 Direct or close (7 reviewed)

| Product | What it does `[sourced]` | Overlap | Not seen (negative evidence) | Source (date) |
|---|---|---|---|---|
| **AMAL For Life** (Pakistan) | Users upload photos of recyclables for doorstep collection and can donate reusable items (clothes, books, furniture, toys) to orphan homes | **Closest** for reusable items | No public per-need list with remaining counts found | https://unhabitat.org/node/145460 ; https://apps.apple.com/app/id1442826238 (dates not shown) |
| **Milkar** (Pakistan) | Volunteer platform: NGOs list projects, volunteers are alerted; winter-clothing collections with partner NGOs | NGO↔public coordination | About time and campaigns, not item counts | https://www.geo.tv/latest/484531-milkarcom-pakistans-uber-for-community-service (date not shown). Another source gives different user and NGO counts: https://catalystnow.net/?p=19101 |
| **Sab Saath** (Pakistan) | Platform for verified NGOs coordinating relief | NGO coordination | No pledge flow found | https://www.transparenthands.org/organizations/sab-saath (date not shown) |
| **Khidmatgaar** (Pakistan, 2017 research prototype) | Public list of emergency requests (item, amount, location, requester phone); donors respond | **Same shape as a needs board**, emergencies only | No confirmation loop shown; research prototype | https://idin.org/sites/default/files/resources/Khidmatgaar%20Research%20August%202017.pdf (Aug 2017) |
| **Tawfiq** (Pakistan, GitHub student project) | Food donation app linking donors, organizations and volunteers, with impact tracking | Donor→organization | Donor-led; deployment status unknown | https://github.com/UsamaAbubakar1/Tawfiq (date not shown) |
| **Food Connect** (EU) | Donors post surplus food with quantity and pickup; receivers reserve | Listing and reservation | Donor-led, different geography | https://play.google.com/store/apps/details?id=eu.thefoodconnect (page updated 2026-08-28) |
| **Indian Impact** (India, reported 2013) | Lists each anganwadi centre's needs as a checklist; donors give in kind and share donation details so volunteers can check items are used properly | **Closest concept** | Hyderabad only; current status unknown | https://knowledge.wharton.upenn.edu/?p=14299 (date not shown); https://www.deccanchronicle.com/131202/lifestyle-offbeat/article/they-make-impact (2013-12-02) |

Other Pakistani apps seen (food only, status unclear): Vaseela https://apps.apple.com/dk/app/vaseela/id1633016006 ; Froods (student project, 2021) https://www.millenniumfellows.org/fellow/2021/nust-pk/eesha-naeem ; Food Saver (Hyderabad) https://www.dawn.com/news/1719276 `[sourced]` (dates not shown).

### 4.2 Adjacent (different job) `[sourced]`
- **Cash giving:** Taptap Send in-app donations https://tribune.com.pk/story/2546919/taptap-send-enables-charitable-giving-via-new-in-app-feature (2026-01-10); GlobalGiving project pages show "progress toward a goal" for money https://www.globalgiving.org/projects/donate-1000-food-packs-in-pakistan/donate/ (date not shown).
- **Household expiry trackers:** Matdags https://www.producthunt.com/products/matdags/launches/matdags-reduce-foodwaste ; FridgeUp! https://www.producthunt.com/products/fridgeup/launches/fridgeup-2 (2026). Different job: personal organization, not donation.
- **Campus drives with a partner NGO** (the "analog competitor"): see section 8.

### 4.3 Mentioned earlier in the project, not re-verified this session
Arzu, The Waste Food Project, Share for Needy, GiveWithTrust, GiveLink, and Akhuwat Clothes Bank scale figures. `[assumption]` Re-check before citing. Orphan and beneficiary counts published by large NGOs differ by year and source; never quote them without source and year.

---

## 5. What users complain about

| Finding | Tag and source (date) | Limit |
|---|---|---|
| Humanitarian agencies have long documented **inappropriate, unsolicited in-kind donations** (unlabeled boxes of medicine, food, clothing that must be sorted) | `[sourced]` IASC Working Group paper, Sept 2000 https://interagencystandingcommittee.org/sites/default/files/migrated/2014-12/WG42_5.pdf | Disaster relief, 2000 |
| Well-meaning giving can flood supply chains with low-priority goods; researchers call it a "second disaster"; donor motives include getting rid of unwanted goods; relief distributors said donations were a "yard sale dump" | `[sourced]` University of Colorado Natural Hazards Center https://hazards.colorado.edu/news/research-counts/avoiding-the-second-disaster-of-unwanted-donations (date not shown) | US disasters |
| After the 2010 Haiti earthquake, one health organization turned away almost as many in-kind donations as it accepted (unwashed sheets, nearly expired medicine); in-kind gifts that are not well considered divert staff time to sorting | `[sourced]` NPR, 2015-01-12 https://www.npr.org/sections/goatsandsoda/2015/01/12/376716063/donating-a-single-rollerblade-is-not-going-to-help-disaster-victims | Health NGO, disaster |
| Charities in everyday operation report receiving dirty or torn clothing, which they find disappointing and insulting to the people they serve | `[sourced]` OPB, 2021-09-10 https://www.opb.org/article/2021/09/10/organizations-urge-donors-to-be-mindful-about-reuse/ | Oregon, US |
| "Donation pollution" is unsolicited, inappropriate, or excessive gifts in kind; advice is to find out what is needed first and send only solicited items | `[sourced]` DePaul University https://www.depaul.edu/news/turkey-humanitarian-supply-chain (date not shown); lecture slides citing a 1993 Bangladesh earthquake where unwanted goods were 95% of goods received https://courses.ie.bilkent.edu.tr/ie482/wp-content/uploads/sites/3/2024/02/L3-HumanitarianBasics.pdf (`[sourced, weak]`: secondary slides) | Disaster relief |
| An encyclopedic summary says downsides of gifts in kind can be reduced by letting recipients communicate their needs to donors | `[sourced, weak]` Wikipedia https://en.wikipedia.org/wiki/Gifts_in_kind (date not shown) | Encyclopedic |
| Pakistani donors cite worry about reliability, transparency and "whom exactly to give to" | `[sourced, weak]` Medium blog https://medium.com/scribblings-by-fatima/here-is-how-you-can-contribute-towards-a-hunger-free-pakistan-8e81b9f30c48 (date not shown) | Opinion post |
| **Complaints about Pakistani donation apps** (reviews, ratings) | **Searched; nothing found.** App-store reviews were not analyzed. Treat as `[assumption]`: likely complaints are slow response, no confirmation, and unclear acceptance rules | Gap in this research |

**What this means.** `[assumption]` The mismatch problem is real in the literature, and our design (needs posted first, condition rules, receipt confirmation) follows its main recommendation. **But no source we found measures it for routine Pakistani NGO operations**, so we must phrase it as "the problem we are testing", not as a proven local fact.

---

## 6. Gaps and positioning

| # | Gap or claim | Tag | Evidence | How we address it | Risk if wrong |
|---|---|---|---|---|---|
| G1 | Organization-authored, quantity-based item needs with a live remaining count, for in-kind goods in Pakistan | `[assumption]` (negative evidence) | Not found among Pakistani products in 4.1; closest are Khidmatgaar (emergency prototype) and Indian Impact (India) | Needs board with received, pledged, remaining | Judges see "yet another donation app" |
| G2 | Donor effort at pledge time is high (typing item, quantity, condition) | `[assumption]` | General UX reasoning | Photo → AI pre-fill the donor corrects | AI adds little or fails often |
| G3 | Condition and acceptance rules per need reduce unusable items | `[assumption]`, supported in principle by section 5 | OPB and NPR examples | Rules shown on each need, acknowledged at pledge | Organizations ignore the rules |
| G4 | Counts should move only when the organization confirms receipt | `[assumption]` | Indian Impact asks donors to share details so use can be checked; GlobalGiving shows progress for cash | Pledged → Delivered → Received | Organizations never confirm |
| G5 | Honest trust model without verification: "Not verified" label, admin approval, report button, acknowledgement at pledge | `[assumption]` | Registration is fragmented (E15, E16) | Built into flow | A fake organization appears |

**Positioning (draft).** For people in Pakistan who want to give clothes or food but do not know who needs what right now, the Donation Needs Board is a place where organizations post exactly what they need and donors fill it in minutes. Every need shows received, promised, and still missing, and it counts a donation only after the organization confirms it.
**Say honestly in the submission:** the concept is not new; organizations are not verified; demo data is sample data.

---

## 7. Legal, privacy and regulatory risks (research summary, not legal advice)

| Topic | Finding | Tag and source (date) | Implication for us `[assumption]` |
|---|---|---|---|
| Data protection law | Pakistan had **no operative data-protection law and no supervisory authority** in the 2026 practice guide; the Personal Data Protection Bill 2023 is a draft modeled largely on the GDPR | `[sourced]` Chambers guide https://gpg-pdf.chambers.com/data-protection-and-privacy-2026/362/ and https://chambers.com/practice-guides/guides/data-protection-privacy-2026/pakistan/law-and-practice (updated 2026-03-10) | Design as if consent, notice, purpose limits and deletion will apply |
| Status in mid-2026 | A privacy lawyer writing in Dawn on 2026-08-07 still described the draft as not passed; a May 2026 guide says no comprehensive law and no mandatory breach notification | `[sourced]` https://www.dawn.com/news/2021159 (2026-08-07); https://www.recordinglaw.com/world-laws/world-data-privacy-laws/pakistan-data-privacy-laws/ (May 2026, secondary source) | Re-check before any real launch |
| Constitutional privacy; cybercrime | Article 14 recognizes privacy as a fundamental right; the Prevention of Electronic Crimes Act 2016 (amended 2025) applies to online conduct | `[sourced]` Chambers guide (above); https://www.dlapiperdataprotection.com/index.html?t=law&c=PK (date not shown) | Abuse reporting and takedown are needed |
| Spam | PTA issued Protection from Spam, Unsolicited, Fraudulent and Obnoxious Communication Regulations, 2009 | `[sourced]` Chambers guide | No bulk or unsolicited messages (see `scope.md`) |
| Government data policy | A draft National Data Governance Policy (MoITT, June 2026) lists a Personal Data Protection Law as anticipated | `[sourced]` https://moitt.gov.pk/SiteImage/Policies/Data Governance Policy June 2026.pdf (June 2026) | Direction of travel only |
| Surplus food donation | Punjab Food Authority's **Disposal of Excess Food Regulation 2019** requires food operators (restaurants, caterers, supermarkets) to donate excess food to donor organizations, with rules on what is fit for donation; it followed a Lahore High Court order | `[sourced]` https://www.dawn.com/news/1526298 ; https://globalvillagespace.com/right-to-food-a-right-being-relentlessly-abused (dates not shown); https://cell.pfa.gop.pk/knowledge-base/disposal-of-excess-food-regulation-2019-approved-by-pfa-board (2019) | It targets businesses in Punjab, not households. Provincial rules differ (Sindh has its own Food Authority) `[assumption]`. **Food businesses stay out of v1** |
| Food-donation liability | A private member's bill in the National Assembly includes a "Food Safety, Labeling, and Liability" section; its status is unknown | `[sourced]` https://na.gov.pk/uploads/documents/692edb9f2916e_508.pdf (date not shown) | Household donor liability for donated food: **searched; nothing definitive found.** Keep a clear disclaimer; AI only warns |
| NGO registration | No single registry; organizations register under different laws and tax-exempt status is a separate approval | `[sourced]` PCP pages (E15, E16). The list of specific laws (Societies Registration Act 1860, Trust Act 1882, Social Welfare Ordinance 1961, Companies Act s.42, Income Tax Ordinance s.2(36)) came from an earlier search whose page was not retained | `[assumption]` Re-verify the list before citing; formal verification is "build later" |
| Free AI models and personal data | Some free OpenRouter endpoints may train on prompts | `[sourced]` https://github.com/ClawLabsAI/free-ai-models/wiki (2026-10-22) | Sample photos only; disclose in the privacy notice |

---

## 8. Distribution: how the first users would be reached

| Channel | Evidence | Tag and source (date) | Plan `[assumption]` |
|---|---|---|---|
| **University societies and winter drives** | Karachi's DSU ran a Winter Drive in Fall 2025 with an alumni NGO (VHelp); Sir Syed University launched Winter Drive 2022; LCWU's Rizq society ran a clothes and blankets drive with Akhuwat Clothes Bank (2022-03-03); GIKI's Project Topi (Nov 2022); NUML's CSR Society (2023-11-28) | `[sourced]` https://www.dsu.edu.pk/?p=74700 ; https://www.ssuet.edu.pk/events/sir-syed-university-initiated-winter-drive-2022/ ; https://www.lcwu.edu.pk/news-archive-2022/news-archive-2022-march/2743-rizq-lcwu-society-organized-and-successfully-completed-a-winter-clothes-and-blankets-drive.html ; https://giki.edu.pk/2023/07/31/project-topi-winter-cloth-donation-drive-november-2022-fall-semester/ ; https://numl.edu.pk/main/events/768 | Offer the board as the "what is needed this week" page for one campus society; easiest first donors |
| **Corporate drives with an NGO partner** | EDOTCO Pakistan ran a winter clothes drive with Akhuwat Foundation (2024-12-23) | `[sourced]` https://edotcogroup.com/media/content-hubs/edotco-pakistan-winter-clothes-drive-spreading-warmth-and-building-resilience | Later |
| **Flyers and student outreach** | A student-run clothing drive in Islamabad reports handing out flyers and talking to students, aiming for 100 clothes in a week | `[sourced, weak]` https://medium.com/@gulaqsanaz/from-closet-to-community-transforming-spare-clothes-into-hope-9f4d496d6d2b (date not shown) | Shareable link and QR on a poster |
| **WhatsApp and Facebook groups** | Informal coordination already runs there (Khidmatgaar study, 2017) | `[sourced]` link in 2.2 | One link per need, shareable as a WhatsApp message |
| **Seasonal timing** | December is winter-drive season; Ramadan campaigns are another peak | `[sourced]` winter drives above; Ramadan: https://www.gofundme.com/f/Feedpakistan5 (date not shown) | Demo with winter clothes (blankets, sweaters) |
| **NGO side** | Large NGOs already partner with campus societies (Akhuwat, Alkhidmat) | `[sourced]` links above | Ask one coordinator to try posting a need. Do not claim a partnership |

**For the hackathon:** real distribution will not happen before 2026-12-20. The submission should present this as a plan and report only what was actually done, even if that is "one conversation". `[assumption]`

---

## 9. Impact measurement plan (for the Theme paragraph)

| Metric | Definition | Source |
|---|---|---|
| Items pledged | Sum of pledged quantity | `pledges` table |
| Items confirmed received | Sum quantity confirmed by the organization | `pledges` (status = received) |
| Need fulfilment rate | received ÷ needed | derived |
| Time to fulfil | need created → remaining = 0 | derived |
| Estimated kg diverted | received quantity × average weight per item type | lookup table; every weight is labeled `[assumption]` unless a source is added |
| Donor effort | seconds to complete a pledge with and without AI pre-fill | timed trials |
| AI accuracy | share of suggestions accepted without edit on a labeled set of sample photos | evaluation script |

**Rule:** all demo numbers are labeled "sample data". Never present them as real-world impact.

---

## 10. Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R1 | "Already exists" judgment | High | High | Position on G1, G4, G5; acknowledge competitors in the write-up |
| R2 | Cold start: no real organizations | Certain | High | Labeled sample organizations; try to speak to one real NGO; no claimed partnerships |
| R3 | Fake or abusive organization | Medium | High | Admin approval, "Not verified" label, report button, acknowledgement at pledge |
| R4 | False delivery claims | Medium | Medium | Only the organization's "Confirm received" moves the count |
| R5 | Safety of meetings and food | Medium | High | Prefer organization drop-off; hide donor address until a pledge; food disclaimer; AI only warns |
| R6 | Privacy (addresses, phones, photos) | Medium | High | Collect little; row level security; contact visible only after a pledge; privacy notice; account deletion; design as if a GDPR-style law applies (section 7) |
| R7 | Over-pledging | Medium | Medium | Database function with row lock and constraints |
| R8 | AI errors | High | Medium | Donor edits everything; manual fallback; honest accuracy reporting |
| R9 | Free-tier limits (AI 50 requests per day per account, database pausing, Vercel pause on overuse) | High | High | See `stack-adrs.md` |
| R10 | Schedule (one person, about 5 days, full scope) | High | High | Tiers and cut order in `scope.md` |
| R11 | Free AI models may train on prompts | Medium | Medium | Sample photos only; disclose |
| R12 | Conflicting statistics | Medium | Medium | One source per number, year shown, "estimates vary" |
| R13 | Content abuse in chat and posts | Medium | Medium | Report and block; admin queue |
| R14 | Organizations do not use it as intended (A1, A4) | Medium | High | Make posting a need and confirming receipt one-tap tasks; test with one NGO if possible |

---

## 11. Assumptions to validate (each one is tested by something in `scope.md`)

| ID | Assumption | Cheap test | Evidence to record |
|---|---|---|---|
| A1 | Organizations can state needs as item, quantity, deadline | Show a mockup to 1–2 NGO staff or volunteers | Quotes and changes they ask for |
| A2 | Donors prefer a needs board to messaging an NGO | Click-through with 5 people; time the pledge flow | Completion time, comments |
| A3 | Photo pre-fill saves donor time | 10 timed pledges with and without AI on sample photos | Seconds saved |
| A4 | Organizations will confirm receipt | Ask in the A1 conversation; keep it to one tap | Their reaction |
| A5 | Clothes are a real shortage item (given heavy reuse, E10) | Ask in A1 which items they lack | Item list |
| A6 | Donors accept a "Not verified" label with safeguards | Ask in A2 | Comments |

**Honest limit:** with about 5 days, A1 and A2 may be one or two conversations. Record exactly what was done.

---

## 12. Source index (accessed 2026-12-15 unless stated)

**Hackathon:** https://arbiter-hacks-v1.devpost.com/
**Food and textiles:** E1–E10 links in section 3.
**Giving and NGO landscape:** https://www.dawn.com/news/1965933 · https://profit.pakistantoday.com.pk/2026/01/09/pakistan-ranks-among-top-global-donors-but-42-unable-to-give-due-to-financial-constraints/ · https://ssir.org/articles/entry/philanthropy_in_pakistan · https://pcp.org.pk/?p=16592 · https://pcp.org.pk/?p=7019
**In-kind donation problems:** links in section 5.
**Products:** links in section 4.
**Law and privacy:** links in section 7.
**Distribution:** links in section 8.

**Reminder:** every figure in the final submission needs its source and year beside it. If a source cannot be re-opened, drop the figure.

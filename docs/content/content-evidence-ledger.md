# Content evidence ledger

PURPOSE: Keep website copy traceable to supplied evidence and prevent owner drafts from becoming public production claims by accident.

DONE-WHEN: Every production statement has an evidence owner, review status and publication decision; every blocked item below is resolved or omitted.

Updated: 2026-11-19 (owner-confirmed facts applied in phase `phase/08-owner-confirmed-facts`). This is a WARM living record for the business owner, content editor and publisher.

## Status key

- **Verified preview** - supported by inspected evidence, but still requires final publication approval.
- **Owner-confirmed** - stated by the owner on 19 November 2026 (chat plus office signboard photo); no supporting document, so it still needs publisher approval before production and counts as stronger than an owner draft but weaker than verified.
- **Owner-declined** - evidence the owner has said will not be supplied; the dependent claim stays blocked.
- **Owner draft** - supplied by the owner; supporting records and wording approval are pending.
- **Blocked** - must not be presented as a public fact or offer yet.
- **Private** - not needed on the public website without a specific purpose and consent.

## Evidence received

| ID | Evidence | What it supports | Limits |
| --- | --- | --- | --- |
| E1 | MCA Certificate of Incorporation, dated 8 December 2025; inspected 9 November 2026; source retained by owner outside the repository | Exact legal name, incorporation date, CIN and registered address | The certificate explicitly says it is not a licence or permission to conduct regulated business or solicit public funds |
| E2 | Owner message dated 8 November 2026 | History, customer/batch figures, service claims, plan combinations and staff names | No supporting records, licence, sanction orders, agreements, customer evidence or individual publication consent supplied |
| E3 | Owner chat and photo of the office signboard, 19 November 2026 | Phone, email, branch address (English and Tamil), opening hours, group size/duration, auction venue, foreman commission, joining documents, prize-winner security, late-payment position, enquiry handling, production domain | No documents. Tamil address wording comes from the signboard; all other Tamil text was written by the assistant and is unreviewed |
| E4 | Owner decision, 19 November 2026 | Chit licence/sanction documents will not be provided | Licence evidence is **Owner-declined**; see C03 and L01 |

## Business and trust claims

| ID | Supplied statement | Website treatment | Status / evidence still needed |
| --- | --- | --- | --- |
| C01 | Sri Devi Karumari Amman Chit Funds Private Limited | Use exact legal name | Verified preview - E1 |
| C02 | Company started in January 2001 | Say the owners report informal activity began in January 2001; distinguish it from the 2025 company incorporation | Owner draft - historical records and owner wording approval |
| C03 | Incorporated/licensed in October 2026 by Government of India | Do not publish | Blocked - E1 records incorporation on 8 December 2025 and expressly says it is not a licence; licence evidence Owner-declined (E4), so "licensed" stays blocked |
| C04 | More than 25 years of experience | Keep as owner-reported, not a headline claim | Owner draft - evidence defining the continuous operating period and legal review |
| C05 | More than 10 batches and 500 customers | Keep in evidence-pending preview copy only | Owner draft - dated batch/customer records and privacy-safe method of substantiation |
| C06 | Supported entrepreneurs and homemakers | Use only as owner-provided history; no customer stories implied | Owner draft - approved wording; testimonials require separate consent |
| C07 | Trusted by people of India | Omit | Blocked - too broad and not substantiated |
| C08 | Chit amount settled within two weeks | Do not state as a promise or standard | Blocked - scope, calculation point, exceptions, records and legal wording required; unchanged by E3 |
| C09 | No defaulters / no default situation | Do not publish | Blocked - ambiguous absolute performance claim requiring complete records and legal review |
| C10 | Auctions will be transparent | Present as an operating objective only after the source, verifier, correction and expiry workflow is approved | Owner draft - publication workflow and approved wording |
| L01 | Chit-fund licence, State sanction or Registrar registration | Never claim "licensed", "registered chit" or "approved"; keep the note that the incorporation certificate is not a chit licence | Owner-declined (E4). Legal review should decide whether launch is appropriate without it |

## Registration and office

| ID | Fact | Website treatment | Status |
| --- | --- | --- | --- |
| R01 | Incorporated 8 December 2025 under the Companies Act, 2013 | May appear in About/FAQ with the licence limitation beside it | Verified preview - E1 |
| R02 | CIN U64990TN2025PTC186839 | May appear in the registration evidence section | Verified preview - E1 |
| R03 | Registered office per MCA: A105, VGN Temple Town, Sivan Koil Street, Thiruverkadu, Poonamallee, Tiruvallur 600077, Tamil Nadu | Evidence only; not shown on the public site. Distinct from the branch office in R05 | Verified preview - E1 |
| R05 | Branch office: Shop No. 6, Commercial Building, VGN Temple Town, Sivan Kovil Street, Thiruverkadu, Chennai – 600077. Tamil (signboard): கடை எண்.6, வணிக வளாகம், VGN டெம்பிள் டவுன், சிவன் கோவில் தெரு, திருவேற்காடு, சென்னை – 600077 | Public branch address on Branch and Contact pages. Directions use K06 | Owner-confirmed - E3. Native Tamil review of surrounding labels pending |
| R06 | Office open to walk-ins Monday to Saturday 10:00-19:00; closed Sunday | Shown as office hours with a walk-in note. Tamil wording is assistant-written | Owner-confirmed - E3; Tamil needs native review |
| R04 | PAN and TAN shown on E1 | Do not copy to the public website | Private/unnecessary for the current public information purpose |

## Contact and enquiry handling

| ID | Fact | Website treatment | Status |
| --- | --- | --- | --- |
| K01 | Phone 9790193052 | Shown as +91 97901 93052 with a `tel:` link | Owner-confirmed - E3 |
| K02 | The same number is on WhatsApp | No WhatsApp chat button or link anywhere on the site | Owner-confirmed - E3; deliberately not published |
| K03 | Email devikarumariamman.chit@gmail.com | Shown with a `mailto:` link | Owner-confirmed - E3 |
| K04 | Enquiries are kept in Payload admin only; no email or WhatsApp delivery; P Balamurugan responds | Contact page says the preview form sends no email or WhatsApp message. The responder name is internal and is not published (no staff slot exists). Production enquiry writes stay refused (D-051) | Owner-confirmed - E3; retention and rate-limit design pending |
| K05 | Production domain https://chits.fund | `SITE_URL` default, metadataBase, canonical URLs and sitemap. Pages stay noindex until launch | Owner-confirmed - E3; hosting is the owner's |
| K06 | Map link https://maps.app.goo.gl/WvPpFNKZD6A5xLAB7 | "Get directions" new-tab link on Branch and Contact pages (D-054). **TEMPORARY**: the owner's Google Business listing is under review. Follow-up: replace with the approved listing link and re-check the destination. Not opened by the assistant, so the destination is unverified. Tamil label (வழிகாட்டுதல் பெறுக (புதிய தாவலில் திறக்கும்)) needs native review | Owner-confirmed - E3; temporary |

## Owner-supplied plan combinations

All rows remain **draft examples**, not open groups or offers. Frequency and duration come from E2. E3 adds the shared terms below. Agreement particulars, sanction/order details, commencement dates and availability remain pending.

| ID | Term (all 10 plans) | Website treatment | Status |
| --- | --- | --- | --- |
| T01 | 20 members per group; 20 months | Plan card group size and duration | Owner-confirmed - E3 |
| T02 | Auction held at the office and online; auction day varies by group | Plan card auction method | Owner-confirmed - E3 |
| T03 | Foreman commission 5% of chit value | Plan card charges | Owner-confirmed - E3 |
| T04 | Joining needs Aadhaar and PAN (documents only; numbers never collected on the site) | Plan card security / eligibility | Owner-confirmed - E3 |
| T05 | Prize winner provides a guarantor and a signed promissory note | Plan card security / eligibility | Owner-confirmed - E3 |
| T06 | No late-payment penalty currently | **Publish nothing.** The late-payment row is removed from public plan cards (D-050) | Owner-confirmed - E3; omit |

Tamil text for T01-T05 and R06/K-rows is assistant-written and **needs native Tamil review** before any Tamil publication: plan card terms, branch/contact labels (தொலைபேசி, மின்னஞ்சல், அலுவலக நேரம், அலுவலக முகவரி), the hours sentence, the contact-page lead and the revised plans/branch/contact page copy.

Home plans CTA (D-056): Tamil **மாதிரி திட்டங்களைப் பாருங்கள்**, English "Explore example plans" from the mockup. Source: owner decision 2026-11-20, D-056. Status: **needs native Tamil review**.

| Monthly contribution | Duration | Stated chit value |
| ---: | ---: | ---: |
| ₹5,000 | 20 months | ₹1 lakh |
| ₹10,000 | 20 months | ₹2 lakh |
| ₹15,000 | 20 months | ₹3 lakh |
| ₹20,000 | 20 months | ₹4 lakh |
| ₹25,000 | 20 months | ₹5 lakh |
| ₹40,000 | 20 months | ₹8 lakh |
| ₹50,000 | 20 months | ₹10 lakh |
| ₹60,000 | 20 months | ₹12 lakh |
| ₹70,000 | 20 months | ₹14 lakh |
| ₹1,00,000 | 20 months | ₹20 lakh |

## People and privacy

P Balamurugan is the internal enquiry responder (E3); the name is not published. Three staff names were supplied earlier. They are excluded from public fixtures because the website does not currently need named staff and no individual publication consent was supplied. Named CMS accounts should be created separately using least-privilege roles; public staff profiles require a later purpose-and-consent decision.

## Required next inputs

1. ~~Chit-fund licence/registration documents~~ - Owner-declined (E4). "Licensed", "no defaulters", "two-week settlement" stay blocked.
2. Replace the temporary directions link (K06) with the real link after Google Business approval.
3. Group-level agreement particulars, commencement dates and availability for each plan.
4. Evidence and approved scope for experience, batch/customer counts and default-history claims.
5. Native Tamil review (list above), legal review and named publisher approval.
6. Production enquiry design: retention, rate limiting, who reads the admin inbox.

DONE-WHEN: Replace every **Owner draft** or **Blocked** status with verified evidence plus review, or deliberately omit the statement from production content.

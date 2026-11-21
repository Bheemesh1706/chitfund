# Public website UX dossier

Status: reviewable preview design, 2026-09-19. Contract: complete `spec.md` M01–M15; no business, financial, legal or Tamil approval is implied. Reader: implementation designers and reviewers (WARM, named UX contract).
Artifacts: this dossier defines decisions; `mockup.html` renders them offline. Source evidence: `spec.md`, `.state.md`, `grounding.md`, `../personas.md`; do not repeat PM research.
Done when every public route, critical state, locale behavior and staff publication gate below is represented with stable component-region IDs.

## Direction and evidence

P1/P2 need understanding before enquiry; P3 needs a fast, current public notice; P4 needs controlled publication. The home offers education first, while Auctions stays in primary navigation.
Use a restrained temple-inspired identity derived from the corrected logo: warm-ivory canvas, deep-brown headings, bronze actions and gold rules. The religious logo is visual evidence only; do not redraw its deity or infer licensed identity from its lettering.
Direct reference: `chennai-chit-homepage.html` lines 2, 6–26, 34–79 supplies colors, 1120px shell, 44px actions, serif headings and content grouping. Its promotional claims and payment/account concepts are excluded.
The preview wrapper's blue/system defaults are presentation chrome, not the brand. No production app exists; the effective reference scale below is deliberately normalized into explicit implementation tokens.
Homepage reference exceptions (11/13/17/18/22/27/35px, oversized gradients and ornamental panels) consolidate to a 4px spacing grid; this is a design decision, not a claim those source values were tokens.

## Design Scale

All mockup spacing, size and color declarations use these tokens. CSS reset zeroes, percentages, fractions, `auto`, `none`, `inherit`, unitless flex/grid factors and SVG viewBox geometry are semantic exceptions. No external fonts, URLs, images or libraries.

| Family | Literal values | Tokens / effective source |
| --- | --- | --- |
| Spacing | 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 72px | `--s1`…`--s12`; normalized grid; source `.wrap` 24, `.hero` gap 56, sections 72 |
| Body type | 16px base; 14px small; 12px micro; 18px lead | `--text`, `--small`, `--micro`, `--lead`; Arial/system UI, Tamil system sans; source Arial .85rem/1.07rem adapted for reading |
| Heading type | 20, 28, 40, 56px | `--h3`, `--h2`, `--h1`, `--display`; Georgia/system serif; source h3 1.12rem, h2 up to 2.55rem, h1 up to 4.5rem normalized |
| Line height / weight | 1.2 heading, 1.5 body, 1.75 Tamil; 400/600/700 | `--lh-heading`, `--lh-body`, `--lh-ta`; `--regular`, `--semibold`, `--bold`; no Tamil letter spacing |
| Color | #6b431b / #3b2817 | `--bronze`, `--brown-deep`; accessible action/heading variants of the corrected logo's sampled bronze and deep brown |
| Color | #a66a0b / #e7b455 / #f7e3ae / #fbf4e2 | `--gold`, `--gold-bright`, `--gold-soft`, `--ivory`; logo-derived gold/ivory family; gold remains decoration, border or focus rather than small text |
| Color | #2c2318 / #665744 / #d8bd86 / #426044 | `--ink`, `--muted`, `--line`, `--leaf`; warm neutral and state tokens tuned to the new identity |
| Surface / state | #fffdf8 / #f1ddb0 / #fff8e8 / #9a2e2e / #edf3e8 | `--paper`, `--sand`, `--cream`, `--danger`, `--success-bg`; warm logo-matched surfaces plus deliberate error/success additions |
| Radii | 6px / 12px / 999px | `--r-control`, `--r-card`, `--r-pill`; softened controls/cards echo the circular seal without making content ornamental |
| Borders / focus | 1px / 2px / 3px | `--stroke`, `--rule`, `--focus`; source hairline and gold seal; 3px focus outline offset 4px |
| Controls / logo | 44px minimum target; 48px input/crest; 96px textarea | `--target`, `--control`, `--textarea`; source 44px CTA, 48px seal, input 46px normalized |
| Layout | 1120px shell; 720px prose; 280px annotation rail; 240px minimum card | `--shell`, `--prose`, `--rail`, `--card-min`; source shell 1120, remaining deliberate readable layout choices |
| Responsive | 760px collapse; 390px compact | `--bp-mobile`, `--bp-small` documented media-query literals; same source breakpoints |
| Motion | 0ms reduced; 160ms transition; 300ms demo acknowledgement | `--motion-off`, `--motion`, `--feedback`; demo delay below 400ms |
| Decorative exceptions | SVG viewBox 0 0 48 48; no shadow; opacity .55 for disabled | geometry only; `--disabled-opacity`; no decorative size literals outside this table |

At 320px: 16px side gutters, single-column cards/form, wrapped nav/menu and action labels, no fixed footer or horizontal data table. At >760px: 24px gutters, two-column hero/form, three plan cards. At >1120px shell remains centered.
Keep body 16px in both locales; Tamil line height 1.75 and content-driven heights. Long group references wrap. Page headings reduce to 28px on mobile; display heading uses 40px mobile/56px desktop.

## Information architecture and mockup navigation

Public routes are separate pages, not one long landing page. A mockup review toolbar selects one labeled screen frame, locale and scenario; toolbar is explicitly “Design review controls” and is not shipped product UI.
Use offline hash links encoding route and locale, for example `#/en/plans`; route registry contains all 32 combinations. Browser back/forward and equivalent-page language switching must work. Preserve filters and selected plan where relevant. Real application URLs are listed on each frame.
Shared shell: skip link, persistent “Demonstration website — sample content; no live applications” strip, compact identity/location, Home / How chits work / Plans / Auctions / About / Help menu, language switch, Enquire link; active page marked. Help exposes Branch, FAQs, Contact and Why us. Footer links all five legal pages plus all main pages.
Only the page's main action is a filled bronze button. Header Enquire is an outlined/text link on all pages; secondary actions are text or outline. Public shell never exposes staff access as a customer CTA.
For Tamil, change `html[lang]` to `ta`, localize navigation/headings/actions, preserve current route, and retain a visible native-review-pending label. Missing regulated Tamil renders a Tamil approval-pending panel, never silent English fallback. Explicit paired glossary terms may contain English with `lang="en"`.

| Frame / path after locale | Title EN / provisional TA | Component regions (suffixes of `screen-{key}-…`) | Default layout / one primary action |
| --- | --- | --- | --- |
| home / empty | Understand chits, then decide / சீட்டுகளைப் புரிந்துகொண்டு முடிவெடுங்கள் | hero, process-preview, plan-preview, auction-preview, evidence-note | Left title/short explanation, right arch motif + sample notice; 3-step preview, 3 category teasers, latest schedule preview; “How chits work” |
| about / about | About the business / நிறுவனம் பற்றி | introduction, evidence-register, location-context | Page intro, identity/evidence checklist with “Awaiting verification”, local context without history/years/testimonials; “View branch information” |
| how / how-chits-work | How chits work / சீட்டு முறை | process, glossary, obligations, worked-example | Four numbered steps: group/agreement, regular contribution, agreed auction process, continuing obligations; paired terms; risks next to illustrative example; “Explore example plans” |
| plans / plans | Explore example plans / மாதிரி திட்டங்கள் | goal-filter, comfort-filter, comparison, terms-panel | Three equally weighted demo cards: household goal, business planning, longer-term goal; comparison and expandable term list; one selected-plan enquiry action |
| why / why-us | What to verify before choosing / தேர்வுக்கு முன் சரிபார்க்க | checklist, pending-evidence, questions | Evidence-led due-diligence checklist, no awards or promises; “Ask a question” |
| auctions / auctions | Public auction information / பொது ஏலத் தகவல் | overview, current-link, upcoming-link, privacy-note | Explain public-only scope, next record preview, links to current/upcoming with status totals; “View current notices” |
| current / auctions/current | Current auction notices / தற்போதைய ஏல அறிவிப்புகள் | freshness, filters, results, pagination | Freshness banner then filters then stacked notice cards (desktop remains card list); “Apply filters” |
| upcoming / auctions/upcoming | Upcoming auction notices / வரவிருக்கும் ஏல அறிவிப்புகள் | freshness, filters, results, pagination | Same pattern, future schedules and retained corrections; “Apply filters” |
| branch / branch | Branch information / கிளைத் தகவல் | details, contact-status, directions-status | Thiruverkadu context, street/phone/hours verification pending; labelled inert directions/contact controls; “Send a preview enquiry” |
| faqs / faqs | Questions and answers / கேள்விகள் மற்றும் பதில்கள் | search, faq-list, unanswered | Search and six accessible disclosures; “Ask another question” |
| contact / contact | Make an enquiry / விசாரணை அனுப்புங்கள் | context, form, consent, feedback | Selected plan context if any, narrow form, consent/privacy, truthful sink note; “Save demo enquiry” |
| privacy / legal/privacy | Privacy information / தனியுரிமைத் தகவல் | review-status, document, related | Pending approval status and preview-data explanation; no invented retention period or live policy; “Return to enquiry” text link |
| terms / legal/terms | Website terms / இணையதள விதிமுறைகள் | review-status, document, related | Pending reviewed document, preview-only scope; “Contact information” text link |
| grievance / legal/grievance | Grievance information / குறைதீர் தகவல் | review-status, document, related | Appointment/contact pending; no promised resolution target; “Branch information” text link |
| accessibility / legal/accessibility | Accessibility information / அணுகல்தன்மைத் தகவல் | review-status, document, related | Draft accessibility intent, keyboard instructions, feedback route; no untested compliance claim; “Preview enquiry” text link |
| regulatory / legal/regulatory-disclosures | Regulatory disclosures / ஒழுங்குமுறை தகவல் | review-status, document, related | Registration/sanction/agreement evidence pending; no RBI endorsement; “What to verify” text link |
| not-found / invalid locale or path | Page not found / பக்கம் கிடைக்கவில்லை | explanation, recovery | Explain unavailable route; retain safe locale or offer English/Tamil; “Go to home” |
| staff / review-only frame | Content review workspace | collection-nav, editor, approvals, publication, versions, enquiry-sink | Separate staff mock, not public route; collection/role selection, source/locale/expiry gates, version list and preview sink; “Request review” default |

Default Tamil action dictionary (all provisional): Home “முகப்பு”; How “சீட்டு முறை”; Plans “திட்டங்கள்”; Auctions “ஏலங்கள்”; About “நிறுவனம்”; Help “உதவி”; Enquire “விசாரணை”; Apply filters “வடிகட்டியைப் பயன்படுத்து”; Reset “மீட்டமை”; Previous “முந்தைய”; Next “அடுத்த”; Retry “மீண்டும் முயல்க”.
Tamil content safety labels: “மாதிரி உள்ளடக்கம்”; “தமிழ் மொழி ஆய்வு நிலுவையில் உள்ளது”; “அங்கீகரிக்கப்பட்ட தகவல் இன்னும் கிடைக்கவில்லை”. For absent legal/financial Tamil use the last two together; do not substitute English paragraphs. The mock may retain EN/TA bilingual labels in review chrome.
English worked example: “Illustration only, not an available plan: 10 example members × ₹1,000 each = ₹10,000 contributed in one example period. This arithmetic does not describe a payout, return, auction discount or fees. Actual terms and continuing obligations require the verified agreement.” Tamil version stays review-pending rather than silently falling back.
Each plan's disclosure panel lists contribution frequency, duration, group size, auction method, commission/charges, security/eligibility, late-payment implications and verified agreement particulars. Values all say “Awaiting verified terms”; no category implies an open subscription. Optional comfort input accepts a visitor's broad amount but makes no recommendation or affordability judgment.
Six FAQ topics: meaning of a chit; continuing contribution obligations; whether demo groups are open (no); how to check an auction notice; what to do when a notice is stale; what the preview enquiry does (memory-only simulation, actual application uses protected sink). Answers may use concise spec-grounded English; Tamil body remains explicitly review-pending until translated/reviewed.

## Screen state matrix

Review selector offers Default / Empty / Loading / Error / Success for every frame. State changes update a live status and a stable `screen-{key}-state` region without replacing the shell. The following are explicit design variants, not claims about live data.

| Screen(s) | Empty | Loading | Error | Success |
| --- | --- | --- | --- | --- |
| home | No published highlights; education and contact recovery remain | Hero text kept, highlight skeletons with readable loading text | Highlights unavailable; Retry and branch link | Content available; sample badges remain (no artificial success toast) |
| about | Approved identity evidence not supplied | Evidence rows loading | Evidence unavailable; no claims substituted | Evidence register loaded, still pending verification |
| how | Explainer under review; route to FAQs/contact | Four step skeletons, title retained | Explainer unavailable; retry | Full process/example loaded with illustrative warning |
| plans | No published demo categories match; Reset | Three card skeletons | Plans unavailable; clear stale selection, keep enquiry recovery | Selected demo plan summarized; contextual enquiry action enabled |
| why | No approved supporting evidence | Checklist loading | Evidence cannot be checked | Checklist loaded; missing evidence still disclosed |
| auctions | No public notices; branch confirmation guidance | Overview counts and record skeleton | Auction information unavailable; never show a confirmed schedule | Overview available with latest update and sample notice |
| current/upcoming | No matching public notices; Reset + confirm with branch | Keep filters, skeleton list; previous data explicitly unavailable for confirmation | Keep filters, retry, branch confirmation; distinct invalid-filter message | Results count and timestamp announced; filters/pagination reflected in hash |
| branch | Verified contact details not yet available | Details placeholders with loading text | Contact information unavailable; enquiry recovery | Available preview location context; all fake contact controls remain inert |
| faqs | No matching questions; clear search | Question skeletons | Answers unavailable; retry/contact | Matching count; accordion opens without changing page |
| contact | Blank form, selected plan absent, consent unchecked | Submission pending; prevent duplicate submits, retain entries | Field/server/network/rate-limit feedback; retain valid entries and consent | “Demo enquiry saved to this preview only. No message was sent to the branch.”; reference, edit/new enquiry |
| each legal page | Approved document not provided | Document loading below title/status | Document unavailable; no stale policy rendered as approved | Preview document/status loaded; approval-pending remains |
| not-found | Route absent; home/language recovery | Destination resolving | Unknown locale/path recovery | Home recovery link selected; navigate home |
| staff | No records in collection / no sink submissions | Workspace skeleton | Permission denied, missing review fields, expired approval, save failure | Draft saved / review recorded / preview publication allowed / rollback version created, as selected |

## Auction interaction contract

Public card allowlist only: public group reference, date/time (Asia/Kolkata), approved branch/venue or “Venue awaiting verification”, status, last updated, freshness and verified contact availability. Never render participant names, results, prizes, discounts, downloads, payment or private source documents.
Fixed review reference: 19 September 2026, 10:00 Asia/Kolkata. Show sample label on every record. Schedule fixtures use demo group references EX-A/EX-B/EX-C; these are not open groups.
Required scenarios: scheduled (19 Sep 14:00), in progress (19 Sep 09:30), completed (18 Sep 14:00), postponed (original 20 Sep 14:00), cancelled (original 21 Sep 14:00), stale and expired (a formerly scheduled 18 Sep record), unavailable, empty, invalid filters. Upcoming includes two scheduled future examples (20 and 22 Sep). Corrections carry update time.
Postponed: “Postponed — replacement date not confirmed”; retain original date explicitly labelled. Cancelled: “Cancelled — do not attend on the original schedule”. Neither invents replacement time. Completed is a historical notice, never a current schedule. Expired becomes “Schedule expired — confirm with branch”; no active scheduled badge.
Stale banner: “This update may be out of date. Confirm with the branch before making plans.” Unavailable: “We cannot confirm the schedule right now.” Missing verified contacts means branch-information/enquiry recovery, never a fake telephone link.
Filters: public group select, date-from/date-to controls, Apply, Reset. Invalid dates or from>to produce inline and summary errors. Apply resets page to 1; Back restores filters. Hash mirrors intended query fields `group`, `from`, `to`, `page` for offline review. Two records/page makes pagination demonstrable; active filter summary and result count announced.
Auction review toolbar adds scenario selector for all statuses and expiry. Status text and icon/shape accompany color; gold never implies validity. Default show scheduled + in-progress; completed is available through scenario/history presentation, not misclassified as active.

## Enquiry interaction contract

Order: optional selected demo plan banner with Remove; name; contact preference (Call / WhatsApp request, neither sends from preview); contact number; preferred language (English/Tamil); purpose; optional broad budget, locality, message disclosure; consent; submit. No email, KYC or payment data.
Limits for the UI contract: name 2–80 characters; number 7–15 digits after permitted spaces/plus; locality ≤120; message ≤1000. Final server validation and security are backend-owned. Broad budget uses “Prefer not to say” default and illustrative ranges explicitly requiring business review, or optional free short text without eligibility inference.
Use visible required/optional labels. Defaults: locale-selected language, purpose unselected, contact preference unselected, consent unchecked. Purpose options: understand process, discuss demo plan, auction information, other. Three optional fields stay behind “Add optional details”.
Consent preview text: “I agree to store this demo enquiry in the protected preview so the team can test this form. No branch message will be sent.” Link privacy page. Production consent wording/retention/delivery requires separate approval; do not reuse this as live consent.
On submit: immediate pending announcement, one pending submission, no clearing. Invalid: focus error summary linked to each field; fields use `aria-invalid` and `aria-describedby`. Network/server failure has Retry. Rate limited: “Too many attempts. Please try again later.”; no invented countdown. Spam rejection is generic and retains legitimate values.
Success view remains in the form region; heading receives focus. Show demo reference and exact sink confirmation above; “Edit enquiry” restores values, “Start new enquiry” resets values/consent. Mock does not save personal data in localStorage or send any request; memory-only simulation is labelled.
Navigation/language switch preserves unsent values within the demo session; no consent auto-check. Browser refresh may clear memory-only demo values and the demo note says so. Plan enquiry carries only selected demo plan ID/name, never inferred eligibility.

## Staff governance preview

This extra review frame explains M09–M11 without inventing customer accounts. Payload's actual admin conventions may replace its arrangement; the workflow constraints are mandatory.
Collection navigator lists Pages, Navigation/settings, FAQs, Plans, Groups, Auctions, Branches, Legal documents, Media, Staff, Enquiry sink. Testimonials disabled until permission. Localized editing shows English and Tamil status separately and forbids regulated fallback.
Record editor shows draft/version status, public fields separately from private source/owner/verifiedAt/verifiedBy/expiry, approvals and publication destination. Private evidence exists only here. Preview record is permanently marked mock, production publish blocked.
Role selector demonstrates administrator, content editor, auction editor, reviewer/publisher and legal reviewer. Editors save/request review; auction editor cannot publish; legal reviewer records legal approval but cannot publish; publisher requires all gates. Administrator also cannot bypass mock/production/approval checks.
Required staff scenarios: empty/loading/save error; editor publication denied; missing owner/source; missing Tamil/legal approval; expired verification; legal approval recorded but unpublished; eligible preview publish; production mock rejection; version rollback creating a new draft; restricted enquiry/staff collection denied; sink submitted/empty. No real authentication or authorization is claimed by the mock.
Inline blocked reasons next to disabled Publish, plus a review checklist. “Request review” changes local status only; no notification or outbound message. “Restore version” restores the prior draft in the simulation and offers Undo before any new publish.

## Numbered callouts and stable mapping

Each visible callout badge points to its annotation. IDs are unique in the entire live DOM; render one route frame at a time or prefix all hidden-frame IDs. Each mapped component region has `data-qa="screen-{key}-{region}"`; shell/chrome use `shell-*` / `review-*`. Nested interactive controls add their own stable descriptive suffix. State panels are independently identified.

| # | Region / design move | Rationale |
| --- | --- | --- |
| 1 | `shell-demo-banner` / persistent sample status | P1/P2 error prevention; preview never looks like live availability |
| 2 | `shell-navigation` + `shell-language-switch` / equivalent routes | Jakob: familiar navigation; no language-switch detour through home |
| 3 | `screen-home-hero` / education-first action | Hick: one clear first step; bronze button is the Von Restorff emphasis |
| 4 | `screen-how-obligations` + `screen-how-worked-example` / risks next to example | Miller/chunking: four process steps and paired terms; no promised benefit |
| 5 | `screen-plans-comparison` / three demo goals and complete pending terms | Tesler: system carries chosen context; no eligibility calculation |
| 6 | `screen-current-freshness` / status and freshness together (also upcoming) | P3 recognizes when a visit requires branch confirmation |
| 7 | auction filters/results / URL state and explicit corrections | User control: Back/reset; postponed/cancelled remain discoverable |
| 8 | `screen-contact-form` / short required path, optional expansion | Fitts: full-width nearby submit on mobile; Occam removes unnecessary inputs |
| 9 | `screen-contact-feedback` / pending/errors/sink success | Doherty: immediate feedback; truthful completion without delivery claim |
| 10 | legal review-status / locale approval gate | No invented legal facts and no silent English fallback |
| 11 | `screen-staff-publication` / role and release gates | P4 sees exact reason publication is unavailable |
| 12 | `shell-footer` / full sitemap and recovery links | Memorability and no dead ends; help/legal locations stay consistent |

Annotation rail is desktop side panel or mobile disclosure below review toolbar; badges are keyboard links with descriptive accessible names, not icon-only tooltips. Callouts for repeated patterns use unique IDs and share annotation numbers.

## Efficiency and accessibility acceptance

Efficiency pass: home→explainer is 1 click; home→plans→select→enquiry is 3 clicks with plan context carried. Header Auctions→Current is 2 clicks; group filter+Apply is 2 inputs/actions, date range optional. FAQ answer is 1 disclosure action after reaching FAQs. Locale switch is 1 click on same page.
Enquiry required work: name, preference, number, purpose (4 inputs), language defaulted, consent (1 check), submit (1 action); no OTP/account step. Optional details add one disclosure action. Staff draft→request review is one action after required fields; irreversible live publish is outside demo.
Keyboard order: skip→identity/nav→locale→main content→form/actions→footer; review toolbar clearly precedes product shell and may be skipped. Mobile menu toggles with button/aria-expanded and closes on Escape; focus returns to toggle. No focus traps or hover-only actions.
Contrast: use ink/bronze/muted on ivory/paper; ivory on bronze or deep brown for actions and footer; gold only for borders, focus and decorative fills with dark text. Verify contrast in implementation, especially status states; do not claim measured compliance from this design.
Use one h1 per displayed page, headings in order, fieldsets/legends for grouped inputs, explicit form labels, `aria-current`, live polite result/status region and alert error summary. Skeletons are aria-hidden with separate loading status. Focus visible 3px outline with offset.
Respect reduced motion, browser zoom, 320px viewport and long Tamil wrapping. Content height is never capped; buttons can wrap. No status uses color alone. Disabled contact controls include adjacent reason text.
Downstream acceptance: 32 routes, 16 unique page designs, all five base states, all auction/status/filter variants, all enquiry outcomes, Tamil pending behavior, staff gates, keyboard path and no external requests. Mock behavior is a design simulation; app/API/security/SEO checks remain implementation work.

## Five-pillar scorecard

| Pillar | Score / 5 | Evidence and named weakness |
| --- | --- | --- |
| Learnability | 4 | Education-first home, separate pages and plain status labels; financial terminology still needs customer comprehension testing |
| Efficiency | 4 | Contextual three-click enquiry path and persistent auction access; secondary pages require Help menu on small screens |
| Memorability | 4 | Stable bronze/gold/ivory shell and consistent recovery/navigation; bilingual terminology remains provisional |
| Error prevention | 4 | Mock labels, explicit freshness, consent and publication gates; UI cannot establish backend enforcement |
| Satisfaction | 3 | Calm local visual identity and truthful completion; approved Tamil, real contact details and confidence-building evidence are missing |

Named weakness: the preview cannot validate native Tamil comprehension or business trust without appointed reviewers and real evidence. No persona walkthrough or accessibility measurement is claimed. Revisit scores after those checks, not after aesthetic polishing alone.

## Phase 11 copy addendum (2026-11-21)

Customer-facing copy states what a visitor needs in plain words and never shows internal workflow or evidence status (publication approval, pending verification, owner draft, source-backed). Where information is missing the page says it is not available yet and points to the branch. Preview notes (demo banner, "Sample content — preview only" labels, footer note, preview enquiry wording) render only outside production (D-065). A page with no Tamil shows "This page is not available in Tamil yet" (D-067). Legal pages render a plain-text body with headings and lists once approved (D-066). Where this dossier quotes older recovery wording ("Send a preview enquiry", "Preview enquiry"), the shipped wording is now "Send an enquiry".

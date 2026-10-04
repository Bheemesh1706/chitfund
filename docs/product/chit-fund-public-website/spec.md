# Problem & Goal

Build the first complete bilingual public website slice for Sri Devi Karumari Amman Chit Funds, Thiruverkadu: a locally runnable, reviewable mock implementation of education, plan discovery, public auction information and enquiries with a governed CMS. Completion means all routes and workflows below work with safe sample content and documented acceptance evidence. Public launch remains gated on approved business/Tamil/legal content and operations readiness.

Underlying problem: people currently lack one clear, local source to understand the service, assess supplied evidence, check public auction updates and request branch help. The aim is informed contact and dependable information, not online financial participation. The riskiest assumption is that the business can supply approved bilingual information and keep auction data current.

# Persona & JTBD

Primary P1 is the local prospect; P2 is the family decision-maker; P3 is the existing subscriber; P4 is the staff editor/publisher. See [personas](../personas.md) for jobs, evidence and explicit assumptions. These personas come from supplied plans, not validated interviews.

Canonical job: when considering a chit, understand its process and obligations, inspect reliable local information and ask the branch about suitability. Secondary job: find an approved auction update and recognize when branch confirmation is necessary.

# Industry Research

The [grounding record](grounding.md) preserves source provenance, verified findings, recon and evidence limits. Requirement source IDs below refer to that record.

The [Chit Funds Act record](https://www.indiacode.nic.in/indiacode/handle/123456789/1797?col=123456789%2F1362&view_type=search) supports treating product information as governed content; it does not verify this business's credentials (R1). Supplied competitor research supports separate education/trust pages and goal-oriented discovery, while its observed empty catalogue argues for honest sample/empty states (B2).

Forms need explicit [labels/instructions](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) and [text error identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) (R2–R3). English/Tamil pages need programmatically declared [page language](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html) (R4). UX should reuse these findings. Exact regulatory wording and Tamil wording still need appointed reviewers; the supplied RBI page could not be freshly verified.

# Classification

New-build. Delegated recon found README, decision log and pipeline state, with no existing application source. Prior plans and HTML concepts supply product direction, not a production application. Stack is already decided: Next.js App Router, integrated Payload CMS, PostgreSQL, shadcn/ui and production object storage (I1).

# Current State

Work lives in `/Users/bheemesh/Documents/chit-fund-website`; `base` is the integration branch and each accepted phase merges locally from a separate phase branch (U1). The decision log records accepted architecture choices. There are no verified live contacts, legal claims, plan availability or production integrations. The mock build and its verification are authorized; push, public deployment and contacting real people are not currently authorized.

# Gaps

The application, CMS content model, bilingual pages, auction freshness behavior and server enquiry flow must be implemented. Owner inputs missing: identity/sanction evidence, approved story/claims, financial terms, real contacts, Tamil review, media rights, staff accounts, update/response targets, retention policy and hosting/delivery credentials. Use typed placeholders, labelled mock records and a local enquiry sink; none of these gaps prevents the review build. They do prevent production release.

# Relevance Verdict

Strongest case against building: a broad website and CMS could create misleading confidence or stale auction information if the business cannot staff bilingual review and maintain source documents; a smaller contact-only page would impose less operational burden.

Given the explicitly chosen scope and two distinct visitor jobs, the four-risks scorecard supports completing one controlled-preview public website slice with enforceable publication gates. The recommendation is **build**, with public launch conditional on the unresolved content and operations evidence.

# Resolved Q&A

| Question | Resolution / default | Evidence |
| --- | --- | --- |
| Where and how is work integrated? | Documents repository; `base`; individual phase branches, acceptance then local merge; crucial decisions in the decision log. | U1, repository state |
| What platform? | Next.js App Router + integrated Payload + PostgreSQL; object storage in production; shadcn/ui primitives. | I1 |
| What can visitors do? | Read education/plans/public auction updates and request contact. No account, KYC, payment or bidding. | W1–W3 |
| Which languages? | Separate `/en` and `/ta` routes, equivalent-page switching. Preview Tamil is review-pending; native approval is mandatory before launch. | W2 |
| What can ship without real business inputs? | Complete local/controlled-preview mock experience with visibly labelled samples, disabled unverified contacts and enquiry sink. | I1–I3 |
| Who approves and operates the live service? | Placeholder owners by role: business, native Tamil, legal/privacy, auction publisher and technical operations. Appoint before launch; no invented names or SLAs. | W3, I4 |
| Which dates and timezone? | Store consistent timestamps; display Asia/Kolkata with explicit zone. Seed dates relative to a configurable reference; use fixed test time. | I2 |
| Need another interview now? | No; supplied plans resolve scope and stack. Persona assumptions and missing owners remain visible and testable during walkthrough. | W1, I1, B1 |

# Tech Story

A visitor finishes by understanding a plan's example/availability status and receiving truthful confirmation that an enquiry was saved to the preview sink, or by finding an auction's public status and freshness. Working backward: accessible form/list states use a protected server endpoint and published-content queries; those read structured, localized Payload content backed by PostgreSQL; staff use drafts, roles, source evidence, review and expiry before publication. Public frontend pages are server rendered and share locale-aware navigation. No workflow creates financial participation or subscriber records.

# Content Priority

1. Service meaning, local identity evidence, demo status and a clear enquiry/branch next step.
2. Process, obligations, risks, transparent plan terms and worked examples labelled illustrative.
3. Current/upcoming auction status, update time and confirmation guidance.
4. Verified branch/contact details, FAQs and consent/privacy information.
5. Approved story, people, testimonials and decorative identity; omit unsupported proof claims.

These are requirement priorities; UX owns screen structure and visual hierarchy.

# Requirements

Every Must has a named evidence source; source IDs resolve in [grounding](grounding.md).

| ID / requirement | Source | MoSCoW |
| --- | --- | --- |
| M01 Implement distinct bilingual pages for `/[locale]`, `/about`, `/how-chits-work`, `/plans`, `/why-us`, `/auctions`, `/auctions/current`, `/auctions/upcoming`, `/branch`, `/faqs`, `/contact`, and `/legal/privacy`, `/legal/terms`, `/legal/grievance`, `/legal/accessibility`, `/legal/regulatory-disclosures`; validate locale and unknown routes. | W2 route/legal scope; I3 route matrix | Must |
| M02 Shared responsive header/footer, real navigation links, active route, Enquire CTA and equivalent-page language switch; preserve locale in later navigation; each page has title/description, canonical/hreflang, correct HTML language and sitemap entry. Preview stays noindex; do not emit unverified structured business data. | W2; I3; R4 | Must |
| M03 Present plain-language chit process, obligations/risks, paired terminology and a clearly labelled worked example. Plan categories expose sample/open status and required disclosures: frequency/duration, group size where relevant, auction method, commission/charges, security/eligibility, late-payment implications and verified agreement particulars. Missing real terms remain visibly pending. No promised return or unsupported RBI/registration claim. | W2; W1 content guardrails; B1; R1 | Must |
| M04 Seed three clearly marked demo plan categories/groups; allow visitors to compare broad goals/instalment comfort and carry chosen plan context into an enquiry. No claim that mock groups are open. | I2; W1 prospect job; B2 | Must |
| M05 Current/upcoming auction lists support URL-based public group/date filters and pagination, status, branch/venue, Asia/Kolkata date/time and last update. Cover scheduled, in-progress, completed, postponed and cancelled; empty, invalid-filter, loading, failure and stale states are explicit. Expired records cannot remain valid current schedules; stale/unavailable data says to contact the branch to confirm. Retain relevant cancelled/postponed notices with correction time without implying a replacement date. | W3; I2; I3 | Must |
| M06 Public auctions use an explicit field allowlist: public group reference, time/zone, branch/approved venue, status, update/freshness and verified contact. No names, phones, KYC, payments or personal subscriber fields. Result/prize/discount/winner/download fields are off until separately approved. | W3; I3 | Must |
| M07 Server enquiry validation, length/format limits, consent, rate limit and spam handling; collect only name, contact preference/number, language, purpose, optional broad budget/locality/message and optional plan context. Budget/message/locality remain optional; consent is unchecked initially. Visible labels and field-specific text errors; pending/success/failure states must not lose correct entries. | W3; R2; R3 | Must |
| M08 Local/preview submissions go only to a non-public enquiry sink with truthful demo confirmation. Do not forward or claim delivery. Store consent timestamp/version and only required follow-up data; restrict access and avoid personal data in application logs. Real delivery, retention/deletion and response target require configured owners before launch. | W3; I3 enquiry gate; I4 privacy | Must |
| M09 Integrated Payload manages localized pages, navigation/settings, FAQs, plans, groups, auctions, branches, legal documents, media and named staff users with typed fields, drafts, versions, review provenance and rollback. Testimonials remain disabled absent permission. Disable locale fallback for regulated copy. | I1; I2 | Must |
| M10 Enforce administrator, content editor, auction editor, reviewer/publisher and legal reviewer responsibilities on server operations; an auction editor cannot publish; legal approval alone does not publish. Public reads return only approved/published permitted fields; no unauthenticated CMS writes or staff/enquiry exposure. Explicitly enforce access on user-context Local API calls. Production named-account/MFA arrangement is a release gate. | I2; W3 controlled publication | Must |
| M11 Publish hooks validate source/owner/approvals, `verifiedAt`, `verifiedBy`, expiry and locale requirements and revalidate public pages after approved changes. Availability failures must not transform drafts or stale schedules into valid public content. | W3; I2; I3 | Must |
| M12 Idempotent mock seeding uses stable keys and a configurable reference date, bilingual route content, at least six FAQs, three plans/groups, one current/two upcoming plus postponed/cancelled/completed auction examples and branch/legal/media fixtures. Add an in-progress fixture for coverage. Seed execution is guarded to local/preview; no secrets or admin passwords in fixtures. | I1; I2; M05 coverage | Must |
| M13 Mock/demo banner and per-record sample status remain visible; raw placeholder tokens never render. Fake phone/map/email links are inert. Production publication/content checks reject mock records, unresolved placeholders and missing approvals; preview uses approved-for-preview fixtures without implying legal approval. | I1; I3; I4 | Must |
| M14 Verify both locales from 320px through desktop, Tamil wrapping, keyboard navigation/focus, labels/errors, heading structure, contrast, reduced motion and screen-reader names. Provide loading/empty/error boundaries and useful not-found handling. | I3; I4; R2–R4 | Must |
| M15 Establish runnable dev/build/lint/typecheck/test/migration/seed/content-check commands with truthful status. Verify role restrictions, seed idempotency, route parity, freshness boundaries, sink isolation and mock-publication rejection. Track route/workflow acceptance and crucial implementation decisions before phase merges. | U1; I3; I4 | Must |
| S01 Consent-gated, privacy-aware event hooks for language, explainer, plan interest, enquiry success and contact/directions; disabled by default without an approved analytics provider and consent configuration. | W3 analytics; I4 privacy | Should |
| S02 Recovery/operator handoff covers migration, backup/restore, monitoring, expiry/correction, rollback and replacing content. Document runnable local checks and unresolved production dependencies honestly. | I4; W3 operations | Should |
| C01 Downloadable explainer or approved public notice after content/legal approval. | W2 later content | Could |
| N01 Accounts, login for customers, KYC, payments, bidding, personal records, CRM automation or financial calculators projecting benefit. | W1 boundary; I1; B2 superseded scope | Won't |

# Acceptance Criteria

1. All 32 route/locale combinations in M01 load distinct intended pages with shared navigation; unknown locale/path returns useful 404. Language switch reaches its counterpart. Correct `lang`, unique metadata, canonical/hreflang and preview noindex are inspectable (M01–M02).
2. A prospect can read the process/example, compare demo categories, reach a contextual enquiry and identify that no plan is open for subscription. Required terms are either illustrative and labelled or pending verification (M03–M04).
3. Fixed-time fixtures exercise current/upcoming, in-progress, completed, postponed, cancelled, expired, empty and unavailable auction states. Group/date filters and pagination work; expired schedules do not present as confirmed/current; notices and branch-confirmation guidance remain clear (M05).
4. Public auction serialization/API inspection returns only allowed fields and cannot expose subscriber identity, payment or staff-only approval evidence (M06, M10).
5. Invalid enquiry, absent consent, spam and rate-limit cases fail server-side with accessible truthful feedback. Valid local/preview submission reaches only the protected sink, records consent/version and displays demo confirmation; no network request contacts a real person/provider (M07–M08).
6. Role checks demonstrate editor publication denial, publisher workflow validation, legal-review separation, unauthenticated write denial and staff/enquiry read denial. Draft/unapproved content is absent from public queries, including privileged API call paths; regulated Tamil does not silently use English (M09–M11).
7. Run seeding twice at fixed reference time: stable record counts/relationships, all required bilingual content/status fixtures, no duplicate keys and no committed credentials. Seeding rejects production mode (M12).
8. Preview shows sample/approval-pending states with no raw placeholder tokens or working fake contact links. Publication and production content checks reject seeded mocks, placeholders and missing required approvals (M13).
9. Review representative pages/forms/navigation in both languages at 320px, tablet and desktop: no obstructive overflow; readable Tamil; complete keyboard path; focus and text errors; automated accessibility checks plus documented screen-reader sampling (M14).
10. Production build, lint/type-check and relevant workflow checks pass in the created repository. Commands requiring PostgreSQL or other services are demonstrated with those services or recorded as blocked, never claimed passed. Route/phase acceptance evidence and decisions are recorded before merge to `base` (M15).
11. Preview acceptance is recorded separately from production readiness. Public release remains blocked until zero mock/placeholder content, business/Tamil/legal approvals, verified contacts, real delivery/retention owners, named staff access, infrastructure/migration/recovery/monitoring checks and deployment authorization exist (I4).

# Success Metrics

Preview: every required bilingual route and critical workflow passes; no public personal auction data, false delivery claims, actionable fake contacts or production-eligible mock records. Owner walkthrough participants can explain sample status, find a schedule/freshness notice and submit a preview enquiry without assistance; record failures and task completion, not invented conversion targets.

After an authorized launch: qualified consented enquiries, follow-up time against the owner's agreed target, branch calls/visits citing the website, and schedule-support queries before/after adoption. Collect a baseline first; configure analytics only with privacy approval. These outcomes have no fabricated present-day baseline.

# Out of Scope

Customer accounts/KYC/payments/receipts, bidding and personal auction records belong to a separate transactional app. Live eligibility, return projections and invented availability would exceed the evidence. Automated CRM campaigns, OTP, downloads/testimonials without approval and unrestricted page building add unnecessary complexity. Public deployment, real outbound contact and production legal approval are separate gates requiring owners and authorization; local implementation does not imply them.

# Four-Risks Scorecard

Scale: 1 = weak confidence, 5 = strong evidence. Scores are confidence, not calculated risk probabilities.

| Risk | Confidence | Evidence / weakness / next check |
| --- | --- | --- |
| Value | 3/5 | Plans identify coherent prospect and subscriber jobs; no direct customer validation or baseline. Preview task walkthrough must test comprehension and usefulness. |
| Usability | 3/5 | Bilingual routes and W3C patterns support access; financial terminology, Tamil wrapping and freshness messages may still confuse. UX must test these, including narrow/mobile views. |
| Feasibility | 3/5 — PROVISIONAL | Stack is selected, but no working app/DB exists. Backend/UI stages must confirm supported package compatibility, publication/access rules, seed behavior and deployable runtime. |
| Viability | 2/5 | Main weakness: unverified business/legal content and unnamed ongoing content/operations owners. Preview is feasible; public release cannot pass until these are resolved. |

Recommendation: build the controlled-preview website slice; preserve the production gates throughout implementation.

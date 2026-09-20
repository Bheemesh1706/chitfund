# Backend blueprint — public chit-fund website

Status: implementation contract for the greenfield server layer. This document plans backend work only; all file paths beginning `src/`, `payload/`, `tests/` or `scripts/` are future paths, not existing files. Evidence for the chosen stack and required UX states is `spec.md` M01–M15, `ux-notes.md` and `.state.md`; the repository has no application source (`README.md:1-14`).

## Stack Summary (with evidence)

The implementation is a single Next.js App Router deployment with Payload configured in that application, PostgreSQL as the authoritative relational store, and object storage for production media. This is the accepted architecture in `spec.md:21-31` and `.state.md` “Resolved choices”; no server inventory exists, so this is conventions-authoring rather than reuse planning. Server-rendered route modules call a deliberately narrow content-read service that uses Payload Local API with a public-read allowlist; browser code never receives a general CMS token or collection access.

Locale is `en` or `ta`, represented by distinct `/en/...` and `/ta/...` routes. Payload localization stores localized fields. Regulated or legally material fields use `fallbackLocale: false`; a missing Tamil value becomes the UX approval-pending state described in `ux-notes.md:104-119`, never English text. Shared labels may fall back only when explicitly non-regulated and marked so in the contract.

| Layer | Convention / future path | Reason |
| --- | --- | --- |
| Payload config and database adapter | `src/payload.config.ts`, `src/lib/payload.ts` | One CMS, roles, drafts, versions and Local API (M09–M11). |
| CMS schema | `src/collections/*`, `src/globals/*`, `src/access/*`, `src/hooks/*` | Typed records and server-side publication gates. |
| Public read ports | `src/server/public-content.ts`, `src/server/public-auctions.ts` | One allowlisted DTO per public datum; no CMS-shaped response leaks. |
| Enquiry write port | `src/server/enquiries.ts`, `src/app/api/enquiries/route.ts` | Protected preview-only sink, validation and rate limit (M07–M08). |
| Cache/invalidation | `src/server/revalidate.ts` | Revalidate only after successful approved publication. |
| Seed/content checks | `scripts/seed.ts`, `scripts/content-check.ts`, `src/seed/*` | Stable safe fixtures and production blocks (M12–M13). |
| Operational configuration | `.env.example`, `docker-compose.yml`, `src/server/env.ts` | Explicit local PostgreSQL/object-storage boundary and fail-loud configuration checks. |

## Data Contracts

All public DTOs are additive: clients tolerate unknown fields, while the producer emits only the listed fields. Payload document shapes, access metadata, source evidence, staff identities, private media URLs and enquiry data never cross these ports.

| Datum | Type | Endpoint-or-port shape | Source of truth | Existing path:line or step number |
| --- | --- | --- | --- | --- |
| Site shell and route metadata | `PublicSiteSettings { demoBanner, nav[], footer[], locale, seo }` | `getSiteShell(locale)` | `site-settings` global + `navigation` global | Step 3 |
| Structured route content | `PublicPage { slug, title, description, blocks[], isMock, approvalStatus }` | `getPublishedPage(locale, slug)` | `pages` collection | Step 4 |
| Process/plan explanation | typed blocks: `processSteps`, `glossary`, `obligations`, `workedExample`, `disclosures` | Included in `PublicPage`; `getPublishedPlans(locale, filters)` | `pages`, `plans`, `groups` | Step 4, 5 |
| Plan comparison / enquiry context | `PublicPlan { id, stableKey, name, goal, status:'sample'|'pending', disclosureSummary, enquiryContext }` | `getPublishedPlans(locale, { goal?, comfort? })`; plan ID carried to `POST /api/enquiries` | `plans`; groups only enrich a permitted sample disclosure | Step 5 |
| Public auction notice | `PublicAuction { id, groupReference, scheduledAt, timezone:'Asia/Kolkata', venueLabel, status, lastUpdatedAt, freshness:'fresh'|'stale'|'expired', correction?, verifiedContactAvailable }` | `listPublicAuctions({ locale, scope:'current'|'upcoming'|'overview', group?, from?, to?, page, pageSize })` | `auctions` joined to public `groups` / `branches` | Step 6 |
| Auction page result | `{ records: PublicAuction[], page, pageSize, total, totalPages, appliedFilters, generatedAt, availability:'available'|'unavailable' }` | Server component uses port; no unauthenticated general `/api/auctions` route in phase one | derived from `auctions` | Step 6 |
| Branch display | `PublicBranch { name, locality, addressLines?, directionsStatus, verifiedContactAvailable }` | `getPublicBranches(locale)` | `branches` collection | Step 7 |
| FAQs | `PublicFaq { id, question, answer, category? }[]` | `getPublishedFaqs(locale, query?)` | `faqs` collection | Step 7 |
| Legal page | `PublicLegalDocument { kind, status:'pending'|'approved-preview'|'published', title, body?, reviewedAt? }` | `getLegalDocument(locale, kind)` | `legal-documents` collection | Step 7 |
| Public media | `{ alt, caption?, width, height, renditionUrl }` | returned only within an allowlisted parent DTO | `media` collection / object store | Step 8 |
| Enquiry request | `CreatePreviewEnquiry { name, contactPreference, contactNumber, preferredLanguage, purpose, budget?, locality?, message?, planId?, consent:true, consentVersion }` | `POST /api/enquiries` JSON; `201 { reference, mode:'preview-sink' }` | `enquiry-sink` collection; local/preview only | Step 9 |
| Publication evidence (private) | `Governance { owner: User, sourceReference, verifiedAt, verifiedBy: User, expiresAt?, review: { tamil?, legal?, publisher? }, isMock, stableKey }` | Payload Local API only under authenticated user context | private fields on governed documents | Step 3–8 |

### Common governed-document fields

`pages`, `plans`, `groups`, `auctions`, `branches`, `faqs`, `legal-documents` and relevant globals carry: `stableKey` (unique, immutable seed/fixture key), `isMock`, `publicationTarget` (`preview` or `production`), `sourceReference`, `owner`, `verifiedAt`, `verifiedBy`, `expiresAt?`, `tamilReviewStatus`, `legalReviewStatus`, `publisherApproval`, `approvalNotes?`. Payload drafts/versions are enabled for these governed collections. `sourceReference`, owners, approvals and verification values are private and never serialized to public DTOs.

`publicationTarget:'production'` requires all mandatory governance fields, non-mock content, no unresolved placeholder marker, approved required locales, and non-expired verification. `preview` permits marked mock fixtures only when `approvedForPreview` is true. An administrator is subject to these rules; no role bypass exists.

### Payload globals and collection field contracts

| Schema | Exact fields / constraints | Public use |
| --- | --- | --- |
| `site-settings` global | `businessDisplayName`, `demoBanner` (localized), `defaultLocale`, `timezone='Asia/Kolkata'`, `previewMode`, `verifiedContactStatus`, `seoDefaults`; governed fields above where claims appear | `getSiteShell`; no unverified phone/email/map URL. |
| `navigation` global | localized `primaryItems[] { label, routeKey }`, `helpItems[]`, `footerItems[]`; route keys from the fixed M01 registry, not arbitrary URLs | Shell navigation and equivalent locale switch. |
| `pages` | `slug` from enumerated public route keys, localized `title`, `description`, `blocks`; `contentClassification: education|trust|regulatory`; `seo` | Home, about, how, why-us and route-specific content. `regulatory` blocks disable fallback. |
| `plans` | `stableKey`, localized `name`, `goal`, `summary`, `sampleStatus`, `frequency?`, `duration?`, `groupSize?`, `auctionMethod?`, `commissionCharges?`, `securityEligibility?`, `latePaymentImplications?`, `agreementParticulars?`, `enquiryContext`; all financial terms have `verificationState` | Three sample comparison cards; all values marked sample or awaiting verification. |
| `groups` | `stableKey`, `publicReference`, `plan` relation, `publicStatus`, optional non-sensitive display attributes only | Public group filter options and plan linkage. No membership, payment or personal fields. |
| `auctions` | `stableKey`, `group` relation, `scheduledAt` UTC timestamp, fixed display zone, `status: scheduled|in_progress|completed|postponed|cancelled`, `publicVenueLabel?`, `branch` relation, `lastUpdatedAt`, `correctionText?`, `originalScheduledAt?`, `freshnessThresholdMinutes`, `verifiedContactAvailable`, `publiclyVisibleUntil?`; private Governance | Auction DTO allows only listed public fields. Date/status rules in Step 6. |
| `branches` | `stableKey`, localized `name`, `locality`, `addressLines?`, `directionsStatus`, `contactStatus`; contact values held separately and excluded until verified | Branch information and recovery guidance. |
| `faqs` | `stableKey`, localized `question`, `answer`, `category?`, `sortOrder` | Six sample FAQ records. Regulated answers disable fallback. |
| `legal-documents` | `stableKey`, `kind: privacy|terms|grievance|accessibility|regulatory-disclosures`, localized `title`, `body?`, `documentStatus`, `reviewedAt?`; Governance including Tamil/legal review | Each legal route. Missing/under-review Tamil returns pending panel contract. |
| `media` | file metadata, localized `alt`, `caption?`, `isMock`, `rightsStatus`, `storageKey`; deny public original access unless linked by public approved record | Render only an approved rendition; local uses filesystem, production uses object storage adapter. |
| `users` | Payload auth user with `name`, `email`, `roles[]: administrator|content_editor|auction_editor|reviewer_publisher|legal_reviewer`, `mfaConfigured` | Private administration only. Named accounts/MFA are production gate. |
| `enquiry-sink` | `reference`, encrypted-at-rest database fields `name`, `contactPreference`, `contactNumber`, `preferredLanguage`, `purpose`, `budget?`, `locality?`, `message?`, `planStableKey?`, `consentAt`, `consentVersion`, `mode='preview'`, `createdAt`, `spamDisposition`, `requestFingerprint`; no public access | Preview only; no email, no CRM forwarding, no retention promise. |

## Read-Write Path Map

All public page loads are server rendered. “Loading” means the UI skeleton/boundary is rendered while an uncached server read resolves; it does not authorize stale content to appear confirmed. Unexpected database/CMS failures are logged without PII and return the stated fail-soft state.

| Screen / state | Server read or write path | State semantics |
| --- | --- | --- |
| Shared shell, default | `app/[locale]/layout.tsx` → `getSiteShell(locale)` | Published allowlisted settings/navigation; invalid locale calls `notFound()`. |
| Shared shell, loading/error | Next route `loading.tsx` / `error.tsx`; `getSiteShell` | Skeleton retains demo banner; error shows recovery, no saved stale business claim. |
| Home, About, How, Why-us: default/empty/loading/error | `app/[locale]/.../page.tsx` → `getPublishedPage(locale, slug)` | No document/approved block becomes route-specific honest empty/pending panel. DB failure is fail-soft page error with branch/enquiry recovery. |
| Plans: default/filter/empty/error | `app/[locale]/plans/page.tsx` → `getPublishedPlans(locale, URLSearchParams)` | Plan ID/name context from selected DTO only. Invalid filters normalize or show resettable empty; unavailable data does not imply availability. |
| Auctions overview | `app/[locale]/auctions/page.tsx` → `listPublicAuctions({ scope:'overview' })` | Derived counts/status summary only from published records. Empty/unavailable explicitly directs branch confirmation. |
| Current / Upcoming: default and URL filter/page | `app/[locale]/auctions/current/page.tsx`, `.../upcoming/page.tsx` → `listPublicAuctions(...)` | Validate `group` against published public references, ISO dates and positive bounded `page`; invalid dates return 400-shaped UI state with filters preserved; out-of-range page yields empty/reset guidance, not server error. |
| Auction: loading/error/stale/expired | same port plus `now` injected from clock | `scheduledAt`/status/freshness calculation determines `fresh|stale|expired`; expired scheduled notice is never returned as confirmed current. `postponed`/`cancelled` retain original time and correction update. Failure returns availability=`unavailable`, no prior record is promoted. |
| Branch, FAQs, legal routes | `getPublicBranches`, `getPublishedFaqs`, `getLegalDocument` | Missing verified contacts yield inert controls/recovery. Legal/Tamil missing returns pending contract; no fallback. |
| Contact default | `app/[locale]/contact/page.tsx` uses plan context via safe URL param / server read | Invalid/unknown plan context is discarded and shown as no selection; no eligibility derivation. |
| Contact submit pending/success/validation/rate/spam/error | browser form → `POST /api/enquiries` → `createPreviewEnquiry` | Input server-validated; `201` returns preview reference; `422` field errors, `429` generic rate message, `400/403` generic spam response, `503` retryable sink failure. Valid form values remain client side after non-success. |
| Staff CMS state | Payload Admin Local API under authenticated `req.user` | Not a public route. Access policy checks every Local API call; staff/enquiry collection queries denied to unauthenticated/public calls. |
| Publish/review/rollback | Payload hooks on create/update/change status | Draft save is idempotent by document ID/version; publish validates gates then revalidates tags/paths. Restore creates a new draft version, never rewrites historic version. |

## Schema & Migrations

PostgreSQL is the sole database authority. Payload migrations are checked into `src/migrations/`; media object keys are references only and do not replace database recovery. Establish the initial schema through an explicit migration rather than relying on an implicit development push.

1. Define migration `src/migrations/001_initial_public_site.ts` for users, Payload internals, globals, listed collections, indexes (`stableKey`, public auction `status/scheduledAt`, public group reference, enquiry `createdAt`) and relations. Done when a blank local PostgreSQL database migrates cleanly.
2. Write a migration test beside it (`src/migrations/001_initial_public_site.test.ts`) that starts from the immediately preceding schema snapshot and asserts upgrade plus Payload initialization. Done when it runs in the project integration-test database.
3. Before applying any schema migration beyond local development, take a verified database backup and record its restore command/version in the release runbook. Object-store versioning/backup is separately verified; do not assume database backup captures media.
4. Rehearse the migration on a copy of realistic, sanitized production-shaped data: restore the copy, run migration, run content-check and public read smoke tests, measure duration/locks, and retain the output as release evidence. This is required even for additive fields.
5. Use expand → migrate → contract: add nullable/additive fields and dual-read where needed; backfill with a resumable stable-key cursor; switch readers only after verification; remove old fields in a later release. No deployment may remove a field read by a still-running version.
6. If rehearsal or production verification fails, stop rollout, restore the database backup only when necessary and safe, redeploy the prior application version, invalidate no extra cache, and document whether media keys require separate restoration. Do not run an unreviewed down migration against production.

## Implementation Steps

1. **Runtime configuration — future `.env.example`, `src/server/env.ts`, `docker-compose.yml`, `src/server/env.test.ts`.** Define `DATABASE_URL`, `PAYLOAD_SECRET`, `APP_ENV=local|preview|production`, `SEED_REFERENCE_TIME`, local-media versus production-object-storage configuration, preview sink enablement and rate-limit storage configuration. Parse and reject missing/unsafe production configuration at boot. Test production cannot enable mock seed or preview sink.
2. **Payload foundation — future `src/payload.config.ts`, `src/lib/payload.ts`, `src/migrations/001_initial_public_site.ts`, colocated migration test.** Configure PostgreSQL, localization `['en','ta']` with default `en`, draft/version support, admin and storage adapters. Establish migration and execute the blank-DB test described above.
3. **Governance/access primitives — future `src/access/*`, `src/hooks/governance.ts`, `src/fields/governance.ts`, `src/collections/users.ts`, colocated access/hook tests.** Implement role predicates, user-context Local API enforcement, private governance field group, status transition validation and audit events. Assert auction editor and legal reviewer cannot publish, publisher needs all gates, administrator cannot bypass production mock/placeholder block, and unauthenticated staff/enquiry reads/writes fail.
4. **Globals and pages — future `src/globals/site-settings.ts`, `src/globals/navigation.ts`, `src/collections/pages.ts`, `src/server/public-content.ts`, colocated DTO/locale tests.** Implement enumerated route keys, localizable fields and public serializers. Assert unapproved/draft/private data never appears; regulated Tamil missing returns `approvalPending`, while explicit non-regulated shared labels can use a declared fallback.
5. **Plans/groups — future `src/collections/plans.ts`, `src/collections/groups.ts`, `src/server/public-plans.ts`, colocated query tests.** Add exact fields above, unique stable keys and plan/group relations. Build goal/comfort filtering that only narrows display—not eligibility or recommendation—and a plan-enquiry context serializer. Test empty, mock label and unknown plan context behavior.
6. **Auctions — future `src/collections/auctions.ts`, `src/server/public-auctions.ts`, `src/server/auction-freshness.ts`, colocated clock/query tests.** Add indexes and exact status fields. Use an injected clock and `Asia/Kolkata` formatter. Define `current` as published `scheduled|in_progress` notices whose freshness is valid; expired scheduled records yield `expired`, never `fresh`. `upcoming` is future scheduled notices; postponed/cancelled appear as retained notices with original date/correction but no invented replacement. Validate bounded URL filters, deterministic ordering (`scheduledAt`, `stableKey`), page size 2 for preview and allowlist serialization tests.
7. **Branches/FAQs/legal/media — future `src/collections/branches.ts`, `faqs.ts`, `legal-documents.ts`, `media.ts`, `src/server/public-support.ts`, colocated access/locale tests.** Implement data contracts and deny original/private media access. Local adapter writes to a noncommitted local directory; production adapter targets configured object storage. Assert missing legal Tamil and contacts degrade to pending/inert state.
8. **Cache invalidation — future `src/server/revalidate.ts`, `src/hooks/revalidate-public.ts`, colocated hook tests.** After a successful approved preview/production publish, derive affected locale paths and tags and call Next revalidation. Failed validation/revalidation logs `publication_revalidation_failed`, returns a fail-loud admin error and does not claim new content is live; retry is safe using document version + target idempotency key.
9. **Enquiry sink — future `src/collections/enquiry-sink.ts`, `src/server/enquiries.ts`, `src/app/api/enquiries/route.ts`, `src/server/rate-limit.ts`, colocated route tests.** Validate: name trimmed 2–80 Unicode characters; number normalized from permitted leading `+`/spaces then 7–15 digits; enum preference/purpose/language; locality ≤120; message ≤1000; optional budget short text capped at 120; `consent === true`; known published sample plan ID only. Use a per-client keyed rate limit (hash IP plus rotated server secret; do not store raw IP) and honeypot/time-to-submit spam checks. Never log request body, contact number, message or full fingerprint. Local/preview writes transactionally to sink and returns an opaque reference; production refuses until explicitly redesigned/approved. Test retries with an idempotency key scoped to fingerprint + request UUID so transient response retries do not duplicate a record.
10. **Seed fixtures — future `src/seed/fixtures.ts`, `src/seed/seed.ts`, `scripts/seed.ts`, colocated seed integration test.** Permit only `APP_ENV=local|preview`; reject production before database connection. Upsert by `stableKey`, set every fixture `isMock:true`, `approvedForPreview:true`, stable relative dates from `SEED_REFERENCE_TIME`; include bilingual route content, six FAQs, three plan/group examples, branch/legal/media fixtures, scheduled current, in-progress, completed, two upcoming, postponed, cancelled and expired auctions. Use no passwords/secrets; create no real outbound integration. Run twice and assert equal record counts/relations.
11. **Content release checks — future `scripts/content-check.ts`, `src/server/content-policy.ts`, colocated policy tests.** Scan candidate production records and linked media for `isMock`, placeholder token pattern, absent review/owner/source, expired verification, missing regulated locale, unverified contact/actionable fake URL. Block publishing/deployment with named record/stableKey but without PII. Preview checks require visible mock label and approval-for-preview. Test all rejection variants.
12. **Operational verification — future `docs/product/chit-fund-public-website/backend-verification.md`, test files above, package scripts.** Define honest `dev`, `build`, `lint`, `typecheck`, `test`, `migrate`, `seed`, `content-check` commands and report service prerequisites. Add structured events/metrics listed below, restore/rehearsal runbook and route/workflow evidence checklist. Do not mark PostgreSQL/object-store checks passed without those services.

## Requirements Coverage

| Requirement | Server delivery |
| --- | --- |
| M01 | Steps 2, 4, 6, 7 provide locale validation and route content ports; actual route modules are UI work. |
| M02 | Step 4 provides localized shell/metadata source; canonical/hreflang/sitemap rendering is UI-only, no server work beyond source DTO. |
| M03 | Steps 4–5 provide governed explainer, glossary and disclosure contracts. |
| M04 | Steps 5 and 10 deliver three marked mock plans/groups and safe enquiry context. |
| M05 | Steps 6 and 10 deliver URL filter contract, pagination, statuses, freshness/expiry and fixtures; visual states are UI work. |
| M06 | Steps 3 and 6 enforce public auction DTO allowlist and test its serialization. |
| M07 | Step 9 delivers server validation, spam/rate control and safe retry responses; accessible field rendering is UI work. |
| M08 | Steps 3 and 9 deliver restricted preview sink, no forwarding, consent record and no-PII logs. |
| M09 | Steps 2–7 deliver all named Payload schemas, localized fields, drafts/versions and rollback behavior. |
| M10 | Step 3 enforces roles/access; Step 6 tests public data isolation. |
| M11 | Steps 3, 6, 8 and 11 deliver publication validation, expiry rules and revalidation. |
| M12 | Step 10 delivers guarded idempotent seed data and repeatability tests. |
| M13 | Steps 3, 10 and 11 enforce mock/placeholder blocks and preview labels. UI banner/link inertness is UI work. |
| M14 | Loading/error/not-found data semantics are in Steps 4, 6, 7 and 9; responsive/a11y presentation is UI-only, no server work. |
| M15 | Steps 1, 2, 3, 6, 9–12 provide scripts and automated workflow evidence; final route checks are shared with UI/QA. |

## Failure Semantics

| Path | Mode | Client behavior | Retry / idempotency | Observation |
| --- | --- | --- | --- | --- |
| Public CMS/page/plan/FAQ/legal read | Fail-soft | Route-specific unavailable/pending state; never renders draft or invented replacement content | Server request may retry once within bounded DB timeout; read-only | `public_content_read_failed` with route/locale/error class, no body. |
| Auction read/freshness | Fail-soft for visitor; fail-loud for staff if source invalid | “Cannot confirm” / branch-confirmation notice; prior schedule never promoted | Read retries bounded; deterministic injected clock allows replay | `auction_query_failed`, `auction_stale_returned`, status counts. |
| Publication validation | Fail-loud | Payload admin retains draft and displays blocked reason | Re-submit after corrected field; transition keyed by document/version/target | `publication_blocked` or `publication_approved`. |
| Revalidation after valid publish | Fail-loud to staff | No success confirmation until invalidation succeeds; public cache may remain prior safe version | Safe retry keyed by version/target; no duplicate publish | `publication_revalidation_failed`, latency metric. |
| Enquiry validation/spam/rate | Fail-loud for write, privacy-preserving | `422` field errors; generic `400/403` spam; `429` no countdown | Browser retains fields; valid retry uses idempotency key | `enquiry_rejected` reason class only, rate counter. |
| Enquiry sink DB failure | Fail-soft to visitor data, fail-loud operationally | `503` “could not save; retry”; never says sent/saved | Transaction rollback then idempotency-safe retry | `enquiry_sink_write_failed`, no PII. |
| Seed | Fail-loud | CLI exits non-zero; no partial success claim | Upserts atomic per document; run is repeat-safe after correction | `seed_started/completed/failed`, counts only. |
| Content check / production mock check | Fail-loud | Deployment/publish blocked | Correct records then rerun; read-only scan | `content_check_failed` record stableKey/category, no PII. |
| Media storage | Fail-soft for public decorative media; fail-loud for required admin upload | Omit image with alt fallback; do not break educational copy | Bounded upload/retry, content-hash idempotency | `media_read_failed` / `media_upload_failed`. |

All external database/storage calls use bounded deadlines supplied by the driver/runtime configuration. There is no outbound messaging provider in this phase; adding one is a new reviewed contract, not a retry target.

## Risks & Assumptions

- **Greenfield convention risk:** paths above are future paths because only documentation currently exists (`README.md:1-14`). Package/Payload version compatibility must be verified when scaffolding; do not silently change the architecture if a version mismatch appears.
- **Content ownership risk:** named people, legal content, approved Tamil, real contacts, retention, response targets, MFA and hosting credentials remain absent. The system blocks production rather than fabricating these inputs (`spec.md:29-31`).
- **Auction freshness risk:** a technical stale threshold cannot prove real-world correctness. The publisher must own source evidence and verification; UI can only warn/withdraw confidence.
- **Local rate-limit risk:** in-memory rate limiting is adequate only for single-instance local/preview. Production requires a configured shared store and privacy/security review before enabling real enquiries.
- **Object storage risk:** local filesystem media and production object storage require different backup/restore procedures; media rights and approved alt text are release gates.
- **Locale assumption:** all legal/financial/regulated body fields are classified `regulated`; no fallback. Any exception must be explicitly classified non-regulated and approved by the legal reviewer.

## Out of Scope

- Customer accounts, login, KYC, payments, receipts, bidding, subscriber records, winner/results/prize/discount data, eligibility decisions and return calculations.
- Real email/WhatsApp/CRM delivery, analytics provider, retention/deletion automation or public deployment until separately authorized and owned.
- Testimonials, downloads or unrestricted page building without permissions and reviewed content.
- UI component construction, theme/font refinement and final accessibility visual QA; those consume the contracts here.

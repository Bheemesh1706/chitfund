# Phase 05 implementation progress

Branch: `phase/05-implementation`  
Integration target: `base`  
Owner: implementation team  
Status: `not-started`  
Scope: backend blueprint Steps 1–11, then UI blueprint Steps 1–14.  
Evidence rule: each row records the implementing commit and a command, test, or review artifact. Blank fields mean not started; no blank row is accepted as complete.

## Backend workstream

| Step | Work | Owner | Status | Commit | Evidence |
|---|---|---|---|---|---|
| BE-01 | Runtime configuration: env parsing, local/preview/production guards, media, seed and sink settings | Backend | implemented-pending-frozen-install-and-build-gates | `506f24b` | `src/server/env.test.ts` passes with Node 20.19.5; production seed/sink are rejected before client creation. Dependency repair is included with the UI foundation; frozen install remains blocked on Corepack registry DNS. |
| BE-02 | Payload/PostgreSQL foundation, localization, drafts/versions, storage adapter, initial migration | Backend | implemented-pending-frozen-install-build-and-db-rehearsal | `506f24b` | `src/payload.config.ts`, integrated `(payload)` routes and an explicit migration-status test. No Payload migration has been generated or applied because blank PostgreSQL rehearsal is unavailable; frozen install remains blocked on Corepack registry DNS. |
| BE-03 | Roles, access predicates, governance fields, transitions and audit events | Backend | implemented-pending-frozen-install-build-gates | `e40faec` | Focused `src/access/roles.test.ts` and `src/hooks/governance.test.ts`: deny-by-default roles; auction/legal reviewers cannot publish; publisher gates enforce mock, placeholder, expiry, locale and publisher approval; stable keys immutable. |
| BE-04 | Site globals, navigation, localized pages and public DTO/locale serializers | Backend | implemented-pending-frozen-install-build-gates | `e40faec` | `src/server/public-content.test.ts`: explicit DTO allowlists exclude private governance; drafts do not serialize; missing regulated Tamil produces `approvalPending`; route keys are enumerated. |
| BE-05 | Plans/groups, stable keys, goal/comfort filters and enquiry context | Backend | implemented-pending-frozen-test-gate | `3b99f78` | `src/server/public-plans.test.ts` covers published allowlist, display-only filtering and discarded unknown enquiry context. |
| BE-06 | Auctions, injected clock, Asia/Kolkata formatting, freshness/expiry, filters, pagination and allowlist | Backend | implemented-pending-frozen-test-gate | `3b99f78` | `src/server/public-auctions.test.ts` covers current/expired, retained corrections, invalid filters, preview page size, allowlist and deterministic time handling. |
| BE-07 | Branches, FAQs, legal documents, media and support serializers/access tests | Backend | implemented-pending-frozen-test-gate | `3b99f78` | `src/server/public-support.test.ts` covers inert unverified contact and missing Tamil legal pending state; `media` remains staff-only (no public original route). |
| BE-08 | Publish hooks, affected-locale/path/tag revalidation and fail-loud retry behavior | Backend | implemented-pending-frozen-test-gate | `ec1d12d` | `src/server/revalidate.test.ts` derives bilingual targets and verifies a failed invalidation remains retryable; hook raises an admin-visible error and logs only collection/document identifiers. |
| BE-09 | Preview-only enquiry sink, server validation, spam/rate limits, idempotency and privacy-safe logs | Backend | implemented-pending-frozen-test-gate | `ec1d12d` | `src/server/enquiries.test.ts` covers validation, preview-only write, retry dedupe, spam, rate, unknown plan, sink failure and production refusal. Runtime Vitest execution remains blocked by the pre-existing Node 20.6/Vite ESM mismatch. |
| BE-10 | Guarded idempotent fixtures: bilingual pages, FAQs, plans/groups, branch/legal/media and all auction states | Backend | implemented-pending-frozen-runtime-and-db-rehearsal | `da88500` | `src/seed/seed.test.ts` proves fixed-time fixture coverage, raw-token exclusion, pre-DB production rejection and repeat-safe stable-key upserts via an in-memory adapter. `pnpm seed` requires the existing Payload/Node runtime and PostgreSQL; no DB run is claimed. |
| BE-11 | Content policy/release checks for mock data, placeholders, approvals, locale, ownership and expiry | Backend | implemented-pending-frozen-runtime-and-db-rehearsal | `da88500` | `src/server/content-policy.test.ts` covers production mock, placeholder, approval, source, owner, expiry, regulated Tamil, contact/action URL and linked-media rejections plus preview label/approval gates. `pnpm content-check` requires Payload/DB; no DB run is claimed. |

Backend constraints: local/preview seed only; every fixture `isMock:true`; no secrets/passwords; public DTOs are explicit allowlists; regulated Tamil never silently falls back to English; production preview sink refuses writes until separately approved; no visitor accounts, KYC, payments, bids or personal auction data.

## UI workstream

| Step | Work | Owner | Status | Commit | Evidence |
|---|---|---|---|---|---|
| UI-01 | Semantic design-token system and Tailwind mappings; CSS variable contract | UI | implemented-pending-browser-gate | pending commit | `src/app/globals.css`, owned direct-import primitives and `e2e/ui-01-token-contract.spec.ts`; `tsc` and ESLint pass under Node 20.19.5. |
| UI-02 | Locale-validating app shell, metadata, skip link, banner, header/footer and language counterpart | UI | implemented-pending-browser-gate | pending commit | `src/app/[locale]/layout.tsx`, `src/components/site/*`, `e2e/ui-02-shell-locale.spec.ts`; preview metadata is noindex. |
| UI-03 | Responsive shadcn Sheet mobile navigation, Escape and focus return | UI | implemented-pending-browser-gate | pending commit | `src/components/site/mobile-navigation.tsx`, owned `sheet.tsx`, `e2e/ui-03-mobile-menu.spec.ts`; browser server bind is blocked by sandbox EPERM. |
| UI-04 | Route-state frame, Skeleton/Alert, loading/empty/unavailable and Tamil approval-pending states | UI | implemented-pending-browser-gate | pending commit | `src/components/site/route-state.tsx`, loading/error boundaries and `e2e/ui-04-content-states.spec.ts`; browser run blocked by sandbox EPERM. |
| UI-05 | Education-first home, plan previews, auction preview and honest empty state | UI | not-started | — | E2E-UI-05: `e2e/ui-05-home.spec.ts` |
| UI-06 | How-chits-work server pattern, then About and Why-us route parity | UI | not-started | — | E2E-UI-06: `e2e/ui-06-education.spec.ts` |
| UI-07 | Server-filtered plan cards/disclosures and safe GET enquiry context | UI | not-started | — | E2E-UI-07: `e2e/ui-07-plans-context.spec.ts` |
| UI-08 | Current/upcoming auction routes, URL filters, pagination and all fixed-time states | UI | not-started | — | E2E-UI-08: `e2e/ui-08-auctions.spec.ts` |
| UI-09 | FAQ search/disclosures plus branch/legal support recovery and inert unverified actions | UI | not-started | — | E2E-UI-09: `e2e/ui-09-support.spec.ts` |
| UI-10 | Enquiry form primitives, validation, pending/success/error persistence and focus management | UI | not-started | — | E2E-UI-10: `e2e/ui-10-enquiry.spec.ts` |
| UI-11 | Remaining route modules, M01 matrix, canonical/hreflang, noindex preview and useful 404 | UI | not-started | — | E2E-UI-11: `e2e/ui-11-route-parity.spec.ts` |
| UI-12 | Public/staff boundary; no staff, sink, private auction or private field in public output | UI | not-started | — | E2E-UI-12: `e2e/ui-12-public-boundary.spec.ts` |
| UI-13 | Final theme/font refinement, supplied logo treatment, responsive/accessibility polish | UI | not-started | — | E2E-UI-13: `e2e/ui-13-polish-accessibility.spec.ts` |
| UI-14 | Implementation closeout: route inventory, performance review, docs and release evidence | UI | not-started | — | build/lint/typecheck plus gate checklist below |

UI constraints: separate `/en` and `/ta` routes; server components by default; client boundaries only for interaction; shadcn components added individually; no hard-coded token values in components; no horizontal mobile tables; no fabricated claims, contacts, legal terms or Tamil translations; final theme/font refinement is intentionally last.

## Gate checklist

### Backend gates

- [ ] `pnpm lint` passes.
- [ ] `pnpm typecheck` passes.
- [ ] `npm test` passes for env, migration, access, DTO, locale, plans, auction clock, support, revalidation, enquiry, seed and content policy tests.
- [ ] Blank PostgreSQL migration rehearsal and rollback evidence recorded; service-dependent checks are not claimed without services.
- [ ] Local/preview seed twice produces equal stable-key counts and relations; production seed is rejected before database connection.
- [ ] Public auction serialization contains only the approved allowlist; no subscriber, payment, KYC, staff or private governance fields.
- [ ] Draft/unapproved content, missing regulated Tamil, mock/placeholder content and expired verification are blocked from production publication.
- [ ] Enquiry tests prove validation, consent, rate-limit/spam handling, protected sink, idempotent retry and no PII in logs.

### UI gates

- [ ] E2E-UI-01 through E2E-UI-13 pass at 320px, 760px and desktop where applicable.
- [ ] All M01 route/locale combinations load distinct intended pages; unknown locale/path has useful 404.
- [ ] Every route has unique title/description, canonical/hreflang, correct `lang`, sitemap entry and preview `noindex`.
- [ ] Navigation, active route, mobile menu, equivalent locale switch and Enquire CTA work with real links.
- [ ] Home, education, plans, auctions, support, branch, contact and legal screens show explicit loading/empty/unavailable/error states.
- [ ] Auction filters are URL-based; current/upcoming, stale/expired, in-progress, postponed, cancelled and unavailable copy is verified at fixed time.
- [ ] Enquiry success truthfully says preview sink only; invalid, 422, 429, spam and 503 states preserve correct values and focus.
- [ ] No public output exposes staff controls, private auction fields, enquiry records or unsupported business claims.
- [ ] Keyboard navigation, focus visibility, accessible names, contrast, long Tamil wrapping, reduced motion and no horizontal overflow pass.
- [ ] `pnpm build`, bundle review and mobile Lighthouse evidence are recorded; no unresolved `[[PLACEHOLDER:...]]` or `isMock` remains in production candidate content.

## Decision/evidence register

| Date | Decision or constraint | Source/evidence | Status |
|---|---|---|---|
| 2026-09-20 | UX structure/content approved; theme and font deferred to UI-13 | `.state.md`, UX owner approval | accepted |
| 2026-09-20 | Next.js + integrated Payload/PostgreSQL + shadcn/ui; website is public informational/auction surface | `spec.md`, `blueprint-be.md`, `blueprint.md` | accepted |
| 2026-09-20 | Mock-first local/preview content; replace only after all routes/states are verified | `spec.md` M12, backend Step 10 | accepted |
| 2026-09-20 | No production launch claim without real legal, Tamil, contact, ownership and infrastructure evidence | `.state.md`, `spec.md` | accepted |
| 2026-09-20 | Foundation pins Payload packages to 3.90.1 with Next 16.3.3, matching Payload 3.90.1's declared Next peer range, and uses Payload's integrated Next routes | `package.json`, `node_modules/@payloadcms/next/package.json`, `src/payload.config.ts` | implemented-pending-lockfile-verification |
| 2026-09-20 | Development media uses ignored filesystem storage; object-storage credentials/configuration remain a production release gate | `src/collections/media.ts`, `.env.example` | accepted |
| 2026-09-20 | Plan `goal` and `comfort` filters only reduce the visible marked sample/pending records; no server serializer makes an eligibility or recommendation claim | BE-05 contract; `src/server/public-plans.ts` | implemented |
| 2026-09-20 | Auction freshness uses injected time; a past scheduled notice is expired and excluded from current, while postponed/cancelled notices retain only an explicit correction | BE-06 contract; `src/server/auction-freshness.ts`, `src/server/public-auctions.ts` | implemented |
| 2026-09-20 | Public support serializers return inert/pending states for unverified contacts or missing Tamil legal text, and media originals stay staff-only | BE-07 contract; `src/server/public-support.ts`, `src/collections/media.ts` | implemented |
| 2026-09-20 | Preview enquiries use a private sink with server-only bypass after validation; hashes use a rotated secret and in-memory limiting is strictly local/preview | BE-09 contract; `src/server/enquiries.ts`, `src/server/rate-limit.ts`, `src/collections/enquiry-sink.ts` | implemented-pending-frozen-test-gate |
| 2026-09-20 | Public invalidation is derived from collection/route dependencies and records completion only after every tag/path succeeds, so staff retries remain safe | BE-08 contract; `src/server/revalidate.ts`, `src/hooks/revalidate-public.ts` | implemented-pending-frozen-test-gate |
| 2026-09-20 | Fixtures stay draft, mock and preview-approved with a visible label; production seed checks occur before Payload/DB construction, and in-memory upserts prove repeatability when PostgreSQL is unavailable | BE-10 contract; `src/seed/fixtures.ts`, `src/seed/seed.ts` | implemented-pending-frozen-runtime-and-db-rehearsal |
| 2026-09-20 | Release policy reports only stable keys and rule codes, never serialized candidate text or PII; regulated legal Tamil must be explicitly approved for production | BE-11 contract; `src/server/content-policy.ts` | implemented-pending-frozen-runtime-and-db-rehearsal |

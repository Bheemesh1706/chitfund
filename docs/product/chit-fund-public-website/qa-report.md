# QA report — public chit-fund website

## Scope Digest

- Verdict: **RED**
- Branch: `phase/06-qa`
- Tested HEAD: `2d7fcf12ad0af03b5eb477223e4fb22918185657`
- Working tree before QA: clean
- Oracle: `spec.md`, `grounding.md`, `ux-notes.md`, `mockup.html`, `blueprint-be.md`, `blueprint.md`, `.state.md`, `implementation/progress.md`, `backend-verification.md`, `../personas.md`, and `../../decisions/decision-log.md`
- Application-code policy: read-only. QA changed only this report.
- Scope verified: M01–M15, backend/UI blueprint contracts, 32-path locale registry, public/transaction boundary, CMS reader/governance contracts, enquiry flow, seed/revalidation/release policy, and local build gates.

This is preview acceptance QA, not production approval. The build gates are green, but eight implementation defects remain open. Browser validation and service-backed rehearsals were unavailable and are not claimed.

## Gate Results

Executed with Node `/Users/bheemesh/.nvm/versions/node/v20.19.5/bin` and the existing lockfile/dependencies:

```text
$ corepack pnpm typecheck
PASS (exit 0)

$ corepack pnpm lint
PASS (exit 0)

$ corepack pnpm test
PASS (exit 0)
Test Files  21 passed (21)
Tests       59 passed (59)

$ corepack pnpm build
PASS (exit 0)
Next.js webpack production build completed.

$ git diff --check
PASS (exit 0)
```

Live-drive prerequisite probe:

```text
$ next start/dev on 127.0.0.1:3100
FAIL before application startup
listen EPERM: operation not permitted 127.0.0.1:3100
```

Per the task boundary, this single bounded attempt was not repeated. Playwright, computed-style comparison, accessibility snapshots, screenshots, interaction sweep, Lighthouse, and rendered viewport validation did not run.

## Traceability Matrix

| Requirement | Verdict | Evidence / limitation |
| --- | --- | --- |
| M01 — 32 distinct bilingual routes | **Drifted** | The 16-key × 2-locale registry and route modules exist (`src/server/route-contract.test.ts`), but `/ta/contact` intentionally returns only approval-pending state (BUG-01), and About/Why reuse generic How content rather than their approved page structures (BUG-06). Browser route loading remains untested. |
| M02 — shared shell, locale switch, metadata | **Drifted** | Shell, active-route logic, safe query preservation, sitemap and noindex metadata have unit/source evidence. Tamil metadata remains English and identical to English metadata (BUG-07). Rendered behavior is untested. |
| M03 — process, obligations, glossary, worked example, plan terms | **Drifted** | Plans expose available/pending disclosures. The education UI ignores CMS blocks and does not render the required arithmetic worked example or page-specific approved structures (BUG-06). |
| M04 — three marked demo plans and enquiry context | **Delivered at source/unit level** | Seed and plan tests prove three sample records, display-only filtering, stable-key context and unknown-context rejection. Live flow is untested. |
| M05 — auction filters, lifecycle, freshness, last update, recovery | **Drifted** | DTO clock/filter tests cover lifecycle and failure semantics. Rendered cards omit required last-update and explicit Asia/Kolkata/freshness information (BUG-03); several named browser states also lack pinning tests (BUG-05). |
| M06 — public auction allowlist | **Delivered at source/unit level** | Explicit `PublicAuction` DTO and tests exclude subscriber, payment, KYC, staff and private governance fields. Rendered inspection is unavailable. |
| M07 — validated accessible enquiry | **Drifted** | Server validation, spam/rate classes and field retention logic have unit tests. Tamil has no form, and English form defaults/options/labels/consent structure depart from the approved interaction contract (BUG-01, BUG-02). |
| M08 — protected preview sink, truthful no-delivery | **Drifted** | Production refusal, no outbound provider, consent timestamp/version, fingerprint hashing and sink access denial have tests. Required encryption at rest is absent (BUG-04). |
| M09 — governed Payload content model | **Drifted** | Collections/globals, localization, drafts/versions and migrations exist. Public education pages do not render their localized Payload `blocks`, leaving CMS-managed body content ineffective (BUG-06). Database initialization was unavailable. |
| M10 — staff roles and public/private boundary | **Delivered at source/unit level** | Role/access/governance tests prove least privilege, publication denial and private collection denial. Payload Admin was not live-driven. |
| M11 — publication validation and revalidation | **Delivered at source/unit level** | Governance, environment-aware visibility, withdrawal invalidation and fail-loud revalidation tests pass. Database-backed publication was not rehearsed. |
| M12 — guarded idempotent seed | **Delivered in unit adapter contract; service rehearsal pending** | Fixed fixtures, stable-key repeat update, valid upload file and production rejection pass. Real PostgreSQL seed-twice counts/relations remain untested. |
| M13 — visible mock status and production rejection | **Delivered at source/unit level** | Demo labels, inert contacts, no synthetic reader fallback and content-policy rejection have source/tests. Rendered all-route inspection remains unavailable. |
| M14 — responsive, Tamil, keyboard and accessibility | **Drifted / partially untested** | Source contains focus/reduced-motion patterns, but route loading/error boundaries are hard-coded to English/home (BUG-08) and coverage is incomplete (BUG-05). No rendered 320/760/desktop, contrast, Tamil-wrap or screen-reader run was possible. |
| M15 — runnable commands and truthful evidence | **Drifted** | Typecheck/lint/unit/build/diff gates pass and external gaps are honestly recorded. The blueprint-required `test:e2e` command is absent and multiple promised E2E states are not pinned (BUG-05). DB/storage/browser commands remain pending as documented. |

### Acceptance criteria summary

| Acceptance criterion | Verdict |
| --- | --- |
| AC1 routes, shell, metadata, 404 | Drifted: BUG-01, BUG-05, BUG-07; rendered matrix untested |
| AC2 education, example, plan comparison/context | Drifted: BUG-06 |
| AC3 auction lifecycle, filters, freshness/recovery | Drifted: BUG-03, BUG-05 |
| AC4 public auction serialization isolation | Delivered at unit/source level |
| AC5 enquiry outcomes and protected sink | Drifted: BUG-01, BUG-02, BUG-04; rendered flow untested |
| AC6 roles, publication, no fallback | Delivered at unit/source level; DB/Admin execution pending |
| AC7 seed twice against Payload/PostgreSQL | Untested externally; adapter/idempotency unit contract passes |
| AC8 preview labels and production content rejection | Delivered at unit/source level; rendered sweep pending |
| AC9 responsive/accessibility review | Untested externally; coverage gap in BUG-05 |
| AC10 build and truthful service status | Delivered for local non-service gates |
| AC11 preview vs production readiness separation | Delivered in documentation; production remains blocked |

## E2E Coverage Audit

Thirteen Playwright specifications are tracked under `e2e/` and map to UI-01 through UI-13. They were inspected but could not execute because the local server cannot bind.

| Spec | Pinned contract | Audit result |
| --- | --- | --- |
| UI-01 | banner/control token values | Present, unexecuted |
| UI-02 | locale shell, active route, counterpart link | Present, unexecuted |
| UI-03 | 320px menu, Escape, focus return | Present, unexecuted |
| UI-04 | Tamil legal approval-pending | Incomplete: does not pin promised loading, empty and unavailable variants |
| UI-05 | home education/sample previews | Incomplete: the “missing preview” test asserts empty regions are absent, not the required missing-highlight state |
| UI-06 | How/About/Why generic layout | Incomplete and contract-drifting: no unavailable recovery; it codifies the same layout for distinct page designs |
| UI-07 | plan filters and known/unknown context | Present, unexecuted |
| UI-08 | auction lifecycle and URL state | Incomplete: no Apply effect, pagination effect, empty, unavailable or stale-state pin |
| UI-09 | FAQ keyboard use, inert branch, pending legal/Tamil | Present for named cases, unexecuted |
| UI-10 | pending, validation, rate/spam/503, success/edit/new | Present for English form, unexecuted; no Tamil enquiry state |
| UI-11 | 32 paths, metadata and 404 | Present, unexecuted; title assertion permits English metadata on Tamil routes |
| UI-12 | public/staff boundary | Present, unexecuted |
| UI-13 | three widths, logo, focus, reduced motion | Incomplete: no contrast audit or long-Tamil-wrap assertion |

The UX state matrix also requires empty/loading/error/success for every public frame and the staff review scenarios. The shared boundaries and backend governance tests do not pin those rendered states. Under the QA contract, absent pinning evidence is BUG-05 rather than a footnote.

## Bug List

### BUG-01 — Major — Tamil enquiry workflow is missing

- Clause violated: M01, M07, M14; Acceptance 1, 5 and 9; `ux-notes.md` enquiry contract and bilingual route matrix.
- Repro:
  1. Request `/ta/contact`.
  2. Observe that the route returns only `approval-pending` and never renders the enquiry form.
- Evidence: `src/app/[locale]/(public)/contact/page.tsx:16`; `EnquiryForm` accepts no locale prop (`src/features/enquiry/enquiry-form.tsx:16`).
- Impact: the Tamil route is not an equivalent intended Contact page; a Tamil visitor cannot exercise the preview enquiry workflow or choose Tamil as the default language.
- Route-to: **ui**

### BUG-02 — Major — Enquiry defaults and controls contradict the approved form contract

- Clause violated: M07; Acceptance 5; `ux-notes.md:105-113`; UI blueprint Step 11.
- Repro:
  1. Open `/en/contact`.
  2. Observe contact preference preselected as Phone and purpose preselected as General instead of unselected.
  3. Observe preferred language only offers English, purpose omits Other, optional fields are always expanded, required fields are not visibly marked, and the consent control has no Privacy link or explicit no-branch-message wording.
- Evidence: `src/features/enquiry/enquiry-form.tsx:11-14,49`.
- Impact: users can submit choices they did not actively make, and the consent/form presentation does not match the approved test workflow.
- Route-to: **ui**

### BUG-03 — Major — Auction cards omit mandatory freshness evidence

- Clause violated: M05; Acceptance 3; `ux-notes.md:95-103`; UI blueprint Step 9.
- Repro:
  1. Inspect a current/upcoming auction card.
  2. The component renders scheduled time, status and venue/stale copy, but not `lastUpdatedAt`, an explicit Asia/Kolkata zone label, generated/result timestamp, or verified-contact availability.
- Evidence: the DTO contains these fields in `src/server/public-auctions.ts`, while `src/components/public/auction-page.tsx:27` omits them.
- Impact: visitors cannot judge how recent a notice is or confirm the mandated display zone, weakening the central freshness safety contract.
- Route-to: **ui**

### BUG-04 — Major — Enquiry PII is stored without the specified encryption-at-rest boundary

- Clause violated: backend blueprint Data Contracts, `blueprint-be.md:61`; M08 privacy intent.
- Repro:
  1. Inspect the `enquiry-sink` collection schema and API writer.
  2. Name, contact number, locality and message are ordinary Payload text fields written directly; there is no encryption/decryption hook or encrypted field adapter.
- Evidence: `src/collections/enquiry-sink.ts:8-15`, `src/app/api/enquiries/route.ts:18`; repository search finds no cipher/encryption implementation.
- Impact: once the preview sink is connected to PostgreSQL, submitted personal data is plaintext at the application/database field layer despite the frozen backend contract.
- Route-to: **be**

### BUG-05 — Major — Required E2E/state acceptance coverage is incomplete and has no runnable package command

- Clause violated: UI blueprint Steps 1, 5–10 and 14; `ux-notes.md:75-93,145-153`; M14–M15.
- Repro:
  1. Inspect `package.json`: no `test:e2e` script exists.
  2. Compare UI-04/05/06/08/13 bodies with their blueprint “Done when” clauses.
  3. Observe the missing loading/empty/unavailable, home-empty, education-unavailable, auction Apply/pagination/empty/unavailable/stale, contrast and long-Tamil assertions.
- Evidence: `package.json:11-23`; `e2e/ui-04-content-states.spec.ts`, `ui-05-home.spec.ts`, `ui-06-education.spec.ts`, `ui-08-auctions.spec.ts`, `ui-13-polish-accessibility.spec.ts`.
- Impact: even in a browser-capable environment, the committed suite cannot establish the frozen state inventory or be invoked through the documented package command.
- Route-to: **ui**

### BUG-06 — Major — Education/trust routes ignore CMS body blocks and do not implement their distinct approved structures

- Clause violated: M01, M03 and M09; Acceptance 1–2; `ux-notes.md` route table; UI blueprint Steps 6–7.
- Repro:
  1. Inspect About, How and Why route modules; all pass a `PublicPage` to the same `EducationPage`.
  2. Observe `EducationPage` uses only `page.title`/`description`, ignores `page.blocks`, and always renders Process / Things to confirm / Illustrative example.
  3. Observe the approved About evidence register/local context, Why verification checklist/questions, four-step How process, paired terminology and explicit `10 × ₹1,000 = ₹10,000` worked example are absent.
- Evidence: `src/components/public/education-page.tsx:4-16`; route modules under `src/app/[locale]/(public)/{about,how-chits-work,why-us}`.
- Impact: these routes are not distinct intended pages, and editors cannot change their substantive body content through Payload as promised.
- Route-to: **ui**

### BUG-07 — Minor — Tamil route metadata is English and duplicates English metadata

- Clause violated: M02; Acceptance 1; bilingual route titles in `ux-notes.md`.
- Repro:
  1. Generate metadata for the same English/Tamil route pair.
  2. Observe the title and description are sourced from a single English label map; `locale` affects only the URL.
- Evidence: `src/lib/public-metadata.ts:5-42`; `e2e/ui-11-route-parity.spec.ts` expects only 16 unique titles across 32 paths.
- Impact: Tamil pages expose English search/browser metadata and are not metadata-equivalent localized counterparts.
- Route-to: **ui**

### BUG-08 — Major — Shared loading/error/not-found states lose the active route and Tamil locale

- Clause violated: M01, M14; Acceptance 1 and 9; `ux-notes.md:75-93`; UI blueprint Steps 5 and 12.
- Repro:
  1. Trigger the shared loading or error boundary under a nested or Tamil route.
  2. Observe both components identify themselves as English Home (`pageKey="home"`, `locale="en"`, `routeKey="home"`).
  3. Inspect a Tamil unknown path; its heading remains English and its state identifier points to Home instead of Not Found.
- Evidence: `src/app/[locale]/loading.tsx:4`, `src/app/[locale]/error.tsx:5`, `src/app/[locale]/not-found.tsx:5-8`.
- Impact: the stable state-region contract, localized recovery text and route-specific state evidence are wrong exactly when visitors need recovery.
- Route-to: **ui**

## Deferred

None. No user-approved bug deferrals were supplied.

## External Limitations and Release Blockers

Environmental limitations, not counted as code bugs by themselves:

- Local server binding is denied by the sandbox (`EPERM`), so no Playwright execution, mockup computed-style diff, accessibility snapshot, screenshot review, interaction sweep, Lighthouse run or live browser network inspection was possible.
- PostgreSQL/Docker/port 5432 were unavailable. Blank migration/rollback, real Payload initialization, database-backed seed twice, stored-content content-check and recovery rehearsal remain pending.
- Production object storage credentials/bucket were unavailable; S3 write/read and restore smoke tests remain pending.
- No remote operation was authorized; no PR was opened and nothing was pushed or deployed.

Independent production release blockers retained from the specification:

- replace all mock/placeholder content and approve business identity/evidence;
- native Tamil and legal/privacy review;
- verified contact/directions and real delivery/retention owners;
- named staff accounts/MFA and operational publication ownership;
- database migration/backup/restore, object storage, monitoring and browser/performance evidence;
- explicit deployment authorization.

## Residual Risk

The highest residual product risk remains operational accuracy: approved bilingual business information and auction updates must be supplied and continuously owned. Static/source tests cannot prove customer comprehension, correct live staff behavior, real-world schedule freshness, visual parity, accessible interaction, or safe recovery. A green re-test requires fixing every bug above, rerunning all local gates, then executing the complete browser/state matrix and service-backed rehearsals in capable environments.

## Verdict

**RED — 8 open bugs (7 major, 1 minor).**

The application is not safe to merge as an accepted QA phase yet. No PR was opened.

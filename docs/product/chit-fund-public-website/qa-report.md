# QA report — public chit-fund website

## Scope Digest

- Fix round: 1
- Verdict: **RED**
- Branch: `phase/06-qa`
- Tested HEAD: `08013e4fa99efd780fd7e05ca2bb8482dc61bb9f`
- Starting worktree: clean
- Backend remediation merged: `e9cc25f`
- UI remediation merged: `2a23791`
- Oracle: `spec.md`, `grounding.md`, `ux-notes.md`, `mockup.html`, `blueprint-be.md`, `blueprint.md`, `.state.md`, `implementation/progress.md`, `backend-verification.md`, `../personas.md`, and `../../decisions/decision-log.md`
- QA changed only this report. Application code, configuration and tests remained read-only.

This pass re-verified BUG-01 through BUG-08 and repeated the full M01–M15/backend/UI blueprint sweep. Six prior bugs are resolved at source/test-contract level. BUG-02 and BUG-05 remain open in narrowed form, and the full sweep found BUG-09 and BUG-10. Browser and service-backed evidence remain unavailable and are not claimed.

## Gate Results

Executed at the exact tested HEAD with Node `20.19.5` and the existing dependencies:

```text
$ corepack pnpm typecheck
PASS

$ corepack pnpm lint
PASS

$ corepack pnpm test
PASS — 22 files, 64 tests

$ corepack pnpm build
PASS — Next.js webpack production build

$ corepack pnpm test:e2e --list
PASS — 62 cases in 13 files listed

$ git diff --check
PASS
```

`pnpm test:e2e --list` is the correct discovery command. A separate earlier `pnpm test:e2e -- --list` invocation passed `--list` through incorrectly, attempted to start Next, and reproduced `listen EPERM`; that invocation is not treated as a product defect.

The sandbox still denies binding `127.0.0.1:3100`. Playwright execution, computed-style comparison, accessibility snapshots, screenshots, interaction sweep and Lighthouse did not run.

## Prior Bug Re-verification

| Prior bug | Status | Fix-round evidence |
| --- | --- | --- |
| BUG-01 — Tamil enquiry missing | **Resolved** | `/ta/contact` now renders localized heading/form; `EnquiryForm` receives locale, defaults language to Tamil and provides localized controls. `e2e/ui-10-enquiry.spec.ts` pins the route contract. |
| BUG-02 — enquiry defaults/options/consent drift | **Open, narrowed** | Empty preference/purpose defaults, locale language default, required markers, optional disclosure, Privacy link and no-delivery consent are fixed. However, selecting `Other` is rewritten to `general` before submission, so the saved purpose is false (current BUG-02). |
| BUG-03 — auction freshness evidence omitted | **Resolved** | Cards now show generated time, explicit Asia/Kolkata zone, scheduled time, last update, freshness and verified-contact availability; UI-08 contains matching assertions. |
| BUG-04 — enquiry PII unencrypted | **Resolved at source/unit level** | AES-256-GCM envelope encryption, ciphertext-only sink fields, key-ID validation, preview secret requirement, tamper tests and an executable plaintext-removal migration exist. Live PostgreSQL migration remains externally pending. |
| BUG-05 — no runnable/incomplete E2E coverage | **Open, narrowed** | `test:e2e` exists and discovery lists 62 cases. Representative coverage improved, but the full frozen per-screen state inventory is still not pinned (current BUG-05). |
| BUG-06 — education routes/CMS structures | **Resolved** | How/About/Why now use distinct structures; How has four steps, glossary and arithmetic example; Payload text blocks are rendered; UI-06 pins the structures. |
| BUG-07 — Tamil metadata English | **Resolved** | Metadata label, identity, description and Open Graph copy are locale-specific; UI-11 requires 32 distinct localized titles. |
| BUG-08 — recovery loses locale/route | **Resolved** | Loading/error/not-found derive locale and route from pathname; unit tests cover Tamil/nested identity and UI-04/UI-11 pin localized not-found recovery. |

## Traceability Matrix

| Requirement | Verdict | Evidence / limitation |
| --- | --- | --- |
| M01 — 32 distinct bilingual routes | **Delivered at source/test-contract level** | Registry, route modules, localized Contact and distinct education pages exist; UI-11 inventories 32 paths. Live route execution remains blocked. |
| M02 — shared shell, locale switch, metadata | **Delivered at source/test-contract level** | Route-aware shell, safe locale query preservation, sitemap/noindex and localized metadata are covered by unit/UI-02/UI-03/UI-11 contracts. |
| M03 — process, obligations, glossary, example and plan terms | **Delivered at source/test-contract level** | Distinct How structure, four steps, pending glossary, arithmetic example and plan disclosure states exist; UI-06/UI-07 pin them. |
| M04 — three demo plans and enquiry context | **Delivered at source/unit level** | Seed, plan filtering and stable-key context tests pass; live plan-to-form navigation remains unexecuted. |
| M05 — auction filtering, lifecycle, freshness and recovery | **Drifted** | Lifecycle/filter/allowlist and displayed freshness fields are covered. The unavailable state still omits mandatory branch-confirmation recovery (BUG-10), and stale/unavailable browser states are unpinned (BUG-05). |
| M06 — public auction allowlist | **Delivered at source/unit level** | DTO tests exclude personal, payment, KYC, staff and governance fields. |
| M07 — validated accessible enquiry | **Drifted** | Validation, localized controls, consent, focus/retention and outcome contracts exist, but `Other` is persisted as `general` (BUG-02). |
| M08 — protected preview sink and truthful no-delivery | **Delivered at source/unit level; DB rehearsal pending** | Production refusal, encrypted ciphertext-only write, consent time, key safety, hashing and no outbound provider are covered. |
| M09 — Payload content model | **Delivered at source/unit level; DB/Admin pending** | Collections/globals, localization, drafts/versions, CMS block rendering and migrations exist. Payload initialization/rollback was not rehearsed. |
| M10 — staff roles/private boundary | **Delivered at source/unit level** | Least privilege, publication denial and public/private isolation tests pass. Payload Admin was not live-driven. |
| M11 — governance and revalidation | **Delivered at source/unit level** | Environment visibility, publication gates, withdrawal invalidation and fail-loud revalidation tests pass. DB-backed publication is pending. |
| M12 — guarded idempotent seed | **Delivered in unit adapter contract; DB rehearsal pending** | Fixed fixtures, repeat upsert, media request and production rejection tests pass; real seed-twice counts/relations are unclaimed. |
| M13 — mock visibility and production rejection | **Delivered at source/unit level** | Demo labels, inert contacts, no synthetic fallback and production content checks are covered; all-route rendered inspection is pending. |
| M14 — responsive, Tamil, keyboard and recovery | **Drifted / partially untested** | Source/tests cover three widths, Tamil wrapping, focus, contrast and reduced motion, but error boundaries provide no retry action (BUG-09) and the full state matrix is unpinned (BUG-05). |
| M15 — runnable commands and truthful evidence | **Drifted** | All local commands, including E2E discovery, are runnable and green. Frozen state coverage remains incomplete (BUG-05); PostgreSQL/browser/storage checks are honestly pending. |

### Acceptance criteria summary

| Acceptance criterion | Verdict |
| --- | --- |
| AC1 routes, shell, metadata and 404 | Delivered at source/test-contract level; browser execution pending |
| AC2 education, example and plan context | Delivered at source/test-contract level |
| AC3 auction lifecycle, filters and recovery | Drifted: BUG-10; live states pending |
| AC4 public auction serialization isolation | Delivered at unit/source level |
| AC5 enquiry outcomes and protected sink | Drifted: BUG-02; browser/DB execution pending |
| AC6 roles, publication and locale fallback | Delivered at unit/source level; DB/Admin pending |
| AC7 seed twice against PostgreSQL | Untested externally; adapter/idempotency unit contract passes |
| AC8 preview labels and production rejection | Delivered at unit/source level; rendered sweep pending |
| AC9 responsive/accessibility review | Partially untested; BUG-05 and BUG-09 |
| AC10 build and truthful service status | Delivered for available local gates |
| AC11 preview vs production readiness | Delivered in documentation; production remains blocked |

## E2E Coverage Audit

The committed Playwright suite now discovers 62 project cases across UI-01 through UI-13. Discovery succeeds without starting the server. Execution remains unavailable.

Improved pinning includes:

- Tamil Contact localization, unselected required choices, locale-defaulted language, optional disclosure and Privacy link;
- distinct How/About/Why structures, four steps, CMS blocks, glossary and arithmetic example;
- auction Apply URL effect, empty page state, timestamps, zone, freshness and contact availability;
- localized 32-title metadata and Tamil 404;
- three widths, Tamil wrapping, overflow, focus, reduced motion and a heading contrast calculation.

Coverage still missing from the frozen state inventory:

- no reachable/pinned route loading state;
- UI-05's “missing preview” test still asserts that empty regions are absent rather than exercising the home empty-highlight state;
- no education-route unavailable/error recovery state;
- no auction unavailable or stale scenario;
- no complete empty/loading/error/success mapping for each public screen;
- no dedicated rendered Payload Admin/staff review-state matrix (backend role tests exist).

Under the Product-QA contract, these unpinned states remain BUG-05 rather than an undocumented limitation.

## Open Bug List

### BUG-02 — Major — “Other” enquiry purpose is silently stored as “General”

- Clause violated: M07; Acceptance 5; `ux-notes.md:105-113` (purpose options include Other and submitted values must be retained truthfully).
- Repro:
  1. Open Contact and select purpose `Other`.
  2. Submit a valid preview enquiry.
  3. Inspect the request/sink payload: client code rewrites `other` to `general`; backend/encrypted payload has no `other` enum.
- Evidence: `src/features/enquiry/enquiry-form.tsx` creates `apiValues` with `values.purpose === 'other' ? 'general'`; `src/server/enquiries.ts` and `src/server/enquiry-crypto.ts` allow only `general|plan-details|auction-information`.
- Impact: stored follow-up context contradicts the visitor's explicit selection.
- Route-to: **be** (then UI must stop rewriting the value)

### BUG-05 — Major — Frozen screen/state E2E inventory remains incomplete

- Clause violated: UI blueprint Steps 5–10 and 14; `ux-notes.md:75-93,115-122,145-153`; M14–M15.
- Repro:
  1. Run `pnpm test:e2e --list` and inspect the listed test bodies.
  2. Compare them with the UX screen-state matrix and each UI step's “Done when” clause.
  3. Observe the unpinned loading, home-empty, education-unavailable, auction stale/unavailable, per-screen state and staff-review scenarios listed above.
- Evidence: `e2e/ui-04-content-states.spec.ts`, `ui-05-home.spec.ts`, `ui-06-education.spec.ts`, `ui-08-auctions.spec.ts`; 62 tests are discoverable but do not cover the full matrix.
- Impact: a later browser-capable run still cannot establish all frozen acceptance states.
- Route-to: **ui**

### BUG-09 — Major — Route error boundaries provide no retry/recovery action

- Clause violated: `ux-notes.md:79-93`; UI blueprint State & Data and Engineering Quality Gates; M14.
- Repro:
  1. Trigger any `[locale]` route error.
  2. The localized error alert says to try again later, but the Next error boundary ignores its `reset` callback and renders no Retry or recovery link.
- Evidence: `src/app/[locale]/error.tsx:1-4`, `src/components/site/route-recovery-state.tsx:8-10`, `src/components/site/route-state.tsx:12-15`.
- Impact: visitors cannot perform the specified retry action from an error state.
- Route-to: **ui**

### BUG-10 — Major — Auction-unavailable state omits branch-confirmation guidance

- Clause violated: M05; Acceptance 3; `ux-notes.md:86-87,95-103`; backend/UI failure semantics.
- Repro:
  1. Make the auction reader return `availability='unavailable'`.
  2. `AuctionPage` returns the generic `RouteState` message.
  3. No branch-confirmation guidance or Branch/preview-enquiry recovery action is shown.
- Evidence: `src/components/public/auction-page.tsx:26`; generic unavailable copy/actionless rendering in `src/components/site/route-state.tsx:9,15`. The auction-specific `copy.unavailable` string is not used.
- Impact: visitors are not told how to confirm a schedule when the website cannot confirm it, weakening the core stale-data safety path.
- Route-to: **ui**

## Deferred

None. No bug has been deferred by the user.

## External Limitations and Production Release Blockers

Environmental limitations, not counted as code bugs by themselves:

- Sandbox server binding is denied (`listen EPERM 127.0.0.1:3100`), so Playwright execution, mockup computed-style diff, accessibility snapshot, screenshots, interaction sweep and Lighthouse remain unrun.
- PostgreSQL/Docker/port 5432 are unavailable. Blank migration/rollback, encryption migration execution, Payload initialization, seed twice, stored-content content-check and recovery rehearsal remain pending.
- Production object storage credentials/bucket are unavailable; S3 write/read and restore smoke tests remain pending.
- No remote operation is authorized; no PR was opened, and nothing was pushed or deployed.

Independent production blockers retained from the specification:

- replace every mock/placeholder record and approve business identity/evidence;
- native Tamil and legal/privacy review;
- verified contacts/directions and real delivery/retention owners;
- named staff accounts/MFA and publication ownership;
- database migration/backup/restore, encryption-key operations, object storage, monitoring and browser/performance evidence;
- explicit deployment authorization.

## Residual Risk

The largest residual risk remains operational accuracy: approved bilingual content and auction updates need durable owners and source evidence. Source tests cannot prove customer comprehension, live Payload behavior, real-world freshness, accessible rendered interaction, visual parity or recovery. After the four bugs above are fixed, re-verification must include the complete local gate suite plus actual browser/state and service-backed rehearsal in capable environments.

## Verdict

**RED — 4 open major bugs.**

The QA phase is not accepted and is not safe to merge into `base`. No PR was opened.

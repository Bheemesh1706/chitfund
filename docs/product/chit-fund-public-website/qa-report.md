# QA report — public chit-fund website

## Scope Digest

- Final fix round: 2
- Verdict: **GREEN — zero known open bugs**
- Branch: `phase/06-qa`
- Tested HEAD: `8c473cb5862ba7bc5044e6e7fddb9d46414880cc`
- Starting worktree: clean
- Oracle: `spec.md`, `grounding.md`, `ux-notes.md`, `mockup.html`, `blueprint-be.md`, `blueprint.md`, `.state.md`, `implementation/progress.md`, `backend-verification.md`, `../personas.md`, and `../../decisions/decision-log.md`
- QA boundary: application code/configuration/tests were read-only; QA updated only this report.

This final pass re-verified BUG-01 through BUG-10 and repeated the complete M01–M15/backend/UI blueprint acceptance sweep. All known bugs are resolved at source, unit-test and committed E2E-contract level. Live browser and external-service execution remain explicitly unclaimed.

## Gate Results

Executed at the exact tested HEAD using Node `20.19.5` and existing dependencies:

```text
$ corepack pnpm typecheck
PASS

$ corepack pnpm lint
PASS

$ corepack pnpm test
PASS — 22 files, 65 tests

$ corepack pnpm test:e2e --list
PASS — 104 cases in 14 files listed

$ corepack pnpm build
PASS — Next.js webpack production build

$ git diff --check
PASS
```

`pnpm test:e2e --list` is the correct non-server discovery command. Browser execution was not attempted again because the sandbox is already known to deny binding `127.0.0.1:3100` with `EPERM`.

## Bug Closure Ledger

| Bug | Final status | Closure evidence |
| --- | --- | --- |
| BUG-01 — Tamil enquiry missing | **Resolved** | Tamil Contact renders the localized form, defaults language to Tamil and keeps equivalent workflow; UI-10 pins it. |
| BUG-02 — enquiry purpose/default/consent drift | **Resolved** | Required choices start empty; localized language, optional details and consent/Privacy contract are present. `other` is now first-class through UI request, validation and encrypted/decrypted payload; invalid values are rejected. |
| BUG-03 — auction freshness evidence omitted | **Resolved** | Cards render generated time, Asia/Kolkata, scheduled time, last update, freshness and contact availability; UI-08 pins these fields. |
| BUG-04 — enquiry PII unencrypted | **Resolved at source/unit level** | AES-256-GCM envelope encryption, ciphertext-only schema, key-ID checks, preview secret requirement, tamper tests and plaintext-removal migration are present. DB execution remains an external gate. |
| BUG-05 — incomplete E2E state inventory | **Resolved at committed-contract level** | UI-14 enumerates all 16 public screens with normal/success, empty, loading and error states, plus home empty, education unavailable, auction stale/unavailable, retry and public/staff boundary. E2E discovery reports 104 cases. |
| BUG-06 — education/CMS route drift | **Resolved** | How/About/Why have distinct approved structures; How includes four steps, glossary and arithmetic example; localized Payload text blocks render; UI-06 pins them. |
| BUG-07 — Tamil metadata English | **Resolved** | Tamil titles, descriptions, identity and Open Graph copy are localized; UI-11 requires 32 distinct route titles. |
| BUG-08 — recovery loses route/locale | **Resolved** | Loading/error/not-found recover locale and nested route identity; Tamil 404 and route mapping have unit/E2E contracts. |
| BUG-09 — route error has no retry | **Resolved** | Localized Retry calls the Next error-boundary `reset` callback and provides a locale-safe Home link; UI-14 pins the effect. |
| BUG-10 — auction unavailable lacks confirmation path | **Resolved** | Unavailable auction states show branch-confirmation guidance with safe Branch and Preview enquiry actions; UI-14 pins the state. |

## Traceability Matrix

| Requirement | Final verdict | Evidence / remaining external limit |
| --- | --- | --- |
| M01 — 32 distinct bilingual routes | **Delivered** | Route registry/modules, localized Contact, distinct education pages and UI-11 32-path inventory. Live routing pending browser environment. |
| M02 — shell, navigation, language switch and metadata | **Delivered** | Route-aware shell, active navigation, safe query preservation, sitemap/noindex, localized canonical/hreflang metadata; unit/UI-02/UI-03/UI-11. |
| M03 — process, obligations, glossary, example and terms | **Delivered** | Four-step How content, pending glossary, labelled arithmetic example and complete plan disclosure states; UI-06/UI-07. |
| M04 — three sample plans and safe enquiry context | **Delivered** | Seed/plan tests, sample labels, display-only filters and stable-key context; UI-05/UI-07/UI-10. |
| M05 — auctions, filtering, lifecycle, freshness and recovery | **Delivered** | Injected clock, lifecycle/filter/pagination contracts, timestamps/zone/contact display, stale/expired/unavailable/correction recovery; server tests and UI-08/UI-14. |
| M06 — public auction allowlist | **Delivered** | Explicit DTO and boundary tests exclude subscriber, payment, KYC, staff and governance data; UI-12. |
| M07 — accessible validated enquiry | **Delivered** | Server validation, first-class purpose enums including Other, localized form, consent, pending/error/success/focus/retention and retry contracts; unit/UI-10. |
| M08 — protected preview sink and truthful no-delivery | **Delivered at source/unit level** | Production refusal, AES-GCM ciphertext-only write, consent timestamp/version, idempotency, hashing, restricted sink and no outbound provider. PostgreSQL execution pending. |
| M09 — governed Payload content model | **Delivered at source/schema level** | Named collections/globals, localization, drafts/versions, CMS block rendering, media and registered migrations. Live Payload Admin/DB pending. |
| M10 — roles and public/private boundary | **Delivered** | Least-privilege access/governance tests, publication separation and UI-12/UI-14 public/staff boundary. Live Admin pending. |
| M11 — publication gates and revalidation | **Delivered at source/unit level** | Environment visibility, governance checks, expiry/locale rules, withdrawal invalidation and fail-loud retry-safe revalidation. DB-backed publication pending. |
| M12 — guarded idempotent mock seed | **Delivered in unit adapter contract** | Fixed bilingual fixtures, complete auction states, stable-key repeat upsert, valid media upload and production rejection. DB seed-twice pending. |
| M13 — mock labels and production rejection | **Delivered** | Persistent demo/sample states, inert fake actions, no synthetic public fallback and production content-policy rejection tests. Rendered sweep pending. |
| M14 — responsive, Tamil, keyboard and recovery | **Delivered in committed test contract** | Three widths, Tamil wrapping, focus, contrast, reduced motion, localized form/404, every public screen state, Retry and recovery; UI-01/UI-03/UI-04/UI-09/UI-10/UI-13/UI-14. Browser execution pending. |
| M15 — runnable commands and truthful evidence | **Delivered for available environment** | Dev/build/lint/typecheck/unit/E2E discovery/migration/seed/content-check commands exist; available gates pass and unavailable service/browser gates are honestly recorded. |

### Acceptance criteria summary

| Acceptance criterion | Final verdict |
| --- | --- |
| AC1 — routes, shell, metadata and 404 | Delivered at source/E2E-contract level |
| AC2 — education, example, plans and context | Delivered |
| AC3 — auction states, filters and recovery | Delivered |
| AC4 — auction serialization isolation | Delivered at unit/source level |
| AC5 — enquiry outcomes and protected sink | Delivered at source/unit/E2E-contract level |
| AC6 — roles, publication and locale fallback | Delivered at unit/source level |
| AC7 — database seed twice | Adapter/idempotency contract delivered; PostgreSQL rehearsal pending |
| AC8 — preview labels and production rejection | Delivered at unit/source level |
| AC9 — responsive/accessibility review | Complete committed browser contract; live execution pending |
| AC10 — build and truthful service status | Delivered for available local gates |
| AC11 — preview vs production readiness separation | Delivered; production remains blocked by the named external gates |

## E2E Coverage Audit

Fourteen Playwright specification files discover 104 project cases. UI-01 through UI-13 cover tokens, shell, mobile navigation, governed content, page workflows, public/private boundary and responsive/accessibility behavior. UI-14 adds the previously missing state inventory:

- every one of the 16 public screens: normal/success, empty, loading and error;
- explicit home empty-highlight recovery;
- education unavailable state;
- auction stale and unavailable safety states;
- localized error Retry invoking Next reset plus Home recovery;
- auction Branch and Preview enquiry recovery;
- confirmation that staff/Admin/enquiry-sink scenarios stay outside the public surface, while role/governance unit tests exercise those private states.

The harness is development-only: production builds ignore `__previewState`, `__previewAuctionScenario` and preview-error query seams. It does not replace readers, alter fixtures or expose staff controls. No production-safety regression was found.

## Open Bug List

None.

## Deferred

None. No bug was deferred.

## External Limitations and Production Release Blockers

Environmental limitations, not code bugs:

- Sandbox server binding remains denied (`listen EPERM 127.0.0.1:3100`), so Playwright execution, mockup computed-style diff, accessibility snapshot, screenshots, interaction sweep and Lighthouse remain unrun.
- PostgreSQL/Docker/port 5432 remain unavailable. Blank migration/rollback, encryption migration execution, Payload initialization, seed twice, stored-content content-check and recovery rehearsal are pending.
- Production object-storage credentials/bucket are unavailable; S3 write/read and restore smoke tests are pending.
- No remote operation is authorized; no PR was opened, and nothing was pushed or deployed.

Production release also remains blocked until:

- all mock/placeholder records are replaced and business identity/evidence is approved;
- native Tamil and legal/privacy review are complete;
- contacts/directions and delivery/retention owners are verified;
- named staff accounts/MFA and publication ownership exist;
- database migration/backup/restore, encryption-key operations, object storage, monitoring and browser/performance evidence pass;
- deployment is explicitly authorized.

## Residual Risk

GREEN means no known bugs in the source and committed verification contracts at this HEAD; it does not prove absence of defects. The largest remaining risk is operational accuracy: approved bilingual content and auction updates need durable owners and source evidence. Customer comprehension, live Payload behavior, real-world schedule freshness, rendered accessibility/visual parity and infrastructure recovery still require the external checks above.

## Verdict

**GREEN — zero known open bugs.**

The local QA phase is accepted at the tested HEAD. No PR was opened because no remote action is authorized.

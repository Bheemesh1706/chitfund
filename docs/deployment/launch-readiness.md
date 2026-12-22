# Launch readiness (Phase 13 rehearsal)

DATE: 2026-11-21. BRANCH: `phase/13-launch-rehearsal` (off `base` b4dd0e1, not merged). Node 20.19.5, pnpm 9.15.9, local PostgreSQL 16, MinIO in Docker.
PHASE 18 (2026-11-27, branch `phase/18-ca-answers`, off `base` e3abf3b, not merged): replaces every `[[CA to confirm]]` marker with the owner-approved wording (D-080) and adds the owner-controlled chit-sanction switch `chitSanctionGranted` (default off) so no public page invites anyone to join a group while sanction is pending (D-081); see the Phase 18 gates below.
PHASE 17 (2026-11-27, branch `phase/17-tamil-approval`, off `base` 078fcc6, not merged): marks the fully reviewed Tamil record (`page:contact`) approved in the seed fixtures and keeps all others pending; decision D-079; see the Phase 17 gates below.
PHASE 16 (2026-11-26, branch `phase/16-tamil-review`, off `base` 4ef9620, not merged): applies the owner-approved Tamil review results and fact changes (open ₹3 lakh group, founding year 2000, Tamil terminology, company name, contact CTA, Why us title); decisions D-076 to D-078; see the Phase 16 gates below.
PHASE 15 (2026-11-21, branch `phase/15-launch-followups`, off `base` f10328f, not merged): resolves the three Phase 14 open questions (English 404 wording, Tamil legal pages, caching); decisions D-073 to D-075; see "Phase 15 follow-ups".
PHASE 14 (2026-11-21, branch `phase/14-launch-engineering`, off `base` c66bedd, not merged): closes E2, E4, E5 and E6 below and adds the section "Browser gates (Phase 14)". Decisions D-069 to D-072. Node is now 22.23.5.
VERDICT: engineering rehearsals pass after four fixes found here. The site cannot launch yet: no approved production content exists, the accessibility statement still carries three `[[Owner to confirm]]` markers (the CA markers were resolved in Phase 18), chit sanction is pending (O11), and the site is not yet running on a host (Railway chosen 2026-12-22, D-091).

Secrets in the rehearsal were throwaway. Everything created (rehearsal databases, MinIO container, servers) was removed afterwards.

## 1. Blank-database migration: PASS

Fresh database `chitfund_rehearsal` (the dev database was not touched). Timings are Payload's own log lines.

| Migration | Up | Down | Note |
| --- | --- | --- | --- |
| `001_initial_public_site` | pass 209 ms | pass 56 ms | Payload-generated |
| `20260921_150428_reconcile_global_media_governance` | pass 19 ms | pass 24 ms | Payload-generated |
| `20260922_000000_encrypt_preview_enquiry_sink` | pass 3 ms | **refuses by design** (D-039) | hand-written; `down()` throws so plaintext storage cannot return |
| `20261119_000000_owner_confirmed_branch_contact` | pass 1 ms | pass 3 ms | hand-written |
| `20261119_000100_branch_directions_url` | pass 1 ms | pass 1 ms | hand-written |
| `20261121_000000_open_group_status` | pass 1 ms | pass 2 ms | hand-written |
| `20261121_120000_media_object_key` (new, see defects) | pass 2 ms | pass 1 ms | hand-written |

- Schema check: 60 tables, 319 indexes, 99 foreign keys. `pg_dump -s` of the blank-migrated database equals the dev database schema (only the random `\restrict` token differs). Up, down to empty, up again gives an identical dump.
- Hand-written migrations whose `down` the Payload CLI had never run before: `20260922`, `20261119_000000`, `20261119_000100`, `20261121_000000` (earlier checks were rolled-back transactions only). Three now run through the CLI. `20260922` cannot, by design.
- Full rollback to empty therefore stops at `20260922`. To reach empty I deleted that one bookkeeping row and ran the remaining downs. **Real rollback past this point means restoring the pre-migration backup (D-017).**
- Drift check by `payload migrate:create` is inconclusive: it writes no file in a non-interactive shell.

## 2. Object storage smoke (MinIO): PASS after a fix

- Docker Desktop was installed but stopped; it was started and later quit. `minio/minio` and `quay.io/minio/minio` could not be pulled (Docker Hub repo gone, quay returned 401), so `bitnamilegacy/minio` (a MinIO build, 2025-05-24) was used. Bucket `chit-media`, path-style, `APP_ENV=production`.
- First attempt failed: `column media._objectkey does not exist` (defect 2). After the fix, an upload through the Payload Local API and one through the running production server's REST endpoint both created the object (70 bytes) in the bucket.
- Served: `/api/media/file/<name>` returned 200 with identical bytes for a signed-in staff user. **Anonymous requests get 403, both at the app URL and directly at the bucket.** Media is staff-only by design (`read: authenticatedStaff`) and no public page uses CMS media today (the logo is in `public/brand`). If approved content ever needs public images, that needs a design decision.

## 3. Production-mode check: PASS with findings

`pnpm build` with production env passed (webpack, 21 s). `next start` against the migrated database, two passes: (A) empty, (B) after seeding 57 mock records in local mode (worst case for leakage).

| Check | Result |
| --- | --- |
| 32 locale routes (`/en`, `/ta`, home, about, how-chits-work, plans, why-us, auctions, current, upcoming, branch, faqs, contact, five legal pages) | all 200, `lang` and canonical correct, both passes |
| `/` | 307 to `/en` |
| 404: `/en/x`, `/ta/x`, `/xx`, `/xx/about` | 404 |
| `/sitemap.xml` | 200, 32 absolute `https://chits.fund` URLs |
| `/robots.txt` | **404 (no robots route)** |
| `/admin` | 200; `/api/enquiries` GET 405 |
| Demo banner, "sample", "preview", CA/Owner markers, mock records, placeholders | none in rendered text or markup (`demoBanner` undefined, `previewMode` false). Only hit: the intended "— example" wording on Plans |
| Mock records (pass B) | pages identical to pass A: "No information to show yet" / "not available yet". Production hides all 57 mock records |
| `noindex` | **present on every public page** (`<meta name="robots" content="noindex, nofollow">`, hard-coded in `src/lib/public-metadata.ts`). Intentional until launch (D-052) but must be switched |
| Enquiry form | POST returns 201 `stored`, reference `EQ-…`; same idempotency key returns the same reference; honeypot 400; no consent 422. Stored value is a `v1.` AES-GCM envelope with key id `production-v1`, no plaintext. Administrator API shows decrypted fields; anonymous 403 |
| `pnpm enquiries:purge` | fresh row kept (`deleted:0`); row backdated 7 months deleted (`deleted:1, failed:0`); 6 further runs exit 0 |
| `pnpm content-check` (production target) | **fails as intended**: 238 findings over 57 records (all mock, none owner/publisher-approved, none production-targeted); 5 legal documents with unresolved markers; 5 with unapproved Tamil |
| Not rehearsed | the positive path: approved production content rendering. None exists yet |

## Defects found and fixed on this branch

| # | Defect | Commit |
| --- | --- | --- |
| 1 | `pnpm payload:migrate` exited 0 and did nothing about one run in three (stock Payload CLI never finishes loading config on Node 20.19.5; 3 silent runs in a row seen). A deploy could start against an unmigrated database. Now `scripts/migrate.ts`: loads through `getPayload`, exits non-zero unless every migration is recorded. 8 of 8 cycles pass | `7ba3eb6` |
| 2 | The S3 plugin (production only) adds a `_objectKey` column that no migration created, so every Media query failed on a blank production database. Field now declared in every environment; migration `20261121_120000_media_object_key`; schema, types and guard test updated | `8c17b79` |
| 3 | Admin import map lacked the S3 upload handler (error logged on every admin render in production). Regenerated under production config; guard test | `97971f4` |
| 4 | Public auction pages (home, overview, current, upcoming) judged freshness against the frozen seed time `2026-09-19` in production, so a live site would never show a current auction or expire a stale one. New `src/server/public-clock.ts`: real clock in production, seed time elsewhere; tests | `d5a5ac6` |

The dev database has not had the new migration applied; run `pnpm payload:migrate` there.

## Launch blockers

Sources: `PS` = `docs/deployment/production-setup.md`, `LED` = `docs/content/content-evidence-ledger.md`, `ST` = `docs/product/chit-fund-public-website/.state.md`, `DL` = `docs/decisions/decision-log.md`.

### Owner

- [ ] O1 Choose hosting (PS status; ST Phase 10). **Chosen 2026-12-22 (D-091): Railway, region Southeast Asia (Singapore). Follow [railway.md](railway.md); tick this when the site is running on it.** Everything in section "Engineering, hosting-dependent" waits on this. Railway has no India region, so the privacy notice must change first (H5).
- [ ] O2 Create the first administrator and P Balamurugan's named administrator account; put `/admin` behind MFA at the edge, then tick `mfaConfigured` (PS section 3; D-008).
- [ ] O3 Provide production secrets and an S3-compatible bucket (PS section 1).
- [ ] O4 Replace all 57 mock records with real production content and name a publisher to approve each (content-check findings; ST).
- [ ] O5 Group agreement particulars and commencement dates for the three open groups and the other seven plans (LED "Required next inputs" 3).
- [ ] O6 Evidence for or removal of the 25-year, batch-count and transparent-auction claims (LED C04, C05b, C10).
- [ ] O12 (D-085) Enter real current and upcoming auctions in the admin panel. The seed holds none, so until then the auction pages and the home auctions section show the empty state. Mock auction rows in any non-production database are deleted by the next reseed.
- [ ] O7 Decide whether launch is appropriate without a chit-fund licence (owner-declined; LED L01, D-053).
- [x] O8 (2026-11-28, D-084) The 3 accessibility `[[Owner to confirm]]` markers are answered: no independent audit yet (we test with automated tools), reply within 7 working days, last updated 28 November 2026. No confirmation marker is left (LED "Accessibility answers"). Launch day: set the accessibility date with the other three (PS section 6).
- [ ] O9 Replace the temporary Google Maps directions link after the Business listing is approved (LED 2; D-054).
- [ ] O10 Confirm the Tamil spelling of the Grievance Officer's name and privacy-notice ownership (LED 6; ST Phase 10).
- [ ] O11 Chit sanction under the Chit Funds Act, 1982: the application is pending (owner, 2026-11-27; D-081). Until it is granted the site shows no open groups and no "seats available" or "call to join" wording. When it is granted: update the regulatory disclosures (sanction number and date, per-group sanction) and terms text, then turn on `chitSanctionGranted` in Site settings (PS section 8). The CIN is not a chit registration.

### CA

- [x] C1 (2026-11-27, D-080) The 43 `[[CA to confirm]]` markers (22 distinct) in the five legal drafts are resolved with the owner-approved wording (`src/seed/legal-drafts.ts`; LED "CA answers and sanction gating"). None is left. The three accessibility `[[Owner to confirm]]` markers were resolved later (O8, D-084). Launch day: set the three dates to the launch date (PS section 6).
- [x] C2 (2026-11-27, D-080) DPDP wording, disclosure by law, nomination right, 30-day reply, under-18 data, Data Protection Board route and the cookie statement are answered. The cookie statement was adjusted to what the code does (no cookie on public pages; LED S05). Provider not named, by owner choice (D-089); the India-storage sentence must now be reworded (H5, D-091).
- [x] C3 (2026-11-27, D-080) Registered office shown; Tamil Nadu Chit Funds Rules, 1984; sanction pending (the CIN is not chit registration); Registrar of Chits: Sub-Registrar Office, Saidapet. When sanction is granted the sanction facts must be updated (O11).
- [x] C4 (2026-11-28, D-083) Record legal approval (`legalReviewStatus`) on every production record, including the three open groups (LED 3).

### Tamil reviewer

- [x] T1 (done, 2026-11-28, D-082: the owner attested all Tamil reviewed, all seeded records and both globals are `approved`, superseding the D-079 per-record rule below; earlier: reviewed rows 2026-11-26, D-078) Native review of all Tamil, results applied in the text (terminology, company name, contact CTA, Why us title). Per-record approval (2026-11-27, D-079): `page:contact` is now seeded `approved`; the other 55 records with a Tamil status and both globals stay `pending` because the reviewer did not mark every checklist row of them OK (the list and reasons are in the ledger, "Tamil review approval by record"). Remaining: the reviewer completes the unreviewed rows (Home block, Branch title and locality, plan cards, FAQs, About and Why us rows, the legal drafts); the publisher sets `tamilReviewStatus: approved` on each production record, which the seed does not do for production. Any Tamil the reviewer did not cover stays unreviewed. Original scope: native review of all Tamil: the Phase 11 list, the 2026-11-21 strings, the directions label (LED "Tamil needing native review"; D-054, D-064, D-067). Until approved, regulated pages stay unrendered in Tamil (D-008, D-011). A Tamil legal document appears as soon as its record has `tamilReviewStatus: approved`, a Tamil title and body, and the usual publisher approval (D-074).
- [x] T2 (2026-11-28, D-082) Tamil text for FAQs, Branch, Auctions and legal pages: the owner attested the Tamil review of all records is done; every seeded record is `approved`. Remaining: the publisher sets `tamilReviewStatus: approved` on each production record.

### Engineering

- [ ] E1 Merge `phase/13-launch-rehearsal` (it is in `base` history, merge 2591c6f), then run `pnpm payload:migrate` on every database (the dev database has not had it run).
- [x] E2 Indexing switch (D-069, Phase 14): `SITE_INDEXING_ENABLED` (default off; only `true` enables) controls the `noindex` meta and `robots.txt` (`Disallow: /` when off; `Allow: /` plus the sitemap link when on). The sitemap uses real record dates and omits pages that render "not available yet". Launch-day step: `production-setup.md` section 6. Remaining: set the variable on launch day (owner/host). Tamil legal pages now render, and are listed in the sitemap, once approved for Tamil (D-074).
- [ ] E3 Rehearse the positive path once approved content exists: real pages, no markers, real auction clock. (Phase 14 rendered the seed records promoted by SQL to approved production records on a throwaway database to audit real page markup; that is not the same as approved content.)
- [x] E4 Browser gates (D-042, D-072, Phase 14): Lighthouse and axe run against a production-mode build on six pages, mobile and desktop; defects fixed; results below and in `docs/deployment/audits/`. Remaining: re-run on the real host after O1 (H4), and the decisions listed under "Browser gates".
- [x] E5 Runtime upgrade (D-070, Phase 14): Node 22.23.5 (`package.json` engines `>=22.23.5 <23`, `.nvmrc`, README, `production-setup.md`). All gates pass on Node 22 (see Gates).
- [x] E6 (D-071, Phase 14): unknown `/{locale}/legal/{kind}` returns a real 404; the `/ta/...` not-found page is Tamil and says the page does not exist (new Tamil on the ledger for review); `next start -H <address>` caveat documented in `production-setup.md` section 2 (it breaks the proxy rewrites with a 500; a clone-based rewrite did not fix it). The English not-found body was aligned in Phase 15 (D-073).
- [ ] E7 Rollback notes: `payload migrate:down` shares the CLI flake (retry if silent and check `migrate:status`), and past `20260922` rollback means a backup restore.

### Engineering, hosting-dependent (after O1)

- [ ] H1 TLS PostgreSQL and a least-privilege database user; take a backup before migrating (PS section 2). On Railway the app uses the database service's own `DATABASE_URL` user over the private network; TLS and a least-privilege user are not set up by `railway.md`.
- [ ] H2 Client IP for the rate limit cannot be forged: on Railway set `CLIENT_IP_HEADER=x-real-ip` and run the forged-header check in `railway.md` step 6 (PS section 4).
- [ ] H3 Schedule `pnpm enquiries:purge` daily and alert on non-zero exit (PS section 5).
- [ ] H4 Smoke `/en`, `/ta`, `/en/contact`, `/admin` on the real host (PS section 2). Also check that public pages set no cookie (`curl -sI https://chits.fund/en | grep -i set-cookie` prints nothing; a host or CDN can add one), because the privacy notice says they set none.
- [ ] H5 **Launch blocker.** Privacy notice India-storage sentence must be reworded for Singapore storage before launch (owner/CA decision pending, D-091).

BLOCKER COUNT: Owner 10 (O8 closed 2026-11-28, D-084; O11 added earlier), CA 0 (C1 to C4 resolved, C4 on 2026-11-28, D-083), Tamil reviewer 0 (T1 and T2 done, D-082), Engineering 3 open (E1 dev-database migrate, E3, E7; E2, E4, E5 and E6 closed in Phase 14, each with a small remainder noted above) (plus 5 hosting-dependent, H5 added).

## Browser gates (Phase 14)

Lighthouse 13.6.0 and axe-core 4.14.1 (both pinned, run with `npx` and `npm pack`, nothing installed globally) against `next start` of a `pnpm build` on Node 22.23.5 with `APP_ENV=production`, throwaway secrets, a fresh migrated throwaway database and Google Chrome headless. The database was dropped and every server stopped afterwards; the dev database was not touched.

Seed note: production hides every mock record, so an empty database only renders empty states. The 57 seed records were created in local mode, then flipped by SQL on the throwaway database to `isMock=false`, production target, publisher-approved, published; the Tamil values, which the seed stores only in draft versions, were copied to the published rows (otherwise `/ta` is an empty page). Legal documents stayed pending. This is audit scaffolding, not approved content (E3 is still open).

Pages: `/en`, `/ta`, `/en/plans`, `/en/contact`, `/en/auctions`, `/en/faqs`; mobile and desktop. One Lighthouse run per page and form factor (simulated throttling; scores move by a few points between runs, for example `/en/plans` LCP 0.8 s against 3.0 s on the others).

Lighthouse, mobile, after the fixes (the "was" values are the first run before them, with `/ta` then an empty-state page because of the draft-only Tamil values above):

| Page | Performance | Accessibility | Best practices | SEO (default, indexing off) | SEO with `SITE_INDEXING_ENABLED=true` | LCP | Desktop P/A/BP/SEO |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/en` | 95 (was 94) | 100 (was 100) | 100 (was 100) | 69 (was 58) | 100 | 3.0 s | 100/100/100/69 |
| `/ta` | 95 (was 93) | 100 (was 100) | 100 (was 100) | 69 (was 69) | 100 | 3.0 s | 100/100/100/69 |
| `/en/plans` | 100 (was 94) | 100 (was 100) | 100 (was 100) | 69 (was 69) | 100 | 0.8 s | 100/100/100/69 |
| `/en/contact` | 95 (was 95) | 100 (was 100) | 100 (was 100) | 69 (was 58) | 100 | 3.0 s | 100/100/100/69 |
| `/en/auctions` | 94 (was 95) | 100 (was 100) | 100 (was 100) | 69 (was 58) | 100 | 3.0 s | 100/100/100/69 |
| `/en/faqs` | 94 (was 93) | 100 (was 100) | 100 (was 100) | 69 (was 69) | 100 | 3.0 s | 100/100/100/69 |

- Desktop: 100 performance, 100 accessibility, 100 best practices on every page.
- SEO 69 is one failing audit, "Page is blocked from indexing" (`is-crawlable`): the intended `noindex` while the switch is off. With `SITE_INDEXING_ENABLED=true` every mobile page scores 100 (separate run, `lighthouse-indexing-on-mobile.json`). The earlier 58 was a second failure, "no meta description", on about half of the Lighthouse runs (6 of 12): Next streamed the tag into `<body>`. Fixed (below).
- Performance 94 to 95 on mobile is LCP of about 3.0 s under simulated slow 4G. What Lighthouse still lists: one render-blocking stylesheet (about 5.7 KB, est. 150 ms) and about 48 KiB of unused framework JavaScript (two Next chunks, est. 300 ms). No clear local fix, so none made. `bf-cache` also failed in Phase 14 because pages sent `Cache-Control: no-store`; fixed in Phase 15 (below).

axe-core, all rules (including best practice), violation counts per page and viewport (12 runs):

| Rule | Before | After |
| --- | --- | --- |
| `label-content-name-mismatch` (header identity link name lacked its visible text) | 12 (every page, both viewports) | 0 |
| `page-has-heading-one` (`/ta` was an empty-state page with no h1) | 2 | 0 |
| **Total violations** | **14** | **0** |

- axe could not measure `color-contrast` on 7 to 32 elements per page ("background gradient"). A second run pinned the body gradient to its darker stop and the footer gradient to its lighter stop (worst case for the dark text and the light footer text): 0 violations, 0 incomplete on all 12 runs. Hover, focus and disabled states were not measured.
- Raw results (trimmed, about 165 KB in all) are in `docs/deployment/audits/`: `lighthouse-before.json`, `lighthouse-after.json`, `lighthouse-indexing-on-mobile.json`, `axe-before.json`, `axe-after.json`, `axe-contrast-gradient-worst-case.json`. Full Lighthouse reports are about 700 KB each and were not kept; the files keep category scores, metrics and every audit scoring below 1.

Fixed (D-072): state-only pages now have an h1; the header identity link's accessible name is its visible text; header and footer logos declare `sizes="48px"`; `htmlLimitedBots: /.*/` keeps title, description and robots in `<head>` (4 of 18 test loads had the description in `<body>` before, 3 of 6 on `/en`; 0 of 18 after). Also found and fixed while testing the switch with it on: the locale layout hard-coded `noindex`, and `robots.txt` was prerendered at build time, so the variable would have had no effect at launch; a guard test now fails on any hard-coded noindex.

Needs an owner or design decision (not decided here):

- Caching: decided and done in Phase 15 (D-075); see "Phase 15 follow-ups".
- Mobile LCP: reaching 100 would need less framework JavaScript or a CDN in front of the host. Re-measure on the real host (H4) before deciding.
- Not covered by these tools: screen-reader and keyboard walkthrough by a person, Tamil rendering on real phones, and the accessibility statement itself (its markers are resolved, O8, D-084; it still needs a person's review). A Lighthouse or axe score of 100 is not a conformance claim.
- Not audited: the five legal pages (pending, so they render the not-available state), `/ta/faqs`, `/ta/auctions`, `/ta/branch` (always the not-available state until T2), and the admin.

## Phase 15 follow-ups

Branch `phase/15-launch-followups`. The three Phase 14 open questions, as decided by the advisor (D-073 to D-075):

- English not-found: "Page not found" / "This page does not exist" / "Check the address or go to the home page." `e2e/ui-11` expects the new text.
- Tamil legal pages: render the Tamil body when the record is approved for Tamil (visible, `tamilReviewStatus: approved`, Tamil title and body), otherwise the Tamil not-available state; approved ones are in the sitemap. Unit tests, a render test of both states, and `e2e/ui-16` (changes the approval in a throwaway database, then restores it).
- Caching: the five query-free pages (about, how chits work, why us, branch, legal) are cached for 300 s and refreshed at once on a CMS publish (checked with a real REST publish on a production-mode build; shell changes now refresh all 32 paths). Home, plans, FAQs, contact and the three auction pages are rendered per request: they read the query string, and auction status must follow the real clock to the minute (an expired auction must not show as current), which a 300 s window cannot guarantee. Those pages now send `private, no-cache` instead of `no-store`. `/admin`, `/api`, enquiries, `robots.txt` and `sitemap.xml` are unchanged.

Lighthouse mobile, `/en` and `/en/auctions`, three runs each, same pinned Lighthouse 13.6.0 and production-mode throwaway-database setup as Phase 14 (`docs/deployment/audits/lighthouse-caching-before-after.json`):

| Page | LCP before (3 runs) | LCP after (3 runs) | Back/forward cache before | after | Root document before / after |
| --- | --- | --- | --- | --- | --- |
| `/en` | 3.0 s, 0.8 s, 2.9 s | 0.8 s, 2.9 s, 2.9 s | fail (`Cache-Control: no-store`) | pass | 10 to 30 ms / 20 ms |
| `/en/auctions` | 3.0 s, 3.0 s, 3.0 s | 0.8 s, 2.9 s, 2.9 s | fail (`no-store`) | pass | 10 ms / 10 to 20 ms |

- Performance score 94 to 100 before and 95 to 100 after; accessibility 100 and best practices 100 throughout; SEO 69 (intended noindex) throughout. A cached page (`/en/about`) scored 100 / 100 / 100 / 69 with LCP 0.9 s and passes back/forward cache.
- LCP did not meaningfully change: the server already answered in 10 to 30 ms, so caching has nothing to save there. The 0.8 s against about 3 s split between runs is the same one seen in Phase 14 (the single stylesheet and framework JavaScript under simulated slow 4G). Caching does not fix that; less JavaScript or a CDN would be the next step (owner decision).
- Back/forward cache passes because `no-store` is gone, including the second failure Lighthouse listed (`JsNetworkRequestReceivedCacheControlNoStoreResource`).
- Limits: the cached pages keep their copy in the instance's own memory and `.next/cache`, so `revalidatePath` on publish only reaches the instance that handled it; with more than one instance, others serve the old page for up to 300 s (see `production-setup.md` section 7). Behind a CDN, `s-maxage=300` also means a publish is not instant there unless the CDN is purged. Home, plans, FAQs and contact are not cached; caching them would need their query-string filters rebuilt client-side, which is a design decision, not made here.

Still open: `SITE_INDEXING_ENABLED` does not check `APP_ENV`, so set it only on the production host.

## Gates on the branch head

Phase 18, Node 22.23.5, pnpm 9.15.9 (D-080, D-081; code gates run on the working tree before the commit):

- `pnpm typecheck`, `pnpm lint` (no warnings), `pnpm build` (webpack): pass. `pnpm test`: 36 files, 148 tests pass (138 before; new: `sanction-gate.test.ts`, seed tests for the resolved markers, the approved wording and the switch default).
- `pnpm content-check` (preview target, reseeded dev database): `content_check_passed`, 57 records, 1 media. Production policy applied to the seed fixtures reports no `unresolved-confirmation-marker` (the three accessibility markers were resolved, O8, D-084; `src/seed/seed.test.ts` asserts it).
- `pnpm test:e2e` (desktop and mobile, `next dev`, local mode) on a throwaway migrated and seeded `chit_fund_website_e2e` database (dropped afterwards): **132 passed, 2 skipped** (`ui-16` and the new `ui-17` on the mobile project, desktop-only by design), including `ui-16`, `ui-17` (switch on brings the invitations back in English and Tamil, off removes them, value restored) and the new `ui-18` (no public page sets a cookie, English and Tamil). A run on the dev database before the last test-only fix had 129 passed, 4 skipped and one failing assertion in a new `ui-07` test (it read the streamed loading shell as well as the page); the test was fixed and passed in the throwaway run. A final dev-database run could not be made: Postgres on port 5432 was shut down by something outside this task and the port was taken by another Docker project; the dev database itself (migrated, reseeded, content-check passed) was not touched afterwards.
- Existing assertions changed by decision, not loosened: `ui-07` (open-group cards and "seats available" labels now asserted absent while sanction is pending; the on state is asserted in `ui-17` and in unit tests), `ui-15` and the seed customer-copy test (the one owner-approved sentence "Our application ... is pending" is exempt from the "pending" ban), the media-migration order test (a later migration now exists).
- Production-mode check (`next start` of the build, local mode): `/en`, `/ta`, `/en/plans`, `/ta/faqs`, `/en/legal/privacy`, `/en/contact` return 200 with no `Set-Cookie`; `/en/plans` shows the pending-sanction intro and no "seats available" or "call to join".
- The new migration applies on a blank database (8 of 8) and on the dev database; its down SQL was rehearsed inside a rolled-back transaction.

Phase 17, Node 22.23.5, pnpm 9.15.9 (D-079; code gates run on the working tree before the commit):

- `pnpm typecheck`, `pnpm lint` (no warnings), `pnpm build` (webpack): pass. `pnpm test`: 35 files, 138 tests pass (one new seed test: exactly the approved set is approved, all others pending).
- `pnpm content-check` (preview target, reseeded dev database): `content_check_passed`, 57 records, 1 media.
- `pnpm test:e2e` (desktop and mobile, `next dev`, local mode, reseeded dev database): 124 passed, 2 skipped (the two `ui-16` runs need a database named `...e2e`, as in Phase 16). No spec changes.
- The dev database was reseeded (57 records updated); the latest draft version of `page:contact` has `tamilReviewStatus: approved`, all other records `pending`.

Phase 16, Node 22.23.5, pnpm 9.15.9 (D-076 to D-078; code gates run on the working tree before the commit):

- `pnpm typecheck`, `pnpm lint` (no warnings), `pnpm build` (webpack): pass. `pnpm test`: 35 files, 137 tests pass (unchanged count; tests updated for the ₹3 lakh group and 2000).
- `pnpm content-check` (preview target, reseeded dev database): `content_check_passed`, 57 records, 1 media.
- `pnpm test:e2e` (desktop and mobile, `next dev`, local mode): on the reseeded dev database 124 passed, 2 skipped (the two `ui-16` runs need a database named `...e2e`); on a throwaway migrated and seeded `chit_fund_website_e2e` database (dropped afterwards) 125 passed, 1 skipped (`ui-16` mobile, desktop-only by design), including `ui-16` desktop.
- The dev database was migrated and reseeded (57 records updated); only `group:sample-1`, `sample-3` and `sample-10` have `seats_available`.

Phase 15, Node 22.23.5, pnpm 9.15.9 (code gates run before the documentation commit; no code changes after):

- `pnpm typecheck`, `pnpm lint` (no warnings), `pnpm build` (webpack): pass. `pnpm test`: 35 files, 137 tests pass (123 before Phase 15; vitest now also collects `*.test.tsx`).
- `pnpm content-check` (preview target, seeded throwaway database): `content_check_passed`, 57 records, 1 media.
- `pnpm test:e2e` (desktop and mobile, `next dev`, throwaway migrated and seeded database named `...e2e`): **125 passed, 1 skipped** (1.8 min). The skip is `e2e/ui-16` on the mobile project, by design (one writer to the database, desktop only). The suite is 118 original tests plus the Phase 14 additions plus `ui-16`; no existing assertion was weakened (the English not-found expectation in `ui-11` changed to the new wording and gained a stricter check).
- Production-mode checks (not part of the e2e suite): response headers for cached and per-request pages, a real REST publish refreshing a cached page, and the Lighthouse runs above, on a throwaway database that was dropped afterwards.
- Nothing is left running: both throwaway databases dropped, no servers. The dev database `chit_fund_website` was never written to.

Phase 14, Node 22.23.5, pnpm 9.15.9, run at `4fe8440` (every later Phase 14 commit is documentation or audit data only):

- `pnpm typecheck`, `pnpm lint` (no warnings), `pnpm build` (webpack): pass. `pnpm test`: 33 files, 123 tests pass (111 before Phase 14; new: env switch, robots rules, sitemap entries, proxy, metadata, indexing guard).
- `pnpm content-check` (preview target, seeded throwaway database): `content_check_passed`, 57 records, 1 media. The production target was not re-run in Phase 14 (it fails as intended, section 3).
- `pnpm test:e2e` (Playwright, desktop and mobile, `next dev`, local mode, throwaway migrated and seeded database): **124 of 124 pass** (2.0 min). 118 existing tests unchanged plus 3 new tests in `e2e/ui-11` run in both projects: real 404 for an unknown legal kind with the Tamil not-found message, default robots and sitemap, one h1 on all 32 routes. No existing assertion was changed.
- Migrate and seed (twice, 57 records) on a blank throwaway database pass on Node 22.
- Nothing is left running: throwaway databases dropped, no servers, no browsers. The dev database `chit_fund_website` was never written to. `next dev` rewrites the admin import map and `next-env.d.ts`; both were restored and are not committed.

Phase 13, Node 20.19.5, pnpm 9.15.9, at that branch head (history):

- `pnpm typecheck`, `pnpm lint` (no warnings), `pnpm build`: pass. `pnpm test`: 29 files, 111 tests pass.
- `pnpm test:e2e` (Playwright, desktop and mobile, local mode on a throwaway migrated and seeded database): **118 of 118 pass** (1.8 min).
- A first e2e run on a memory-starved machine (Docker VM running, swap full) timed out 28 tests. Reruns passed all of them once memory was free, so those were environment timeouts, not defects. Keep Docker and other heavy apps closed when running e2e.
- Nothing is left running: rehearsal databases dropped, MinIO container and image removed, Docker Desktop quit, no servers. The dev database `chit_fund_website` was never written to.

Phase 23 (D-085, remove sample/example wording): plan names, summaries and the sanction-pending intro lose "example" (English and Tamil, ledger section "Sample wording removed"); the 8 sample auction fixtures are deleted and the seed removes old rows; the preview label is gone from the Plans page only. Tamil strings approved by the owner 2026-11-28 (D-085, under D-082 scope). Owner action: O12. Gate counts are in the commit message.

# Launch readiness (Phase 13 rehearsal)

DATE: 2026-11-21. BRANCH: `phase/13-launch-rehearsal` (off `base` b4dd0e1, not merged). Node 20.19.5, pnpm 9.15.9, local PostgreSQL 16, MinIO in Docker.
VERDICT: engineering rehearsals pass after four fixes found here. The site cannot launch yet: no approved production content exists, legal drafts carry unresolved CA markers, and hosting is undecided.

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

- [ ] O1 Choose hosting (PS status; ST Phase 10). Everything in section "Engineering, hosting-dependent" waits on this.
- [ ] O2 Create the first administrator and P Balamurugan's named administrator account; put `/admin` behind MFA at the edge, then tick `mfaConfigured` (PS section 3; D-008).
- [ ] O3 Provide production secrets and an S3-compatible bucket (PS section 1).
- [ ] O4 Replace all 57 mock records with real production content and name a publisher to approve each (content-check findings; ST).
- [ ] O5 Group agreement particulars and commencement dates for the three open groups and the other seven plans (LED "Required next inputs" 3).
- [ ] O6 Evidence for or removal of the 25-year, batch-count and transparent-auction claims (LED C04, C05b, C10).
- [ ] O7 Decide whether launch is appropriate without a chit-fund licence (owner-declined; LED L01, D-053).
- [ ] O8 Answer the 7 `[[Owner to confirm]]` markers (accessibility audit status, reply time, last review date) (LED Phase 11).
- [ ] O9 Replace the temporary Google Maps directions link after the Business listing is approved (LED 2; D-054).
- [ ] O10 Confirm the Tamil spelling of the Grievance Officer's name and privacy-notice ownership (LED 6; ST Phase 10).

### CA

- [ ] C1 Resolve the 39 `[[CA to confirm]]` markers in the five legal drafts (`src/seed/legal-drafts.ts`; LED Phase 11 table). Production content-check rejects any marker.
- [ ] C2 Confirm the privacy notice meets the DPDP Act 2023 and rules; hosting provider and place of storage once O1 is decided (LED Phase 11).
- [ ] C3 Regulatory disclosures: registration or sanction facts, Registrar of Chits details, and whether the registered office may be shown (D-068).
- [ ] C4 Record legal approval (`legalReviewStatus`) on every production record, including the three open groups (LED 3).

### Tamil reviewer

- [ ] T1 Native review of all Tamil: the Phase 11 list, the 2026-11-21 strings, the directions label (LED "Tamil needing native review"; D-054, D-064, D-067). Until approved, regulated pages stay unrendered in Tamil (D-008, D-011).
- [ ] T2 Tamil text for FAQs, Branch, Auctions and legal pages that show "not available in Tamil yet" (D-067).

### Engineering

- [ ] E1 Merge `phase/13-launch-rehearsal`, then run `pnpm payload:migrate` on every database.
- [ ] E2 Indexing switch: `noindex` is hard-coded; add a launch-time switch (a design call for the owner) and add `robots.txt` with the sitemap link. The sitemap lists all 32 URLs with a fixed 2026-09-20 date, including legal pages that are not yet available.
- [ ] E3 Rehearse the positive path once approved content exists: real pages, no markers, real auction clock.
- [ ] E4 Browser gates (D-042): Playwright passes against `next dev` (see Gates), but Lighthouse, an accessibility audit and a browser run against a production-mode build are still not done.
- [ ] E5 Node 20 is past end of life and AWS SDK warns that releases after January 2027 need Node 22; decide the runtime upgrade (`package.json` engines; PS section 2).
- [ ] E6 Low: unknown `/xx/legal/...` kinds return 200 (a soft 404, `noindex` still sent); the 404 page for `/ta/...` is English and says "temporarily unavailable"; `next start -H <address>` breaks the unknown-locale rewrite (use the default bind).
- [ ] E7 Rollback notes: `payload migrate:down` shares the CLI flake (retry if silent and check `migrate:status`), and past `20260922` rollback means a backup restore.

### Engineering, hosting-dependent (after O1)

- [ ] H1 TLS PostgreSQL and a least-privilege database user; take a backup before migrating (PS section 2).
- [ ] H2 Edge overwrites `X-Forwarded-For`; verify with a forged header (PS section 4).
- [ ] H3 Schedule `pnpm enquiries:purge` daily and alert on non-zero exit (PS section 5).
- [ ] H4 Smoke `/en`, `/ta`, `/en/contact`, `/admin` on the real host (PS section 2).

BLOCKER COUNT: Owner 10, CA 4, Tamil reviewer 2, Engineering 7 (plus 4 hosting-dependent).

## Gates on the branch head

Node 20.19.5, pnpm 9.15.9, at the branch head:

- `pnpm typecheck`, `pnpm lint` (no warnings), `pnpm build`: pass. `pnpm test`: 29 files, 111 tests pass.
- `pnpm test:e2e` (Playwright, desktop and mobile, local mode on a throwaway migrated and seeded database): **118 of 118 pass** (1.8 min).
- A first e2e run on a memory-starved machine (Docker VM running, swap full) timed out 28 tests. Reruns passed all of them once memory was free, so those were environment timeouts, not defects. Keep Docker and other heavy apps closed when running e2e.
- Nothing is left running: rehearsal databases dropped, MinIO container and image removed, Docker Desktop quit, no servers. The dev database `chit_fund_website` was never written to.

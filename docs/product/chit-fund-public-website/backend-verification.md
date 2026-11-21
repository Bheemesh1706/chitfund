# Backend verification

This record separates source-level proof from PostgreSQL and browser work that
has not been performed in this workspace.

## Reproducible local checks

Use Node `20.19.5` and pnpm `9.15.9` (historical; the project now requires Node 22, see `.nvmrc`).

```sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

The public reader boundary is CMS-only: route modules call
`getPublicReaders(locale)`, which creates narrow Payload Local API adapters.
In local/preview, the adapter can read a deliberately marked,
approved preview fixture even while it remains a Payload draft; every such
record must be `isMock:true`, `publicationTarget:preview` and
`approvedForPreview:true`. In production, the query admits only published,
publisher-approved `publicationTarget:production` records. A CMS read failure
is returned as an unavailable route state where recovery is supported; it is
never replaced with synthetic fixture data.

`planId` in the preview enquiry request is a public `plans.stableKey`, never a
Payload database ID. The API validates it at the Payload lookup boundary using
the same environment-aware visibility predicate before writing the private
preview sink.

The enquiry form sends its interaction-start timestamp rather than a timestamp
created at submit. The server rejects a sub-750ms submission as bot-like while
the unit contract covers a normal dwell, a rapid bot and an idempotent retry.
Locale switching carries only the documented public filters (`group`, `from`,
`to`, `page`, `plan`).

Production media uses Payload's supported S3 storage adapter. It requires
bucket, region and credential values from the deployment secret manager; local
and preview retain ignored filesystem media. No credential values are checked
in.

The mock Media fixture uses a deterministic 1×1 PNG buffer and passes it as
Payload Local API `file` data on both create and idempotent update. It remains
preview-targeted/mock with rights and provenance metadata; this source-level
test proves the executable request shape, not a database upload rehearsal.

## Migration evidence

`src/migrations/001_initial_public_site.ts` and its adjacent JSON snapshot were
generated with `pnpm payload:migrate:create initial_public_site` after
`pnpm exec payload generate:db-schema`. The migration is registered in
`src/migrations/index.ts`; its colocated contract test checks that it contains
executable create/drop statements for the principal Payload tables and that
the current collection, snapshot, generated schema and generated Payload types
agree on the auction-status names.

The generated `20260921_150428_reconcile_global_media_governance` migration
and snapshot reconcile the later shared governance fields on Site Settings and
Navigation, and add Media drafts/versions plus source, owner, verification,
review and approval provenance. `pnpm exec payload generate:db-schema` and
`pnpm payload generate:types` regenerated the checked-in schema and types from
the same configuration; the migration contract test checks the resulting
global/media identifiers in all three artifacts.

Source reconciliation also verifies that the CMS's business auction field is
`auctionStatus` while Payload's draft field remains `_status`. The migration,
JSON snapshot, generated database schema, generated Payload types, fixtures and
public adapter use those names consistently. This avoids a PostgreSQL enum-name
collision when drafts are enabled; it is not database execution evidence.

This is not a claim that the migration has run. A blank PostgreSQL database was
not available in this workspace, so the following release gate is pending:

```sh
pnpm payload:migrate
# record migration status, seed twice, and prove rollback on a disposable DB
```

## Remaining external gates

- Blank PostgreSQL migration, seed, content-check and rollback rehearsal.
- A browser-capable environment for Playwright and mobile performance checks.
- Production secret-manager configuration and object-storage write/read smoke
  test using a non-production bucket.

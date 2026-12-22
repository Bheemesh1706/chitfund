# Sri Devi Karumari Amman Chit Funds website

Bilingual public website for Sri Devi Karumari Amman Chit Funds Pvt Ltd, implemented with Next.js, Payload CMS, PostgreSQL and shadcn/ui.

## Delivery status

Work is delivered phase by phase. Each accepted phase is developed on a dedicated branch and merged into `base`.

- Product artifacts: `docs/product/chit-fund-public-website/`
- Decision log: `docs/decisions/decision-log.md`
- Build and run commands: added during the implementation phase

The public website covers company information, chit education, approved plan information, public auction information, branch details, FAQs and enquiries. Login, KYC, payments, subscriber records and bidding are outside this website phase.

## Local development and preview

Use Node `22.23.5` (22 LTS, see `.nvmrc`) and pnpm `9.15.9` for the verified local toolchain. `package.json` engines require Node `>=22.23.5 <23`; these exact versions were used for the checks below.

```sh
cp .env.example .env
docker compose up -d postgres
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://127.0.0.1:3000/en` for English, `http://127.0.0.1:3000/ta` for the Tamil review state, and `http://127.0.0.1:3000/admin` for Payload Admin. Local/preview records are deliberately labelled mock content; the enquiry form writes only to the protected preview sink and does not contact a real person. `SITE_URL` (default `https://chits.fund`) sets the public origin used for metadata and the sitemap.

When PostgreSQL is available, `pnpm seed` creates the same deliberately marked
mock records in Payload. Local/preview public readers can display only fixtures
that are `isMock:true`, `publicationTarget:preview` and
`approvedForPreview:true`; production readers cannot query them.

## Checks

```sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm exec playwright test
```

`pnpm build` explicitly uses Next's webpack builder. This project imports Payload Admin's SCSS; webpack completed the optimized production build, while Turbopack could not create its helper process in the restricted verification environment. Review the build output for the server-rendered public routes and keep client boundaries limited to the mobile menu, FAQ search and enquiry form.

The following database-dependent commands require PostgreSQL and a configured `.env`:

```sh
pnpm payload:migrate
pnpm seed
pnpm content-check
```

The source-level verification record, including the unexecuted migration and
rollback gates, is in `docs/product/chit-fund-public-website/backend-verification.md`.

Run `pnpm seed` only in `APP_ENV=local` or `APP_ENV=preview`; it is intentionally rejected in production before Payload connects. `pnpm content-check` validates stored records, so its unit tests do not replace a database-backed release check. A real release additionally requires a blank-DB migration rehearsal/rollback, approved non-mock English and Tamil content, verified legal/contact/ownership evidence, configured production media storage, and a separately approved production enquiry design.

Payload is integrated with the Next.js application: its admin route is `/admin` and REST API route is `/api`. Local/preview filesystem media lives under the ignored `.local/media` boundary. Production initializes Payload's S3 adapter only when all declared object-storage values are supplied through the deployment secret manager; an object-storage smoke test remains a release gate.

## Enquiry retention (production operations)

Enquiries are stored encrypted in the `enquiry-sink` collection and readable only by administrators in Payload Admin. Nothing is sent by email or WhatsApp. Each enquiry is deleted 6 months after it is created (D-058).

- Primary job: run `pnpm enquiries:purge` at least daily from the host's scheduler (cron, a Kubernetes CronJob or the hosting platform's cron) with the production environment. It prints `{"event":"enquiry_purge_completed","deleted":N,...}` and exits non-zero if any expired record could not be deleted; alert on a non-zero exit.
- Backstop: the running app also purges expired records at most every 10 minutes per process, after a stored enquiry and when an administrator opens the enquiries list. This is not a substitute for the scheduled job.
- Production needs `ENQUIRY_ENCRYPTION_KEY`, `ENQUIRY_FINGERPRINT_SECRET` and a host that overwrites the client-IP header the per-IP rate limit trusts (`X-Forwarded-For` by default, `X-Real-IP` with `CLIENT_IP_HEADER=x-real-ip`).
- Hosting is Railway (D-091): [docs/deployment/railway.md](docs/deployment/railway.md).
- Full production checklist (environment variables and secrets, migrate, first administrator, edge header, purge scheduling examples): [docs/deployment/production-setup.md](docs/deployment/production-setup.md).

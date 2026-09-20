# Sri Karumari Amman Chit Funds website

Bilingual public website for Sri Karumari Amman Chit Funds Pvt Ltd, implemented with Next.js, Payload CMS, PostgreSQL and shadcn/ui.

## Delivery status

Work is delivered phase by phase. Each accepted phase is developed on a dedicated branch and merged into `base`.

- Product artifacts: `docs/product/chit-fund-public-website/`
- Decision log: `docs/decisions/decision-log.md`
- Build and run commands: added during the implementation phase

The public website covers company information, chit education, approved plan information, public auction information, branch details, FAQs and enquiries. Login, KYC, payments, subscriber records and bidding are outside this website phase.

## Local development

1. Use Node 20.9 or newer and pnpm 7.25 or newer.
2. Copy `.env.example` to `.env` and replace the local development secret.
3. Start PostgreSQL with `docker compose up -d postgres`.
4. Run `pnpm install`, then `pnpm dev`.

Useful checks are `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build`.

Payload is integrated with the Next.js application: its admin route is `/admin` and REST API route is `/api`. The initial migration is checked in, but must be generated/rehearsed against a blank PostgreSQL service before it is applied. Local filesystem media lives under the ignored `.local/media` boundary; production object storage is intentionally a later, explicitly configured release gate.

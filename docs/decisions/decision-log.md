# Implementation decision log

This is the durable record of material decisions made while building the website. Append a new row when a choice affects architecture, data safety, user experience, operations or future development. Do not rewrite past decisions; supersede them with a new entry.

| ID | Date | Status | Decision | Reason and consequence |
| --- | --- | --- | --- | --- |
| D-001 | 2026-09-19 | Accepted | Build in `/Users/bheemesh/Documents/chit-fund-website` with `base` as the integration branch. Develop each phase on a separate `phase/*` branch and merge only after its acceptance gate. | Requested delivery model; keeps phase history and rollback points explicit. |
| D-002 | 2026-09-19 | Accepted | Use Next.js App Router, Payload CMS in the same application, PostgreSQL and production object storage. | Matches the approved website plan and supports server rendering, editorial workflows and structured auction data. |
| D-003 | 2026-09-19 | Accepted | Use locale-prefixed separate routes for English and Tamil. | Each navigation destination remains a real page with independent metadata and shareable URLs. |
| D-004 | 2026-09-19 | Accepted | Use shadcn/ui selectively; keep content and auction lists server-rendered and isolate client-side components. | Preserves a consistent component system without unnecessarily increasing browser JavaScript. |
| D-005 | 2026-09-19 | Accepted | Seed unmistakable mock content for local/preview verification, require `isMock` and stable seed keys, and block mock or unresolved placeholders from production. | Enables complete route and workflow testing without inventing public business or legal claims. |
| D-006 | 2026-09-19 | Accepted | Reserve login, KYC, payments, personalised subscriber records and auction bidding for a later mobile application and transactional backend. | Keeps the public website informational and avoids prematurely introducing high-risk financial workflows. |
| D-007 | 2026-09-19 | Accepted | Implement five explicit legal page types—privacy, terms, grievance, accessibility and regulatory disclosures—giving 16 distinct routes per locale and 32 route/locale combinations. | Makes required legal and transparency destinations independently addressable and testable. |
| D-008 | 2026-09-19 | Accepted | Disable English fallback for regulated Tamil content; keep legal approval and publication as separate workflow actions; require named production accounts with MFA before launch. | Prevents silent mistranslation, prevents approval from accidentally publishing, and strengthens privileged CMS access. |
| D-009 | 2026-09-19 | Accepted | Preview enquiries use a local protected sink with optional budget, locality and message fields; no preview submission contacts a real person or claims delivery. | Allows full form verification without accidental external communication or unnecessary required personal data. |

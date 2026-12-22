# Production setup (host-agnostic)

PURPOSE: Checklist for running the site in production on any host. The steps here assume no particular host.
HOSTING: Railway, Singapore (D-091); step-by-step guide in [railway.md](railway.md).
STATUS: Not rehearsed on a real host. Blank-database migration and object-storage smoke passed in the Phase 13 rehearsal; the Lighthouse and axe audit of a production-mode build ran in Phase 14 (`docs/deployment/launch-readiness.md`). Public launch also needs approved content (all seeded records are `isMock` preview and are never shown in production).

## 1. Environment variables

Set these in the host's secret manager, never in git. The app refuses to start in production without the required ones.

| Variable | Required | Value |
| --- | --- | --- |
| `APP_ENV` | yes | `production` |
| `MOCK_SEED_ENABLED` | yes | `false` (`pnpm seed` is blocked in production) |
| `SITE_URL` | yes | `https://chits.fund` |
| `DATABASE_URL` | yes | PostgreSQL URL; TLS on; least-privilege user |
| `PAYLOAD_SECRET` | yes | `openssl rand -hex 32` |
| `ENQUIRY_ENCRYPTION_KEY` | yes | `openssl rand -base64 32` (exactly 32 bytes) |
| `ENQUIRY_ENCRYPTION_KEY_ID` | no | defaults to `production-v1` |
| `ENQUIRY_FINGERPRINT_SECRET` | yes | `openssl rand -hex 32` (hashes client IPs for the rate limit) |
| `OBJECT_STORAGE_BUCKET`, `_REGION`, `_ACCESS_KEY_ID`, `_SECRET_ACCESS_KEY` | yes | S3-compatible bucket for media |
| `OBJECT_STORAGE_ENDPOINT`, `_FORCE_PATH_STYLE` | no | only for non-AWS S3 providers |
| `CLIENT_IP_HEADER` | no | header the rate limit reads the client IP from: `x-forwarded-for` (default) or `x-real-ip` (section 4) |
| `ENQUIRY_STORAGE_ENABLED` | no | defaults to `true`; `false` makes the form return "unavailable" |
| `SITE_INDEXING_ENABLED` | no | search-engine indexing switch, default off. Only the exact value `true` turns it on; set it on the production host on launch day (section 6) and never on preview or staging hosts |

- Back up `ENQUIRY_ENCRYPTION_KEY` in the secret manager. Losing it makes stored enquiries unreadable.
- Only one key is supported. Changing the key or key ID makes existing enquiries show "cannot decrypt" in admin until they are purged (at most 6 months). Do not rotate casually.
- Build-time: the app config parses these variables when imported, so expect `pnpm build` to need the same production values.

## 2. Deploy and migrate

- [ ] Node 22.23.x LTS (`.nvmrc`; `engines` is `>=22.23.5 <23`), pnpm 9.15.9 (Corepack). `pnpm install --frozen-lockfile`, then `pnpm build`.
- [ ] Take a database backup, then `pnpm payload:migrate` (see D-017). It exits non-zero unless every migration is recorded as run; it replaces the stock `payload migrate` CLI, which exited 0 without doing anything about one run in three on Node 20.19 (launch rehearsal, Phase 13; Node 22 is now required).
- [ ] Start with `pnpm exec next start -p 3000` behind a TLS-terminating proxy (section 4). Do not pass `-H <address>`: with a non-default bind, `next start` breaks the proxy's rewrite for an unknown first path segment (`/xx/about` stops returning 404 through the not-found page). Use the default bind and restrict reachability with the host firewall, a container network or the proxy instead.
- [ ] Smoke test `/en`, `/ta`, `/en/contact`, and `/admin`.

## 3. First administrator and P Balamurugan's account

The first account is created from the admin screen when the users table is empty; it receives only the default `content_editor` role, so it must be promoted once in SQL.

- [ ] Open `https://chits.fund/admin` and register the first user with that person's own named email (no shared mailbox).
- [ ] Promote it (replace the email):
  ```sql
  INSERT INTO users_roles ("order", parent_id, value)
  SELECT COALESCE((SELECT MAX("order") FROM users_roles WHERE parent_id = u.id), 0) + 1, u.id, 'administrator'
  FROM users u WHERE u.email = 'first.admin@example.com'
    AND NOT EXISTS (SELECT 1 FROM users_roles r WHERE r.parent_id = u.id AND r.value = 'administrator');
  ```
- [ ] Sign in again. In Admin, Users, create P Balamurugan's account with his own email and the single role `administrator` (owner decision 2026-11-21: full Administrator, no new role). Administrators are the only role that can read enquiries.
- [ ] MFA: the app does not enforce MFA; `mfaConfigured` is only a record flag. Put `/admin` behind MFA at the edge or identity layer (for example Cloudflare Access, an SSO proxy or a VPN), then tick `mfaConfigured` on each account. Required before launch by D-008.
- [ ] Use separate named accounts; never share the administrator login.

## 4. Client IP header (rate limit)

By default the per-IP enquiry limit uses the first `X-Forwarded-For` value. If a client can send its own header and the edge only appends to it, one person can dodge or frame others. The edge must overwrite it with the real client IP and the app must not be reachable except through that edge.

- Railway: set `CLIENT_IP_HEADER=x-real-ip`. Railway [documents `X-Real-IP`](https://docs.railway.com/networking/public-networking/specs-and-limits) as the client's IP and says nothing official about `X-Forwarded-For`. The limit then ignores `X-Forwarded-For`. Verify with the check in `railway.md` step 6, which stands in for the log check below.
- nginx (direct to clients): `proxy_set_header X-Forwarded-For $remote_addr;` (overwrite, not `$proxy_add_x_forwarded_for`).
- nginx behind Cloudflare: allow only Cloudflare's published ranges, then
  `set_real_ip_from <each Cloudflare range>; real_ip_header CF-Connecting-IP;` and `proxy_set_header X-Forwarded-For $remote_addr;`. Alternatively a Cloudflare Transform Rule (modify request header) that sets `X-Forwarded-For` to the connecting IP.
- Vercel: the platform sets `x-forwarded-for` to the client IP and does not forward a client-supplied value (confirm in current Vercel docs).
- [ ] Verify on the chosen host: send a request with a forged `X-Forwarded-For: 203.0.113.9` and confirm the app or proxy log shows the real IP first.

## 5. Daily enquiry purge (6-month retention, D-058)

Run `pnpm enquiries:purge` at least once a day with the production environment. It prints `{"event":"enquiry_purge_completed","deleted":N,...}` and exits non-zero if any expired record could not be deleted. The app also purges as a backstop (at most every 10 minutes per process, after a stored enquiry and when an administrator opens the list); that is not a substitute.

- [ ] cron (VM): `15 3 * * * cd /srv/chit && set -a && . ./.env.production && set +a && pnpm enquiries:purge || curl -fsS https://alerts.example.com/purge-failed`
- [ ] Kubernetes:
  ```yaml
  apiVersion: batch/v1
  kind: CronJob
  metadata: { name: enquiry-purge }
  spec:
    schedule: "15 21 * * *"   # 02:45 IST; cluster time is UTC
    concurrencyPolicy: Forbid
    jobTemplate:
      spec:
        backoffLimit: 2
        template:
          spec:
            restartPolicy: Never
            containers:
              - name: purge
                image: <app image>
                command: ["pnpm", "enquiries:purge"]
                envFrom: [{ secretRef: { name: chit-production-env } }]
  ```
- [ ] Vercel: Vercel Cron only calls HTTP routes and cannot run this command, and no purge route exists. Run the same command from a scheduled GitHub Actions workflow (`schedule: cron`, `pnpm enquiries:purge` with the secrets above, database reachable from the runner), or ask for a protected purge route to be added. Until one is in place, only the request-time backstop runs.
- [ ] Alert on every non-zero exit and on a missing daily run (for example a dead-man's-switch check such as healthchecks.io).
- [ ] After setup, check once with `deleted` in the log and by opening Admin, Enquiry sink: nothing older than 6 months should be listed.

## 6. Launch day: turn indexing on

Until this step every public page sends `<meta name="robots" content="noindex, nofollow">` and `/robots.txt` is `User-agent: *` / `Disallow: /` with no sitemap (D-069).

- [ ] Only after approved content is live (O4, C4 in `launch-readiness.md`) and the content check passes: set `SITE_INDEXING_ENABLED=true` in the production host's secret manager or environment, then restart the app. The value is read at process start; the exact string `true` is required (`TRUE`, `1` and `yes` leave indexing off).
- [ ] Check `curl -s https://chits.fund/en | grep -i 'name="robots"'` prints nothing, and `curl -s https://chits.fund/robots.txt` shows `Allow: /` and `Sitemap: https://chits.fund/sitemap.xml`.
- [ ] Open `/sitemap.xml`: every URL is absolute on `SITE_URL`, each `lastmod` is a real record date, and no page that shows "not available yet" is listed (Tamil legal pages and any pending legal document are omitted; they appear once approved).
- [ ] Submit the sitemap in Google Search Console and Bing Webmaster Tools.
- [ ] To take the site out of search again, unset the variable and restart; pages return to `noindex` and `Disallow: /`.
- [ ] Update the legal dates to the launch date (the privacy, terms and regulatory dates are 27 November 2026, D-080; the accessibility date is 28 November 2026, D-084): the privacy notice "Last updated", the terms "Last updated" and the regulatory disclosures "Date of last review", and the accessibility statement "Last updated". The first three come from `LAST_UPDATED_EN` and `LAST_UPDATED_TA` and the accessibility one from `ACCESSIBILITY_UPDATED_EN` and `ACCESSIBILITY_UPDATED_TA`, all in `src/seed/legal-drafts.ts` (change all four constants, reseed a preview database, and enter the same dates on the production records); on production records edit the four lines in the CMS. Check `/en/legal/privacy`, `/en/legal/terms`, `/en/legal/accessibility` and `/en/legal/regulatory-disclosures` and their Tamil pages show the launch date once they are published.

## 7. Caching (D-075)

- Cached for 300 s and refreshed at once on a CMS publish: `/{locale}/about`, `how-chits-work`, `why-us`, `branch` and `legal/{kind}`. The first request after a start or deploy renders the page; nothing is rendered at build time, so `pnpm build` needs no database for these pages.
- Rendered on every request (revalidated, never shared): `/{locale}` (home), `plans`, `faqs`, `contact`, `auctions`, `auctions/current`, `auctions/upcoming`. They send `Cache-Control: private, no-cache, max-age=0, must-revalidate`. Auction pages and the home auction preview follow the real clock; do not put a time-based cache in front of them.
- `/admin`, `/api`, the enquiry endpoint, `/robots.txt` and `/sitemap.xml` stay dynamic.
- The page cache lives in each instance (memory and `.next/cache`). A publish refreshes the instance that handled it. With more than one instance, either run one instance, or accept up to 300 s before the others show the change, or add a shared Next cache handler (not set up). A new build starts with an empty cache.
- CDN: the cached pages send `s-maxage=300, stale-while-revalidate=31535700`. A CDN that honours it serves a published change up to 300 s late unless purged on publish; set the CDN to ignore these headers or purge by path if edits must show immediately. Never cache the pages in the "every request" list above at the CDN.
- Checks on the real host: `curl -sI https://chits.fund/en/about` shows `s-maxage=300`; `curl -sI https://chits.fund/en/plans` shows `no-cache` and no `no-store`; publish an edit to the About page and reload it.

## 8. Chit sanction switch (D-081)

The company's application for sanction under the Chit Funds Act, 1982 is pending. One owner-controlled setting decides whether the public site may invite people to join a group: the checkbox **Chit sanction granted** (`chitSanctionGranted`) on the Site settings global in `/admin`. It is **off** by default (migration `20261127_000000_chit_sanction_switch`; run `pnpm payload:migrate` on every database).

- Off (the default, and the only state until sanction is granted): the Plans page has no open-groups block, no "seats available" or "call to join" label and no Call link; the ₹1 lakh, ₹3 lakh and ₹20 lakh plans read as examples; the Plans intro and two FAQ answers say the plans are examples and the application is pending. The groups' status and start month stay in the database.
- On: exactly the previous behaviour (open groups, "Seats available — call to join" for groups with that status, the December 2026 wording).
- Only a published, publisher-approved Site settings record with the box ticked turns it on (in preview, the approved preview record). Anything else counts as off.
- [ ] Turn it on only after the owner confirms in writing that sanction is granted and the following are updated: the regulatory disclosures (sanction number, date, per-group sanction; the "application is pending" lines), the terms sentence about joining after sanction, and the FAQ and plan wording the owner wants. The switch changes only the readers; it does not edit those texts.
- [ ] After turning it on, open `/en/plans`, `/ta/plans`, `/en/faqs` and `/en` and check the open groups and wording; after turning it off again, check they are gone. Plans, FAQs and the home page are rendered per request; the cached pages are refreshed when the global is published (section 7).
- The wording used while it is off is in `src/server/sanction-gate.ts` (Tamil unreviewed; see the evidence ledger).

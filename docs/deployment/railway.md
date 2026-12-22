# Hosting on Railway (Singapore)

This is the owner's setup guide for running the site on Railway (decision D-091). It follows Railway's [Payload CMS guide](https://railway.com/guides/payload-cms), adjusted for this site. Copy commands as written.

**Before public launch:** Railway has no India region, so data is stored in Singapore. The privacy notice still says data is stored in India. That sentence must be changed first (`launch-readiness.md` H5).

**Status:** written from Railway's documentation (checked 2026-12-22) and the code. Not yet rehearsed on a real Railway account. Dashboard labels may differ slightly.

"PS" below means [production-setup.md](production-setup.md).

## What you will end up with

| Part | What it is |
| --- | --- |
| `web` | The website and admin panel |
| `Postgres` | The database |
| `media` | A storage bucket for uploaded images |
| `purge` | A daily job that deletes enquiries older than 6 months |

Railway's Payload template also runs a `payload-jobs` worker. This site has no background jobs, so do not create one.

## Setup

### 1. Account and plan

- [ ] Sign up at [railway.com](https://railway.com) and turn on two-factor login.
- [ ] Choose the **Pro plan: $20 per month**, which includes $20 of usage ([pricing](https://railway.com/pricing)). Use it for the live site: Postgres on Pro starts with daily, weekly and monthly backups switched on. On other plans it starts with no backup schedule ([backups](https://docs.railway.com/volumes/backups)).
- [ ] Under usage settings, set a spending alert.

### 2. Your computer

- [ ] Install the [Railway CLI](https://docs.railway.com/cli), then run `railway login`.
- [ ] Install the Postgres client `psql` (on a Mac: `brew install libpq`, then follow the message about your PATH).

### 3. Project and database

- [ ] In the dashboard, create a new **empty project**.
- [ ] Click **+ New**, **Database**, **PostgreSQL**. Keep the name `Postgres`.
- [ ] In the Postgres service **Settings**, set the region to **Southeast Asia (Singapore)**. Do this now, before there is any data.

### 4. Media bucket

- [ ] Click **Create**, **Bucket**. Name it `media`.
- [ ] Choose **Singapore** if offered, otherwise the nearest Asia region, and write down which you chose. A bucket's region **cannot be changed later**. If no Asia region is offered, stop and tell the developer: it affects the privacy notice.

Buckets are private, which is what this site needs.

### 5. The `web` service

- [ ] Click **+ New**, **Empty Service**. Name it `web`.
- [ ] Make three secrets on your computer and save all three in your password manager:

```bash
openssl rand -hex 32      # PAYLOAD_SECRET
openssl rand -hex 32      # ENQUIRY_FINGERPRINT_SECRET
openssl rand -base64 32   # ENQUIRY_ENCRYPTION_KEY
```

Losing `ENQUIRY_ENCRYPTION_KEY` makes stored enquiries unreadable.

- [ ] In `web`, **Variables**, **Raw Editor**, paste this and fill in the three secrets and your domain:

```text
APP_ENV=production
MOCK_SEED_ENABLED=false
SITE_URL=https://chits.fund
CLIENT_IP_HEADER=x-real-ip
DATABASE_URL=${{Postgres.DATABASE_URL}}
PAYLOAD_SECRET=
ENQUIRY_FINGERPRINT_SECRET=
ENQUIRY_ENCRYPTION_KEY=
OBJECT_STORAGE_BUCKET=${{media.BUCKET}}
OBJECT_STORAGE_REGION=${{media.REGION}}
OBJECT_STORAGE_ENDPOINT=${{media.ENDPOINT}}
OBJECT_STORAGE_ACCESS_KEY_ID=${{media.ACCESS_KEY_ID}}
OBJECT_STORAGE_SECRET_ACCESS_KEY=${{media.SECRET_ACCESS_KEY}}
OBJECT_STORAGE_FORCE_PATH_STYLE=false
```

`${{...}}` copies a value from another service, so you never type database or bucket passwords. If the bucket's **Credentials** tab says it uses path-style addresses, set the last line to `true`.

| Variable | Read in | Meaning |
| --- | --- | --- |
| `APP_ENV`, `MOCK_SEED_ENABLED` | `src/server/env.ts` | Production mode; no sample data |
| `SITE_URL` | `src/server/env.ts` | The public address |
| `CLIENT_IP_HEADER` | `src/server/env.ts`, used by `src/server/client-identity.ts` | Where the visitor's IP address comes from, for the enquiry limit |
| `DATABASE_URL` | `src/server/env.ts`, `src/payload.config.ts` | Database connection |
| `PAYLOAD_SECRET` | `src/server/env.ts`, `src/payload.config.ts` | Signs admin logins |
| `ENQUIRY_FINGERPRINT_SECRET`, `ENQUIRY_ENCRYPTION_KEY` | `src/server/env.ts` | Protect stored enquiries |
| `OBJECT_STORAGE_*` | `src/server/env.ts`, `src/payload.config.ts` | Media bucket |

Leave `ENQUIRY_ENCRYPTION_KEY_ID`, `ENQUIRY_STORAGE_ENABLED` and `SITE_INDEXING_ENABLED` unset. `SITE_INDEXING_ENABLED` is for launch day (PS section 6). Railway sets `PORT` itself. Meanings and rules: PS section 1.

- [ ] In `web`, **Settings**:

| Setting | Value |
| --- | --- |
| Region | Southeast Asia (Singapore), one replica |
| Build command, start command | Leave empty (Railway runs `pnpm build` and `pnpm start`) |
| Pre-deploy command | `pnpm payload:migrate` |
| Healthcheck path | `/en` |

These are set in the dashboard because new Railway services cannot use a `railway.json` file ([config as code](https://docs.railway.com/config-as-code)).

- [ ] Deploy from the project folder. There is no git remote, so this uploads the files on your computer:

```bash
cd /path/to/chit-fund-website
git branch --show-current     # check this is the version you mean to publish
git status --short            # should print nothing
railway link                  # choose the project
railway up --service web
```

`railway up` skips everything listed in `.gitignore`, so your local `.env` is not uploaded.

- [ ] In the build log, check Node is 22 and pnpm is 9.15.9. The deploy log must show `migrations_applied` before the site starts.

A failed build, migration or healthcheck does not replace the version already running.

### 6. Domain and HTTPS

- [ ] In `web`, **Settings**, **Networking**, add the custom domain `chits.fund`.
- [ ] At your DNS provider, add **both** records Railway shows (`CNAME` and `TXT`). If the provider refuses a `CNAME` on the bare domain, look for its "ALIAS" or "CNAME flattening" option.
- [ ] Wait for the certificate (issued and renewed automatically). Open `/en`, `/ta`, `/en/contact` and `/admin`.
- [ ] **Check the enquiry limit cannot be dodged.** Run this once. Five requests should print `201` and the sixth `429`:

```bash
for n in 1 2 3 4 5 6; do
  curl -s -o /dev/null -w '%{http_code}\n' https://chits.fund/api/enquiries \
    -H 'Content-Type: application/json' -H "Idempotency-Key: $(uuidgen)" \
    -H "X-Real-IP: 203.0.113.$n" -H "X-Forwarded-For: 198.51.100.$n" \
    -d "{\"name\":\"Limit test\",\"contactNumber\":\"9000000000\",\"contactPreference\":\"phone\",\"preferredLanguage\":\"en\",\"purpose\":\"general\",\"consent\":true,\"consentVersion\":\"limit-test\",\"submittedAt\":$(( ($(date +%s) - 5) * 1000 ))}"
done
```

If all six print `201`, do not launch; tell the developer. Delete the test enquiries in Admin afterwards.

### 7. First administrator

- [ ] Open `https://chits.fund/admin` and register the first user.
- [ ] Open the database console and run the SQL from **PS section 3**:

```bash
railway connect Postgres
```

If it cannot connect because the database has no public address, add a TCP Proxy in the Postgres service's networking settings, run the command, then remove the proxy.

- [ ] Finish the rest of PS section 3 (P Balamurugan's account and MFA). Railway has no built-in login wall for `/admin`. If you plan to use Cloudflare for MFA, ask the developer first: it changes how the visitor's IP address arrives.

### 8. Daily enquiry purge (`purge`)

- [ ] Create another **Empty Service** named `purge`, region Singapore.
- [ ] Paste these variables:

```text
APP_ENV=production
MOCK_SEED_ENABLED=false
DATABASE_URL=${{Postgres.DATABASE_URL}}
PAYLOAD_SECRET=${{web.PAYLOAD_SECRET}}
ENQUIRY_FINGERPRINT_SECRET=${{web.ENQUIRY_FINGERPRINT_SECRET}}
ENQUIRY_ENCRYPTION_KEY=${{web.ENQUIRY_ENCRYPTION_KEY}}
OBJECT_STORAGE_BUCKET=${{web.OBJECT_STORAGE_BUCKET}}
OBJECT_STORAGE_REGION=${{web.OBJECT_STORAGE_REGION}}
OBJECT_STORAGE_ENDPOINT=${{web.OBJECT_STORAGE_ENDPOINT}}
OBJECT_STORAGE_ACCESS_KEY_ID=${{web.OBJECT_STORAGE_ACCESS_KEY_ID}}
OBJECT_STORAGE_SECRET_ACCESS_KEY=${{web.OBJECT_STORAGE_SECRET_ACCESS_KEY}}
OBJECT_STORAGE_FORCE_PATH_STYLE=${{web.OBJECT_STORAGE_FORCE_PATH_STYLE}}
```

- [ ] In **Settings**: start command `pnpm enquiries:purge`, cron schedule `45 21 * * *`, restart policy **Never**. No domain, healthcheck or pre-deploy command. Times are UTC, so this is 03:15 IST ([cron jobs](https://docs.railway.com/cron-jobs)).
- [ ] Deploy it: `railway up --service purge`.
- [ ] The next morning, check the `purge` logs show `enquiry_purge_completed`. Check again every week, or ask the developer to set up a missed-run alert (PS section 5).

### 9. Backups

- [ ] In the Postgres service, **Backups** tab, check that daily, weekly and monthly schedules are on. Daily copies are kept 6 days, weekly 27 days, monthly 89 days.
- [ ] Create one manual backup.
- [ ] Practise a restore once before launch (below).

**Uploaded images are not covered by database backups.** Keep your own copy of every image you upload.

## Ongoing

### Deploy an update

1. Postgres, **Backups**: create a manual backup (up to 10 are kept, so delete old ones).
2. From the project folder:

```bash
git branch --show-current
git status --short
railway up --service web
railway up --service purge    # after web has succeeded
```

3. Check the deploy log, then open `/en`, `/ta`, `/en/contact` and `/admin`.

### Restore the database

1. Postgres, **Backups**: find the backup by its date and choose **Restore** ([backups](https://docs.railway.com/volumes/backups)). A backup can only be restored in the same project and environment.
2. Follow the on-screen steps. If Railway creates a new database service, change `DATABASE_URL` in `web` and `purge` to point at it.
3. Redeploy `web`, then check the pages and sign in to Admin.

Enquiries received after the backup are lost. Restoring can also bring back enquiries already deleted, so check the next `purge` run succeeds.

### Later steps

- Launch day indexing and legal dates: PS section 6.
- Chit sanction switch: PS section 8.
- Caching (keep `web` at one replica): PS section 7.

## Costs

Estimate for a small, low-traffic site. Rates are from [Railway pricing](https://railway.com/pricing). The usage amounts are assumptions, not measurements.

| Item | Rate | Assumed use | Per month |
| --- | --- | --- | --- |
| Memory (`web` and `Postgres`) | about $10 per GB | 0.75 GB average | $7.50 |
| CPU | about $20 per vCPU | 0.1 vCPU average | $2.00 |
| Database disk | about $0.15 per GB | 2 GB, plus backups at the same rate | $0.60 |
| Network out from the site | $0.05 per GB | 10 GB | $0.50 |
| Media bucket | $0.015 per GB, traffic free | 2 GB | $0.03 |
| `purge` job and builds | usage rates | a few minutes a day | under $0.50 |
| **Usage** | | | **about $11** |
| **Bill on Pro** | $20 minimum, covers $20 of usage | | **$20** |

Tax and currency conversion are extra, as is the domain name. If usage goes above $20, you pay the difference. Check the Usage page after the first week.

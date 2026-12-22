# Hosting on AWS Lightsail, Mumbai (one server, Postgres on the same server)

PURPOSE: Step-by-step guide for the owner (decision D-090) to run the site on one AWS Lightsail server in Mumbai. Plain English; copy each command as written.
STATUS: Written from AWS documentation (checked 2026-12-22) and the repo. Not yet rehearsed on a real AWS account. Placeholders: `chits.example.com` is your domain, `<ip>` is the server's static IP.

Helper files are in `deploy/server/`. Settings reference: `docs/deployment/production-setup.md` (PS). Do not copy sections 6 (launch-day dates) and 8 (sanction switch) from PS; follow them there when the time comes.

## What you will end up with

- One Ubuntu 24.04 server in Mumbai (`ap-south-1`): the $12 per month plan with 2 GB memory, 2 vCPUs, 60 GB disk. Normal x86 (no arm64 concerns).
- Postgres 16 on that server, reachable only from the server itself.
- The site run by systemd (restarts itself), with Caddy in front giving automatic HTTPS.
- Two private Lightsail buckets in Mumbai: `chit-media` (uploads) and `chit-backups` (nightly database backups, kept 14 days).
- A daily job that deletes enquiries older than 6 months.

## Monthly cost

Prices are in US dollars, excluding GST, from the Lightsail pricing page (https://aws.amazon.com/lightsail/pricing/).

| Item | Per month | Note |
| --- | --- | --- |
| Server, 2 GB plan (2 vCPUs, 60 GB disk, 3 TB transfer) | $12 | Mumbai gets half the transfer, so 1.5 TB. Plenty for this site. |
| Static IP | $0 | Free while attached to the server. Costs money if left unattached. |
| Bucket `chit-media`, smallest plan (5 GB, 25 GB transfer) | $1 | Plans: $1 (5 GB), $3 (100 GB), $5 (250 GB). |
| Bucket `chit-backups`, smallest plan | $1 | |
| **Total** | **$14** | Plus GST. |
| Optional automatic snapshots | about $3 to $21 | See section 6. Not in the total. |

## 1. Account

- [ ] Sign up at aws.amazon.com. A card is needed. This first login is the **root user**.
- [ ] Turn on MFA for the root user (top right, your account name, Security credentials, Multi-factor authentication).
- [ ] Do not use the root user for daily work. Simplest safe route: after setup, log in to the Lightsail console only when needed, keep the root password and MFA in your password manager, and never create root access keys. Creating an IAM user (IAM, Users) for daily login is optional; if you do, give it the `AmazonLightsailFullAccess` policy and turn on MFA for it too.
- [ ] Set a billing alert: Billing and Cost Management, Budgets, Create budget, "Monthly cost budget" template. Amount `$20`, your email as recipient. Any surprise charge is then flagged. (https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-create.html)

## 2. Server and network

- [ ] Open the Lightsail console (lightsail.aws.amazon.com), Instances, Create instance.
- [ ] Change the Region to **Asia Pacific (Mumbai) ap-south-1**. Pick any zone (for example `ap-south-1a`). The privacy notice promises data stays in India (D-080), so never pick another region.
- [ ] Platform: Linux/Unix. Blueprint: Operating System only, **Ubuntu 24.04 LTS**.
- [ ] SSH key: use the default Lightsail key for the region, or upload your own public key. If you use the default, download the `.pem` file and keep it safe: `chmod 400 LightsailDefaultKey-ap-south-1.pem`.
- [ ] Plan: the **$12 per month** one (2 GB memory, 2 vCPUs, 60 GB SSD). Choose the plan with a public IPv4 address. Name the server `chit-site`. Create it.
- [ ] Networking tab, Create static IP, attach it to `chit-site`. Do this before pointing DNS, because a plain public IP changes whenever the server is stopped. Point your domain's DNS **A record** (`chits.example.com`) at the static IP.
- [ ] Firewall: instance, Networking tab, IPv4 Firewall. Ubuntu instances start with SSH (22) and HTTP (80) open. **Add HTTPS, TCP 443.** Keep only 22, 80 and 443; do not add 3000 or 5432. Do the same on the IPv6 Firewall list. Optional: limit SSH to your own IP address (edit the SSH rule); the browser SSH button in the console then stops working for other addresses.
- [ ] Log in: `ssh -i LightsailDefaultKey-ap-south-1.pem ubuntu@<ip>` (or with your own key, `ssh ubuntu@<ip>`).
- [ ] The server runs UTC. Times in this guide are UTC.

### Swap file (needed so the build fits in 2 GB of memory)

`next build` can use more than 2 GB. Add 2 GB of swap now, before building:

```bash
sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile
sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
free -h     # Swap line must show 2.0Gi
```

## 3. Software

### 3.1 Postgres 16 (local only)

```bash
sudo apt-get update && sudo apt-get install -y postgresql postgresql-client
psql --version                       # must say 16.x
sudo -u postgres psql -c "SHOW listen_addresses;"   # must say localhost
DBPASS=$(openssl rand -hex 24); echo "$DBPASS"      # write this down; used below
sudo -u postgres psql -c "CREATE ROLE payload LOGIN PASSWORD '$DBPASS';"
sudo -u postgres psql -c "CREATE DATABASE chit_fund_website OWNER payload;"
```

Ubuntu's default listens on localhost only; do not change `listen_addresses`, and keep 5432 closed in the Lightsail firewall. Check: `ss -ltn | grep 5432` shows only `127.0.0.1` and `[::1]`.

### 3.2 Node 22, pnpm and the AWS command line

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs git unzip build-essential rsync
node -v        # must be v22.23.5 or newer 22.x (package.json engines)
sudo corepack enable
sudo useradd --system --create-home --home-dir /srv/chit --shell /bin/bash chit
sudo -u chit corepack prepare pnpm@9.15.9 --activate
sudo -u chit pnpm -v    # 9.15.9
# AWS command line (used by the backup script), official installer:
curl -fsSL https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip -o /tmp/awscliv2.zip
unzip -q /tmp/awscliv2.zip -d /tmp && sudo /tmp/aws/install && aws --version
```

### 3.3 Code (copy with rsync)

From your computer, in the project folder:

```bash
rsync -az --exclude node_modules --exclude .next --exclude .env --exclude .git ./ ubuntu@<ip>:/tmp/app/
```

(add `-e "ssh -i LightsailDefaultKey-ap-south-1.pem"` if you use the Lightsail key). Then on the server:

```bash
sudo mkdir -p /srv/chit/app && sudo cp -a /tmp/app/. /srv/chit/app/ && sudo chown -R chit:chit /srv/chit/app
```

If you have a git remote instead: `sudo -u chit git clone <repo-url> /srv/chit/app`. `deploy/server/deploy.sh` uses `git pull`; if you copy with rsync, replace that line with the same rsync and copy step.

### 3.4 Environment file

```bash
sudo -u chit cp /srv/chit/app/deploy/server/env.production.example /srv/chit/.env.production
sudo -u chit chmod 600 /srv/chit/.env.production
sudo -u chit nano /srv/chit/.env.production
```

Every variable below is read in `src/server/env.ts` (`parseRuntimeEnv`); the S3 ones are passed to the plugin in `src/payload.config.ts`. Meanings and rules: PS section 1.

| Variable | Required | Value on this setup |
| --- | --- | --- |
| `APP_ENV` | yes | `production` |
| `MOCK_SEED_ENABLED` | yes | `false` |
| `SITE_URL` | yes | `https://chits.example.com` (your real domain) |
| `DATABASE_URL` | yes | `postgresql://payload:<DBPASS>@127.0.0.1:5432/chit_fund_website` |
| `PAYLOAD_SECRET` | yes | `openssl rand -hex 32` |
| `ENQUIRY_ENCRYPTION_KEY` | yes | `openssl rand -base64 32` |
| `ENQUIRY_FINGERPRINT_SECRET` | yes | `openssl rand -hex 32` |
| `OBJECT_STORAGE_BUCKET` | yes | `chit-media` (or the name you chose in step 5.1) |
| `OBJECT_STORAGE_REGION` | yes | `ap-south-1` |
| `OBJECT_STORAGE_ACCESS_KEY_ID`, `OBJECT_STORAGE_SECRET_ACCESS_KEY` | yes | from step 5.2 |
| `OBJECT_STORAGE_ENDPOINT`, `OBJECT_STORAGE_FORCE_PATH_STYLE` | no | leave unset (commented out in the example): AWS needs no custom endpoint |
| `ENQUIRY_ENCRYPTION_KEY_ID`, `ENQUIRY_STORAGE_ENABLED`, `SITE_INDEXING_ENABLED` | no | leave unset (indexing: PS section 6) |

Store the encryption key and the DB password in your password manager now; losing the key makes stored enquiries unreadable. Lines must be plain `NAME=value` with no quotes and no trailing comments (systemd reads this file).

### 3.5 Build and migrate

The build reads the production variables, so load them first:

```bash
sudo -u chit bash -c 'cd /srv/chit/app && set -a && . /srv/chit/.env.production && set +a \
  && pnpm install --frozen-lockfile && pnpm build && pnpm payload:migrate'
```

`pnpm payload:migrate` must finish with every migration recorded as run (PS section 2). Allow 10 to 20 minutes for the first build; it is slow while swap is in use. If it is killed ("Killed" or exit 137), confirm swap is on (`free -h`) and run it again.

### 3.6 First administrator

Start the site (step 4), open `https://chits.example.com/admin`, register the first user, then promote it with the SQL in **PS section 3** (run it as `sudo -u postgres psql chit_fund_website`). Create P Balamurugan's account and set up MFA at the edge as PS section 3 says.

## 4. Running the site

```bash
sudo cp /srv/chit/app/deploy/server/chit-site.service /etc/systemd/system/
sudo systemctl daemon-reload && sudo systemctl enable --now chit-site
systemctl status chit-site --no-pager          # active (running)
curl -sI http://127.0.0.1:3000/en | head -1     # HTTP/1.1 200
journalctl -u chit-site -n 50 --no-pager        # logs
```

`Restart=always` brings it back after a crash or reboot.

Caddy (automatic HTTPS, certificate renewals included):

```bash
sudo apt-get install -y debian-keyring debian-archive-keyring apt-transport-https curl
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
sudo apt-get update && sudo apt-get install -y caddy
sudo cp /srv/chit/app/deploy/server/Caddyfile /etc/caddy/Caddyfile
sudo nano /etc/caddy/Caddyfile        # replace chits.example.com with your domain
sudo systemctl reload caddy
```

DNS must already point at the static IP and ports 80/443 must be open (step 2), or the certificate request fails; see `journalctl -u caddy`.

Checks: `https://chits.example.com/en`, `/ta`, `/en/contact`, `/admin` load. Forged-header check from PS section 4: `curl -s -H 'X-Forwarded-For: 203.0.113.9' https://chits.example.com/en/contact -o /dev/null`, then confirm the app sees your real IP first (the Caddyfile overwrites the header). From outside, `https://<ip>:3000` must not connect.

## 5. Storage, backups and scheduled jobs

### 5.1 Buckets

Lightsail console, Storage, Create bucket. Change the Region to **Mumbai (ap-south-1)** (a bucket's region cannot be changed later). Choose the **$1 plan** (5 GB storage, 25 GB transfer). Create two buckets: `chit-media` and `chit-backups`. If a name is taken, add a suffix and use that name in the env files. Keep both private (the default; on the Permissions tab, leave "Block public access" on). The site serves media files itself. Upgrade a bucket's plan later if it fills up; a plan can be changed once per billing month.

### 5.2 Bucket access keys

For each bucket: Storage, click the bucket, Permissions tab, Access keys, Create access key, Yes create. **Copy the secret access key now; it is shown once.** An access key gives full access to that one bucket only, and a bucket can hold two keys.

- Key from `chit-media`: put it in `/srv/chit/.env.production` (`OBJECT_STORAGE_ACCESS_KEY_ID`, `OBJECT_STORAGE_SECRET_ACCESS_KEY`), then `sudo systemctl restart chit-site`. Test: upload an image in Admin, Media, and check it appears in the `chit-media` bucket's Objects tab.
- Key from `chit-backups`: put it in `backup.env` in the next step.

No endpoint is needed: AWS tools default to the AWS address for the region. Rotate keys now and then (create the new one, switch, delete the old).

### 5.3 Nightly database backup (kept 14 days)

```bash
sudo -u chit cp /srv/chit/app/deploy/server/backup.env.example /srv/chit/backup.env
sudo -u chit chmod 600 /srv/chit/backup.env && sudo -u chit nano /srv/chit/backup.env   # leave S3_ENDPOINT empty
sudo -u chit /srv/chit/app/deploy/server/backup.sh        # run once by hand; expect "backup ok"
sudo -u chit crontab -l 2>/dev/null | { cat; echo '30 21 * * * /srv/chit/app/deploy/server/backup.sh >> /srv/chit/backup.log 2>&1'; } | sudo -u chit crontab -
```

21:30 UTC is 03:00 IST. Check the `chit-backups` bucket shows a `db/...sql.gz` file. The script deletes copies older than 14 days locally and in the bucket. The encryption key and `.env.production` are **not** in the database backup; keep them in your password manager.

### 5.4 Daily enquiry purge (D-058)

The retention job is the command `pnpm enquiries:purge` (`scripts/purge-enquiries.ts`). Nothing in the app schedules it; the app only purges as a backstop at request time (PS section 5). Schedule it with a systemd timer:

```bash
sudo cp /srv/chit/app/deploy/server/chit-purge.service /srv/chit/app/deploy/server/chit-purge.timer /etc/systemd/system/
sudo systemctl daemon-reload && sudo systemctl enable --now chit-purge.timer
sudo systemctl start chit-purge.service && journalctl -u chit-purge -n 5 --no-pager   # "enquiry_purge_completed"
systemctl list-timers chit-purge.timer
```

Add a missed-run alert (for example a free healthchecks.io check pinged on success), as PS section 5 advises. Failures show as `systemctl status chit-purge`.

## 6. Ongoing care

### Security updates

```bash
sudo apt-get install -y unattended-upgrades && sudo dpkg-reconfigure -plow unattended-upgrades   # answer Yes
```

Ubuntu then installs security patches by itself. Once a month: `sudo apt-get update && sudo apt-get upgrade`, then `sudo reboot` if `/var/run/reboot-required` exists. The site and Caddy restart by themselves; the static IP stays.

### Deploy an update

One-time, let the `chit` user restart the site: `echo 'chit ALL=(root) NOPASSWD: /usr/bin/systemctl restart chit-site' | sudo tee /etc/sudoers.d/chit-site`. Copy the new code (step 3.3 rsync and copy; keep `.env.production`, which lives outside the app folder), then:

```bash
sudo -u chit /srv/chit/app/deploy/server/deploy.sh
```

It takes a backup, pulls, installs, builds, migrates and restarts (remember `deploy.sh` has a `git pull` line; see step 3.3). If the build fails, the old version keeps running. If a migration fails, stop and restore (below). Smoke test the pages in step 4.

### Restore from backup

```bash
set -a; . /srv/chit/backup.env; set +a
aws s3 ls s3://$BACKUP_BUCKET/db/                                      # pick a file
aws s3 cp s3://$BACKUP_BUCKET/db/<file>.sql.gz /tmp/restore.sql.gz
sudo systemctl stop chit-site
sudo -u postgres psql -c "DROP DATABASE chit_fund_website;"
sudo -u postgres psql -c "CREATE DATABASE chit_fund_website OWNER payload;"
gunzip -c /tmp/restore.sql.gz | PGPASSWORD=$PGPASSWORD psql -h 127.0.0.1 -U payload chit_fund_website
sudo systemctl start chit-site
```

Then smoke test the site. Practise this once on a spare database before launch. If the whole server is lost: create a new one (steps 2 to 4), attach the same static IP, restore the database as above, and use your saved `.env.production`; media is still in the bucket.

### Optional: automatic snapshots

A snapshot is a copy of the whole server (disk included), useful for a fast rebuild. Console, instance, Snapshots tab, turn on Automatic snapshots (daily, you choose the hour in UTC; Lightsail keeps the latest seven). Snapshots cost **$0.05 per GB per month**. For the 60 GB disk that is at most about $3 per snapshot, so up to about $21 per month for seven if each is billed at the full disk size; AWS's pages checked here do not say whether snapshots are billed at full or used size. Or take a manual snapshot before big changes and delete it afterwards. The nightly database backup above is the main safety net; snapshots are extra.

### Later steps that live elsewhere

- Launch day indexing and legal dates: PS section 6.
- Chit sanction switch: PS section 8.
- Caching behaviour (one instance, which is what this guide sets up): PS section 7.
- Launch check H5: confirm the server, buckets and backups are in Mumbai (`ap-south-1`).

## What was checked against AWS documentation (2026-12-22)

Confirmed:

- Lightsail runs in Mumbai, `ap-south-1`: https://docs.aws.amazon.com/general/latest/gr/lightsail.html and https://docs.aws.amazon.com/lightsail/latest/userguide/understanding-regions-and-availability-zones-in-amazon-lightsail.html
- Lightsail buckets can be created in any region where Lightsail is available (https://docs.aws.amazon.com/lightsail/latest/userguide/buckets-in-amazon-lightsail.html). The pricing page lists Mumbai for object storage. Plans: $1 for 5 GB and 25 GB transfer, $3 for 100 GB and 250 GB, $5 for 250 GB and 500 GB: https://aws.amazon.com/lightsail/pricing/. Limits: 20 buckets per region and 2 keys per bucket: https://docs.aws.amazon.com/general/latest/gr/lightsail.html
- Bucket access keys (steps and "full read and write access using the AWS APIs and SDKs", also usable with the AWS CLI): https://docs.aws.amazon.com/lightsail/latest/userguide/amazon-lightsail-creating-bucket-access-keys.html. Creating a bucket: https://docs.aws.amazon.com/lightsail/latest/userguide/amazon-lightsail-creating-buckets.html
- Static IP: no cost while attached to an instance; a charge applies when unattached: https://docs.aws.amazon.com/lightsail/latest/userguide/understanding-static-ip-addresses-in-amazon-lightsail.html
- Firewall: Ubuntu instances start with SSH 22 and HTTP 80 only; rules are set per instance: https://docs.aws.amazon.com/lightsail/latest/userguide/understanding-firewall-and-port-mappings-in-amazon-lightsail.html
- $12 plan is 2 GB, 2 vCPUs, 60 GB, 3 TB; Mumbai plans include half the transfer; snapshots are $0.05 per GB per month; static IP is included in plans: https://aws.amazon.com/lightsail/pricing/
- Automatic snapshots are daily, latest seven kept: https://docs.aws.amazon.com/lightsail/latest/userguide/amazon-lightsail-configuring-automatic-snapshots.html
- Budgets: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-create.html

Not confirmed (check when you set up):

- The pricing page shows one price list; it does not say whether the $12 price is identical in Mumbai. Check the price shown at the Create instance step.
- The docs checked do not state the exact S3 address that Lightsail buckets answer on, or say outright that the S3 `region` setting alone (no endpoint) works with the website's upload library. The AWS docs say bucket access keys work with the AWS SDKs, so it should; test the upload in step 5.2 and tell the developer if it fails.
- Whether snapshots are billed at full disk size or used size.
- The exact price of an unattached static IP, and GST on these prices.
- Mumbai overage rates for buckets and instances (not needed unless a quota is exceeded).

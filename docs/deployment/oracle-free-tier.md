# Hosting on Oracle Cloud Always Free (one VM, Postgres on the same VM)

PURPOSE: Step-by-step guide for the owner (decision D-088) to run the site on one Oracle Cloud Always Free VM in India. Plain English; copy each command as written.
STATUS: Written from Oracle's documentation (checked 2026-12-17) and the repo. Not yet rehearsed on a real Oracle account. Placeholders: `chits.example.com` is your domain, `YOUR_NAMESPACE` is your Object Storage namespace.

Helper files are in `deploy/oracle/`. Settings reference: `docs/deployment/production-setup.md` (PS). Do not copy sections 6 (launch-day dates) and 8 (sanction switch) from PS; follow them there when the time comes.

## What you will end up with

- One Ubuntu 24.04 virtual machine (Ampere A1, arm64) with 2 CPUs and 12 GB memory, free.
- Postgres 16 on that machine, reachable only from the machine itself.
- The site run by systemd (restarts itself), with Caddy in front giving automatic HTTPS.
- Media files in Oracle Object Storage; nightly database backups copied there, kept 14 days.
- A daily job that deletes enquiries older than 6 months.

Free limits that matter (Oracle docs): A1 Flex 2 CPUs and 12 GB in total, 200 GB block storage (5 backups), 20 GB Object Storage. An idle free VM can be reclaimed if, for 7 days, its CPU, network and memory use all stay under 20%. Step 1 avoids this.

## 1. Account

- [ ] Sign up at oracle.com/cloud/free. You need a card for identity checks.
- [ ] **Choose the home region carefully: India South (Mumbai, `ap-mumbai-1`) or India South (Hyderabad, `ap-hyderabad-1`).** It cannot be changed later, and free VMs can only be created in the home region. The privacy notice promises data stays in India (D-080), so never pick another region.
- [ ] Upgrade to Pay As You Go (Billing, Upgrade). Always Free resources stay free, but an upgraded account is not treated as idle, so the VM is not reclaimed. Charges only occur if you create paid resources.
- [ ] Set a budget alert (Billing, Budgets): amount ₹100 or the smallest allowed, alert at 1% of actual spend, to your email. Any surprise charge is then flagged.
- [ ] Turn on MFA for your Oracle login.

## 2. Server and network

- [ ] Console, Compute, Instances, Create instance. Image: **Canonical Ubuntu 24.04** (aarch64 / arm64). Shape: **VM.Standard.A1.Flex**, 2 OCPU, 12 GB. Boot volume 100 GB. Upload or paste your SSH public key (`ssh-keygen -t ed25519` on your computer if you have none). Keep "Assign a public IPv4 address" on.
- [ ] If Oracle says "Out of capacity", try another availability domain or retry later; this is common.
- [ ] Networking, your VCN, Security Lists, default list, Add ingress rules: source `0.0.0.0/0`, TCP, destination port `80`; and again for `443`. Do not open 3000 or 5432.
- [ ] Reserve the address: on the instance, Attached VNICs, IPv4 addresses, set the public IP to Reserved. Point your domain's DNS **A record** (`chits.example.com`) at it.
- [ ] Log in: `ssh ubuntu@<public-ip>`.
- [ ] Open the VM's own firewall. Oracle's Ubuntu image blocks everything except SSH with iptables, in addition to the security list:
  ```bash
  sudo iptables -I INPUT 6 -m state --state NEW -p tcp --dport 80 -j ACCEPT
  sudo iptables -I INPUT 6 -m state --state NEW -p tcp --dport 443 -j ACCEPT
  sudo apt-get update && sudo apt-get install -y iptables-persistent   # answer Yes to save current rules
  sudo netfilter-persistent save
  sudo iptables -L INPUT -n --line-numbers   # 80 and 443 must be above the final REJECT line
  ```
- [ ] Set the timezone note: the server runs UTC. Times in this guide are UTC.

## 3. Software

### 3.1 Postgres 16 (local only)

```bash
sudo apt-get install -y postgresql postgresql-client
psql --version                       # must say 16.x
sudo -u postgres psql -c "SHOW listen_addresses;"   # must say localhost
DBPASS=$(openssl rand -hex 24); echo "$DBPASS"      # write this down; used below
sudo -u postgres psql -c "CREATE ROLE payload LOGIN PASSWORD '$DBPASS';"
sudo -u postgres psql -c "CREATE DATABASE chit_fund_website OWNER payload;"
```

Ubuntu's default listens on localhost only; do not change `listen_addresses`, and keep 5432 closed in both firewalls. Check: `ss -ltn | grep 5432` shows only `127.0.0.1` and `[::1]`.

### 3.2 Node 22 and pnpm

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs git awscli build-essential
node -v        # must be v22.23.5 or newer 22.x (package.json engines)
sudo corepack enable
sudo useradd --system --create-home --home-dir /srv/chit --shell /bin/bash chit
sudo -u chit corepack prepare pnpm@9.15.9 --activate
sudo -u chit pnpm -v    # 9.15.9
```

### 3.3 Code

Copy the project into `/srv/chit/app` as the `chit` user. With a git remote: `sudo -u chit git clone <repo-url> /srv/chit/app`. Without one, from your computer: `rsync -az --exclude node_modules --exclude .next --exclude .env ./ ubuntu@<ip>:/tmp/app/` then `sudo mkdir -p /srv/chit/app && sudo cp -a /tmp/app/. /srv/chit/app/ && sudo chown -R chit:chit /srv/chit/app` (updates then need the same copy instead of `git pull`; edit `deploy.sh` accordingly).

### 3.4 Environment file

```bash
sudo -u chit cp /srv/chit/app/deploy/oracle/env.production.example /srv/chit/.env.production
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
| `OBJECT_STORAGE_BUCKET` | yes | media bucket name (step 5.1) |
| `OBJECT_STORAGE_REGION` | yes | `ap-mumbai-1` or `ap-hyderabad-1` |
| `OBJECT_STORAGE_ENDPOINT` | yes here | `https://YOUR_NAMESPACE.compat.objectstorage.<region>.oraclecloud.com` |
| `OBJECT_STORAGE_FORCE_PATH_STYLE` | yes here | `true` (Oracle needs path style) |
| `OBJECT_STORAGE_ACCESS_KEY_ID`, `OBJECT_STORAGE_SECRET_ACCESS_KEY` | yes | from step 5.2 |
| `ENQUIRY_ENCRYPTION_KEY_ID`, `ENQUIRY_STORAGE_ENABLED`, `SITE_INDEXING_ENABLED` | no | leave unset (indexing: PS section 6) |

Store the encryption key and the DB password in your password manager now; losing the key makes stored enquiries unreadable. Lines must be plain `NAME=value` with no quotes and no trailing comments (systemd reads this file).

### 3.5 Build and migrate

The build reads the production variables, so load them first:

```bash
sudo -u chit bash -c 'cd /srv/chit/app && set -a && . /srv/chit/.env.production && set +a \
  && pnpm install --frozen-lockfile && pnpm build && pnpm payload:migrate'
```

`pnpm payload:migrate` must finish with every migration recorded as run (PS section 2). Allow 10 to 20 minutes for the first build.

### 3.6 First administrator

Start the site (step 4), open `https://chits.example.com/admin`, register the first user, then promote it with the SQL in **PS section 3** (run it as `sudo -u postgres psql chit_fund_website`). Create P Balamurugan's account and set up MFA at the edge as PS section 3 says.

## 4. Running the site

```bash
sudo cp /srv/chit/app/deploy/oracle/chit-site.service /etc/systemd/system/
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
sudo cp /srv/chit/app/deploy/oracle/Caddyfile /etc/caddy/Caddyfile
sudo nano /etc/caddy/Caddyfile        # replace chits.example.com with your domain
sudo systemctl reload caddy
```

DNS must already point at the VM and ports 80/443 must be open (step 2), or the certificate request fails; see `journalctl -u caddy`.

Checks: `https://chits.example.com/en`, `/ta`, `/en/contact`, `/admin` load. Forged-header check from PS section 4: `curl -s -H 'X-Forwarded-For: 203.0.113.9' https://chits.example.com/en/contact -o /dev/null`, then confirm the app sees your real IP first (the Caddyfile overwrites the header). From outside, `https://<ip>:3000` must not connect.

## 5. Storage, backups and scheduled jobs

### 5.1 Buckets

Console, Storage, Buckets, Create bucket (in your home region, Standard tier, private): `chit-media` and `chit-backups`. Note the **namespace** shown on the bucket page (also under Profile, Tenancy). The media bucket must stay private; the site serves files itself.

### 5.2 Customer Secret Key (S3 keys)

Profile icon, My profile, Customer secret keys, Generate. Name it `chit-site`. **Copy the secret now; Oracle shows it once.** The access key is shown in the list. Put them in `/srv/chit/.env.production` (`OBJECT_STORAGE_ACCESS_KEY_ID`, `_SECRET_ACCESS_KEY`) and, as a second key `chit-backup`, in `backup.env` below. Set the endpoint and `OBJECT_STORAGE_FORCE_PATH_STYLE=true` as in the table, then `sudo systemctl restart chit-site`. Test: upload an image in Admin, Media, and check it appears in the `chit-media` bucket.

### 5.3 Nightly database backup (kept 14 days)

```bash
sudo -u chit cp /srv/chit/app/deploy/oracle/backup.env.example /srv/chit/backup.env
sudo -u chit chmod 600 /srv/chit/backup.env && sudo -u chit nano /srv/chit/backup.env
sudo -u chit /srv/chit/app/deploy/oracle/backup.sh        # run once by hand; expect "backup ok"
sudo -u chit crontab -l 2>/dev/null | { cat; echo '30 21 * * * /srv/chit/app/deploy/oracle/backup.sh >> /srv/chit/backup.log 2>&1'; } | sudo -u chit crontab -
```

21:30 UTC is 03:00 IST. Check the bucket shows a `db/…sql.gz` file. The script deletes copies older than 14 days locally and in the bucket. Also take a manual boot-volume backup of the VM before big changes (Console, Boot volumes, Backups; 5 are free). The encryption key and `.env.production` are **not** in the database backup; keep them in your password manager.

### 5.4 Daily enquiry purge (D-058)

The retention job is the command `pnpm enquiries:purge` (`scripts/purge-enquiries.ts`). Nothing in the app schedules it; the app only purges as a backstop at request time (PS section 5). Schedule it with a systemd timer:

```bash
sudo cp /srv/chit/app/deploy/oracle/chit-purge.service /srv/chit/app/deploy/oracle/chit-purge.timer /etc/systemd/system/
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

Ubuntu then installs security patches by itself. Once a month: `sudo apt-get update && sudo apt-get upgrade`, then `sudo reboot` if `/var/run/reboot-required` exists. The site and Caddy restart by themselves.

### Deploy an update

One-time, let the `chit` user restart the site: `echo 'chit ALL=(root) NOPASSWD: /usr/bin/systemctl restart chit-site' | sudo tee /etc/sudoers.d/chit-site`. Then:

```bash
sudo -u chit /srv/chit/app/deploy/oracle/deploy.sh
```

It takes a backup, pulls, installs, builds, migrates and restarts. If the build fails, the old version keeps running. If a migration fails, stop and restore (below). Smoke test the pages in step 4.

### Restore from backup

```bash
set -a; . /srv/chit/backup.env; set +a
aws s3 ls s3://$BACKUP_BUCKET/db/ --endpoint-url $OCI_S3_ENDPOINT     # pick a file
aws s3 cp s3://$BACKUP_BUCKET/db/<file>.sql.gz /tmp/restore.sql.gz --endpoint-url $OCI_S3_ENDPOINT
sudo systemctl stop chit-site
sudo -u postgres psql -c "DROP DATABASE chit_fund_website;"
sudo -u postgres psql -c "CREATE DATABASE chit_fund_website OWNER payload;"
gunzip -c /tmp/restore.sql.gz | PGPASSWORD=$PGPASSWORD psql -h 127.0.0.1 -U payload chit_fund_website
sudo systemctl start chit-site
```

Then smoke test the site. Practise this once on a spare database before launch. If the whole VM is lost: create a new VM (steps 2 to 4), restore the database as above, and use your saved `.env.production`; media is still in Object Storage.

### Later steps that live elsewhere

- Launch day indexing and legal dates: PS section 6.
- Chit sanction switch: PS section 8.
- Caching behaviour (one instance, which is what this guide sets up): PS section 7.

## arm64 notes

The VM is arm64. The lockfile carries linux-arm64 builds for every native package the install pulls in (sharp 0.35.4 with libvips, Next's SWC compiler, Tailwind's oxide, esbuild, rollup, lightningcss), so `pnpm install --frozen-lockfile` needs no compiler. `build-essential` is installed only as a fallback. If the install fails on a native package, send the error to the developer; do not switch to the x86 shapes (they are not free).

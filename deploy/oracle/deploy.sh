#!/usr/bin/env bash
# Deploy an update. Run as the `chit` user: /srv/chit/app/deploy/oracle/deploy.sh
set -euo pipefail
cd /srv/chit/app
/srv/chit/app/deploy/oracle/backup.sh
git pull --ff-only
pnpm install --frozen-lockfile
set -a; . /srv/chit/.env.production; set +a
pnpm build
pnpm payload:migrate
sudo systemctl restart chit-site
echo "deployed $(git rev-parse --short HEAD)"

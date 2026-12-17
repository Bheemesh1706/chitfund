#!/usr/bin/env bash
# Daily enquiry purge (6-month retention, D-058). Run as the `chit` user.
set -euo pipefail
cd /srv/chit/app
set -a; . /srv/chit/.env.production; set +a
exec pnpm enquiries:purge

#!/usr/bin/env bash
# Nightly Postgres backup: dump, compress, upload to the bucket, keep 14 days.
# Run as the `chit` user from cron. Needs: postgresql-client, awscli, and /srv/chit/backup.env (see guide).
set -euo pipefail

BACKUP_DIR=/srv/chit/backups
source /srv/chit/backup.env   # PGPASSWORD, BACKUP_BUCKET, S3_ENDPOINT, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_DEFAULT_REGION
export PGPASSWORD AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY AWS_DEFAULT_REGION

# Optional endpoint (non-AWS providers only). Empty for AWS.
ENDPOINT_ARGS=()
if [ -n "${S3_ENDPOINT:-}" ]; then ENDPOINT_ARGS=(--endpoint-url "$S3_ENDPOINT"); fi

mkdir -p "$BACKUP_DIR"
FILE="$BACKUP_DIR/chit_fund_website-$(date +%Y%m%d-%H%M%S).sql.gz"

pg_dump -h 127.0.0.1 -U payload --no-owner chit_fund_website | gzip > "$FILE"
# A truncated dump must never count as a backup.
gzip -t "$FILE"

aws s3 cp "$FILE" "s3://$BACKUP_BUCKET/db/$(basename "$FILE")" "${ENDPOINT_ARGS[@]}"

# Local copies: 14 days.
find "$BACKUP_DIR" -name '*.sql.gz' -mtime +14 -delete

# Bucket copies: 14 days (cutoff computed here; works with GNU date on Ubuntu).
CUTOFF=$(date -d '14 days ago' +%Y%m%d)
aws s3 ls "s3://$BACKUP_BUCKET/db/" "${ENDPOINT_ARGS[@]}" | awk '{print $4}' | while read -r name; do
  day=$(echo "$name" | sed -n 's/.*-\([0-9]\{8\}\)-[0-9]\{6\}\.sql\.gz/\1/p')
  if [ -n "$day" ] && [ "$day" -lt "$CUTOFF" ]; then
    aws s3 rm "s3://$BACKUP_BUCKET/db/$name" "${ENDPOINT_ARGS[@]}"
  fi
done
echo "backup ok: $FILE"

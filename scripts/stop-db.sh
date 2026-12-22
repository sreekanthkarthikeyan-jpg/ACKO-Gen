#!/bin/bash
# Stops the local Postgres that start.sh leaves running. Data is kept.
set -euo pipefail
cd "$(dirname "$0")/.."
. scripts/local-db.sh
"$PGBIN/pg_ctl" -D "$PGDATA_DIR" -m fast stop

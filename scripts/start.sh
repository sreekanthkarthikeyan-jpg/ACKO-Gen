#!/bin/bash
# Starts the app on $PORT from .env. If DATABASE_URL is the local database,
# starts that first (data in .local/pgdata, kept between runs).
set -euo pipefail
cd "$(dirname "$0")/.."

if [ ! -x .venv/bin/python ] || [ ! -f .env ]; then
  echo "Run scripts/setup.sh first." >&2
  exit 1
fi

db_url="${DATABASE_URL:-$(sed -n 's/^DATABASE_URL=//p' .env | tail -1)}"
if [[ "$db_url" == *"@127.0.0.1:5433/"* ]]; then
  . scripts/local-db.sh
  if [ ! -f "$PGDATA_DIR/PG_VERSION" ]; then
    mkdir -p "$PGDATA_DIR"
    "$PGBIN/initdb" -D "$PGDATA_DIR" -U postgres -A trust -E UTF8 > /dev/null
  fi
  if ! "$PGBIN/pg_ctl" -D "$PGDATA_DIR" status > /dev/null; then
    "$PGBIN/pg_ctl" -D "$PGDATA_DIR" -o "-p $PGPORT_LOCAL -h 127.0.0.1 -k ''" \
      -l .local/postgres.log -w start > /dev/null
  fi
  db_name="${db_url##*/}"
  psql=("$PGBIN/psql" -h 127.0.0.1 -p "$PGPORT_LOCAL" -U postgres -d postgres -tAc)
  if [ "$("${psql[@]}" "SELECT 1 FROM pg_database WHERE datname = '$db_name'")" != "1" ]; then
    "$PGBIN/createdb" -h 127.0.0.1 -p "$PGPORT_LOCAL" -U postgres "$db_name"
  fi
fi

# On a Mac behind Zscaler, https traffic is re-signed with a certificate macOS trusts and Python doesn't.
# This local app then trusts that one too, beside the usual list. Certificates are still checked.
if [ -z "${SSL_CERT_FILE:-}" ] && [ -f /etc/ssl/cert.pem ] && command -v security > /dev/null; then
  mkdir -p .local
  if security find-certificate -c "Zscaler Root CA" -p /Library/Keychains/System.keychain > .local/zscaler.pem 2> /dev/null &&
    security verify-cert -c .local/zscaler.pem > /dev/null 2>&1; then
    cat /etc/ssl/cert.pem .local/zscaler.pem > .local/ca.pem
    # The second name is the one the storage library reads.
    export SSL_CERT_FILE="$PWD/.local/ca.pem" AWS_CA_BUNDLE="${AWS_CA_BUNDLE:-$PWD/.local/ca.pem}"
  fi
fi

exec .venv/bin/python -u api/main.py

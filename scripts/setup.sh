#!/bin/bash
# One-time setup: Python environment, icon package, .env. Safe to run again.
set -euo pipefail
cd "$(dirname "$0")/.."

[ -d .venv ] || python3 -m venv .venv
.venv/bin/pip install -q --disable-pip-version-check -r requirements-dev.txt &
pip_job=$!
npm ci --silent --no-audit --no-fund
wait "$pip_job"

if [ ! -f .env ]; then
  secret=$(.venv/bin/python -c "import secrets; print(secrets.token_hex(32))")
  (umask 077; sed -e "s/^SESSION_SECRET=$/SESSION_SECRET=$secret/" \
    -e "s/^ADMIN_EMAILS=$/ADMIN_EMAILS=local.admin@acko.tech/" .env.example > .env)
  echo "Created .env. Sign in as local.admin@acko.tech. Add OPENAI_API_KEY and SUPABASE_* to generate and save visuals."
fi
echo "Ready. Start with: npm start"

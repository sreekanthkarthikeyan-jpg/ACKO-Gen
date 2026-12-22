#!/bin/bash
# Double-click to set up (first time), start the app and open it.
cd "$(dirname "$0")" || exit 1

if [ ! -x .venv/bin/python ] || [ ! -d node_modules ] || [ ! -f .env ]; then
  bash scripts/setup.sh || { read -n 1 -s -r -p "Setup failed. Press any key to close."; exit 1; }
fi

PORT=$(sed -n 's/^PORT=//p' .env | tail -1)
URL="http://localhost:${PORT:-3458}/icongen.html"
is_up() { curl -sf -o /dev/null -m 3 "$URL"; }

if is_up; then
  open "$URL"
  exit 0
fi

(for _ in $(seq 30); do sleep 1; is_up && open "$URL" && exit; done) &
echo "Starting. Keep this window open; press Ctrl+C to stop."
bash scripts/start.sh || read -n 1 -s -r -p "The app stopped. Press any key to close."

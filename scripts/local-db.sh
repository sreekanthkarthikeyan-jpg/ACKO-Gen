# Sourced by start.sh and stop-db.sh: the bundled Postgres (pip: pgserver).
PGBIN="$(.venv/bin/python -c 'import os, pgserver; print(os.path.join(os.path.dirname(pgserver.__file__), "pginstall", "bin"))')"
PGDATA_DIR="$PWD/.local/pgdata"
PGPORT_LOCAL=5433

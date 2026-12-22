#!/usr/bin/env python3
"""Adds the test product designer to the database on this computer, for http://designer.localhost:5801.

    .venv/bin/python scripts/icongen_test_designer.py

Refuses any database that isn't on this computer. Safe to run again.
"""
import os
import sys
from urllib.parse import urlsplit

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
DESIGNER = "test.designer@acko.tech"  # the same address as in frontend/src/api/testers.ts

with open(os.path.join(ROOT, ".env")) as f:
    settings = dict(line.strip().split("=", 1) for line in f if "=" in line and not line.startswith("#"))
url = settings.get("DATABASE_URL", "").strip("\"'")
if urlsplit(url).hostname not in ("127.0.0.1", "localhost"):
    sys.exit("DATABASE_URL isn't on this computer, so nothing was changed.")
os.environ["DATABASE_URL"] = url

sys.path.insert(0, os.path.join(ROOT, "api"))
import user_store  # noqa: E402

user_store.get_or_create_user(DESIGNER)
user_store.set_permission(DESIGNER, "Icongen access", granted_by="local test setup")
print(f"{DESIGNER} can use Icon Gen as a product designer. Open http://designer.localhost:5801")

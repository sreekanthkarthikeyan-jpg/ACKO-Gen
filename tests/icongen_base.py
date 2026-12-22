"""What the Icon Gen server tests share. Makes its own database on the local server and drops it at the end. Skipped
when the local database isn't running (npm start). Storage is faked."""
import json
import os
import sys
import threading
import time
import unittest
import urllib.error
import urllib.request
from http.server import ThreadingHTTPServer
from unittest import mock
from urllib.parse import urlsplit, urlunsplit

import psycopg2

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "api"))
import main  # noqa: E402  (first: it loads .env, which db reads)
import blob_store  # noqa: E402
import db  # noqa: E402
import history_store  # noqa: E402
import icongen_cleanup  # noqa: E402
import icongen_flow  # noqa: E402
import icongen_generate  # noqa: E402

DESIGNER, OTHER, REVIEWER, SECOND, ADMIN, NOBODY = (
    f"{n}@acko.tech" for n in ("designer", "other", "reviewer", "second", "admin", "nobody"))
DETAILS = {"name": "Cabin bag", "category": "Travel", "words": "cabin, bag"}
FORM = {**DETAILS, "usedFor": "Trip details page"}
STORE = "https://store.test"


def admin_sql(sql):
    conn = psycopg2.connect(IconGenCase.server_url, connect_timeout=3)
    conn.autocommit = True
    conn.cursor().execute(sql)
    conn.close()


class IconGenCase(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        url = urlsplit(db.DATABASE_URL)
        if url.hostname not in ("127.0.0.1", "localhost"):
            raise unittest.SkipTest("DATABASE_URL isn't a local database")
        IconGenCase.server_url = db.DATABASE_URL
        cls.name = f"icongen_test_{os.getpid()}_{cls.__name__.lower()}"
        try:
            admin_sql(f"CREATE DATABASE {cls.name}")
        except psycopg2.OperationalError:
            raise unittest.SkipTest("the local database isn't running (npm start)")
        cls.addClassCleanup(admin_sql, f"DROP DATABASE {cls.name} WITH (FORCE)")
        cls.storage = mock.MagicMock()
        for patch in (
            mock.patch.object(db, "DATABASE_URL", urlunsplit(url._replace(path="/" + cls.name))),
            mock.patch.object(db, "_local", threading.local()),
            mock.patch.object(main, "_initialized", False),
            mock.patch.object(main, "SESSION_SECRET", "test"),
            mock.patch.object(icongen_flow, "_ready", False),
            mock.patch.object(icongen_generate, "_ready", False),
            mock.patch.object(blob_store, "SUPABASE_PROJECT_URL", STORE),
            mock.patch.object(blob_store, "SUPABASE_BUCKET", "Icongen"),
            mock.patch.object(blob_store, "_get_client", lambda: cls.storage),
            mock.patch.object(main.handler, "log_message", lambda *a: None),
            mock.patch.dict(os.environ, {"ADMIN_EMAILS": "", "ICONGEN_SAMPLE_IMAGES": ""}),
        ):
            patch.start()
            cls.addClassCleanup(patch.stop)
        main._ensure_initialized()
        icongen_flow.init_db()
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), main.handler)
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.addClassCleanup(cls.server.server_close)
        cls.addClassCleanup(cls.server.shutdown)

    def setUp(self):
        self.storage.reset_mock()
        self.sql("TRUNCATE users, history, collections, icongen_item, icongen_event, icongen_reviewer")
        for email, permission in ((DESIGNER, "Full access"), (OTHER, "Imagen access"), (REVIEWER, "Full access"),
                                  (SECOND, "Full access"), (ADMIN, "Admin"), (NOBODY, "No access")):
            self.sql("INSERT INTO users (email, permission, created_at) VALUES (%s, %s, '')", (email, permission))
        for email in (REVIEWER, SECOND):
            self.sql("INSERT INTO icongen_reviewer VALUES (%s, %s, 0)", (email, ADMIN))

    def sql(self, sql, params=()):
        conn = db.get_conn()
        cur = conn.execute(sql, params)
        rows = cur.fetchall() if cur.description else None
        conn.commit()
        return rows

    def call(self, email, path, body=None):
        req = urllib.request.Request(
            f"http://127.0.0.1:{self.server.server_port}{path}",
            data=None if body is None else json.dumps(body).encode(),
            headers={"x-session-token": main.make_session(email) if email else ""})
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                return r.status, json.loads(r.read())
        except urllib.error.HTTPError as e:
            return e.code, json.loads(e.read() or b"{}")

    def act(self, email, item, action, version, **body):
        return self.call(email, f"/api/icongen/items/{item}/{action}", {"version": version, **body})

    def ok(self, answer, status):
        self.assertEqual(answer[0], 200, answer)
        self.assertEqual(answer[1]["status"], status)
        return answer[1]["version"]

    def refused(self, answer, code, **has):
        self.assertEqual(answer[0], code, answer)
        self.assertTrue(answer[1]["error"])
        for key, value in has.items():
            self.assertEqual(answer[1].get(key), value, answer)

    def icon(self, email=DESIGNER, kind="icon"):
        time.sleep(0.002)  # created_at is in ms, and order matters here
        return history_store.add_history_row(email, f"{STORE}/storage/v1/object/public/Icongen/generated/icon-{time.time_ns()}",
                                             "image/png", kind=kind, prompt="a secret prompt")

    def sent(self, email=DESIGNER):
        item = self.icon(email)
        return item, self.ok(self.act(email, item, "submit", 0, **FORM), "in_review")

    def items(self, email, path):
        status, body = self.call(email, path)
        self.assertEqual(status, 200, body)
        return body["items"]

    def mine(self, email=DESIGNER):
        return {i["id"]: i for i in self.items(email, "/api/icongen/mine")}

    def in_library(self):
        return [i["id"] for i in self.items(OTHER, "/api/icongen/approved")]

    # ---------- every status change ----------

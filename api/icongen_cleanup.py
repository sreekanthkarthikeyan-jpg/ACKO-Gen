"""
Icongen only: delete generations nobody approved once they are older than
blob_store.ICONGEN_DRAFT_DAYS (30 days). Rejected visuals are simply
unapproved, so they go the same way.

What goes: the image, its thumbnail and its history row. What never goes:
anything approved, anything someone saved to a collection, anything in review
or sent back for changes, and anything outside generated/icon-* (the style03/
library is never touched).

The 30 days count from launch, not from when a draft was made: the first
live (non-dry) run records its time in icongen_cleanup_state, and nothing
is deleted until 30 days after that. Drafts made before launch therefore
get the full 30 days too. Dry runs never record the launch.

Requests older than 30 days go too, with any image somebody uploaded for them.

Runs daily from Vercel cron (GET /api/icongen/cleanup, see main.py and
vercel.json) and by hand with scripts/icongen_cleanup.py. Each run does a
bounded batch so it fits the 10 s function limit; the next run picks up
the rest.
"""
import time

import blob_store
import db
import icongen_flow
import icongen_generate

BATCH = 40
TIME_BUDGET_S = 7.0


DAY_MS = 86400 * 1000

# 'approved' here means the item was approved and later taken out of the
# library on today's page, so it is waiting for review again.
DELETABLE = (
    "kind = 'icon' AND NOT approved "
    "AND id NOT IN (SELECT item_id FROM collections) "
    "AND id NOT IN (SELECT image_id FROM icongen_item "
    "WHERE status IN ('in_review', 'changes_needed', 'approved'))"
)


def _launch_ms(record=False, now_ms=None):
    """When the cleanup went live (ms), or None if no live run has happened.
    With record=True, the first call stores now as the launch time."""
    conn = db.get_conn()
    conn.execute(
        "CREATE TABLE IF NOT EXISTS icongen_cleanup_state ("
        "id INT PRIMARY KEY, started_at BIGINT NOT NULL)"
    )
    row = conn.execute("SELECT started_at FROM icongen_cleanup_state WHERE id = 1").fetchone()
    if row is None and record:
        now_ms = now_ms or int(time.time() * 1000)
        conn.execute(
            "INSERT INTO icongen_cleanup_state (id, started_at) VALUES (1, %s) "
            "ON CONFLICT (id) DO NOTHING", (now_ms,))
        row = conn.execute("SELECT started_at FROM icongen_cleanup_state WHERE id = 1").fetchone()
    conn.commit()
    return row["started_at"] if row else None


def expired_drafts(limit=BATCH, now_ms=None, launch_ms=None):
    now_ms = now_ms or int(time.time() * 1000)
    cutoff = now_ms - blob_store.ICONGEN_DRAFT_DAYS * DAY_MS
    # Nothing is old enough until 30 days after launch.
    if launch_ms is None or launch_ms > cutoff:
        return []
    icongen_flow.init_db()
    rows = db.get_conn().execute(
        f"SELECT id, image_url, created_at FROM history WHERE {DELETABLE} AND created_at < %s "
        "ORDER BY created_at ASC LIMIT %s",
        (cutoff, int(limit)),
    ).fetchall()
    out = []
    for r in rows:
        key = blob_store.key_from_url(r["image_url"])
        # Belt and braces: only ever delete generation keys.
        if key and key.startswith("generated/icon-"):
            out.append({"id": r["id"], "key": key, "created_at": r["created_at"]})
    return out


def _starts(launch_ms):
    if launch_ms is None:
        return "not started: the 30 days begin at the first live run"
    return time.strftime("%Y-%m-%d", time.gmtime((launch_ms + blob_store.ICONGEN_DRAFT_DAYS * DAY_MS) / 1000))


def run(dry_run=False, limit=BATCH, time_budget_s=TIME_BUDGET_S):
    started = time.time()
    launch = _launch_ms(record=not dry_run)
    todo = expired_drafts(limit, launch_ms=launch)
    if dry_run:
        return {"dry_run": True, "would_delete": len(todo), "deletes_from": _starts(launch),
                "keys": [t["key"] for t in todo]}
    icongen_generate.delete_old()
    conn = db.get_conn()
    deleted, failed = 0, 0
    for t in todo:
        if time.time() - started > time_budget_s:
            break
        # Check again and hold the row: someone may have sent it for approval since.
        if not conn.execute(f"SELECT 1 FROM history WHERE id = %s AND {DELETABLE} FOR UPDATE SKIP LOCKED",
                            (t["id"],)).fetchone():
            conn.commit()
            continue
        try:
            blob_store.delete_icongen_key(t["key"])
        except Exception as e:
            conn.rollback()
            print(f"[icongen-cleanup] could not delete {t['key']}: {e}")
            failed += 1
            continue
        conn.execute("DELETE FROM history WHERE id = %s AND NOT approved", (t["id"],))
        conn.execute("DELETE FROM icongen_item WHERE image_id = %s", (t["id"],))
        conn.commit()
        deleted += 1
    return {"deleted": deleted, "failed": failed, "remaining_in_batch": len(todo) - deleted - failed,
            "deletes_from": _starts(launch)}

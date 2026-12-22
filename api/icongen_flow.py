"""
Icon Gen only: sending icons for approval, and deciding on them.

Additive: three new tables, and the shared `history` table keeps its meaning.
history.approved still decides what is in the library, so an approval made on
today's page and one made here are the same thing.

icongen_item      one row per icon somebody sent. Its id is the history id it
                  started as; image_id is the history row it shows now (fixing
                  an icon swaps in a new image and keeps the item).
icongen_event     every send, decision, undo, withdrawal and removal.
icongen_reviewer  who reviews Icon Gen icons. Admins always can.

Statuses: draft, in_review, changes_needed, approved, already_exists. An icon
with no row is a draft.
"""
import contextlib
import json
import threading
import time
import uuid

import psycopg2

import db
import paths
import user_store

CATEGORIES = ("General", "Auto", "Health", "Travel", "People")
REASONS = ("Too much detail", "Wrong object", "Off style", "Bad edges")
DECISIONS = {"approve": "approved", "changes": "changes_needed", "exists": "already_exists"}
UNDOABLE = ("approve", "changes", "exists", "publish", "remove")

_ready = False
_lock = threading.Lock()


class FlowError(Exception):
    """A refusal the person can act on. `extra` goes into the JSON beside the message."""

    def __init__(self, code, message, **extra):
        super().__init__(message)
        self.code, self.message, self.extra = code, message, extra


def _now():
    return int(time.time() * 1000)


@contextlib.contextmanager
def transaction():
    """All or nothing. Always ends the transaction, because connections are reused."""
    init_db()
    conn = db.get_conn()
    try:
        yield conn
        conn.commit()
    except BaseException:
        conn.rollback()
        raise


def init_db():
    global _ready
    if _ready:
        return
    with _lock:
        if _ready:
            return
        try:
            _create_tables()
        except psycopg2.Error:
            # Another server made them at the same moment. Check once more.
            db.get_conn().rollback()
            _create_tables()
        _ready = True


def _create_tables():
    conn = db.get_conn()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS icongen_item (
            id          TEXT PRIMARY KEY,
            image_id    TEXT NOT NULL UNIQUE,
            owner       TEXT NOT NULL,
            status      TEXT NOT NULL CHECK (status IN
                          ('draft', 'in_review', 'changes_needed', 'approved', 'already_exists')),
            name        TEXT NOT NULL DEFAULT '',
            category    TEXT NOT NULL DEFAULT '',
            words       TEXT NOT NULL DEFAULT '',
            used_for    TEXT NOT NULL DEFAULT '',
            different   TEXT NOT NULL DEFAULT '',
            reason      TEXT NOT NULL DEFAULT '',
            note        TEXT NOT NULL DEFAULT '',
            use_instead TEXT NOT NULL DEFAULT '',
            version     INTEGER NOT NULL DEFAULT 0,
            sent_at     BIGINT,
            decided_at  BIGINT,
            decided_by  TEXT
        )
    """)
    conn.execute("CREATE INDEX IF NOT EXISTS idx_icongen_item_owner ON icongen_item(owner)")
    conn.execute("CREATE INDEX IF NOT EXISTS idx_icongen_item_status ON icongen_item(status, sent_at)")
    conn.execute("""
        CREATE TABLE IF NOT EXISTS icongen_event (
            id       TEXT PRIMARY KEY,
            item_id  TEXT NOT NULL,
            image_id TEXT NOT NULL,
            version  INTEGER NOT NULL,
            kind     TEXT NOT NULL,
            by_email TEXT NOT NULL,
            at       BIGINT NOT NULL,
            before   TEXT NOT NULL,
            after    TEXT NOT NULL
        )
    """)
    conn.execute("CREATE UNIQUE INDEX IF NOT EXISTS idx_icongen_event_item ON icongen_event(item_id, version)")
    conn.execute("CREATE INDEX IF NOT EXISTS idx_icongen_event_image ON icongen_event(image_id)")
    conn.execute("""
        CREATE TABLE IF NOT EXISTS icongen_reviewer (
            email    TEXT PRIMARY KEY,
            added_by TEXT NOT NULL,
            added_at BIGINT NOT NULL
        )
    """)
    conn.commit()


# ---------- roles ----------

# Icon Gen also counts the level named after it, which the shared list leaves out.
ALLOWED = user_store.IMAGE_GEN_ALLOWED | {"Icongen access"}


def is_reviewer(email):
    """Admins, and named reviewers who still have access to the tool."""
    permission = user_store.get_permission(email)
    if permission == "Admin":
        return True
    if permission not in ALLOWED:
        return False
    with transaction() as conn:
        return conn.execute("SELECT 1 FROM icongen_reviewer WHERE email = %s", (email,)).fetchone() is not None


def list_reviewers():
    with transaction() as conn:
        rows = conn.execute("SELECT email, added_by, added_at FROM icongen_reviewer ORDER BY email").fetchall()
    return [{"email": r["email"], "addedBy": r["added_by"], "addedAt": r["added_at"]} for r in rows]


def set_reviewer(email, reviewer, by_email):
    email = email.strip().lower()
    if reviewer and user_store.get_permission(email) not in ALLOWED:
        raise FlowError(400, "Give this person access to the tool first, then make them a reviewer.")
    with transaction() as conn:
        if reviewer:
            conn.execute("INSERT INTO icongen_reviewer (email, added_by, added_at) VALUES (%s, %s, %s) "
                         "ON CONFLICT (email) DO NOTHING", (email, by_email, _now()))
        else:
            conn.execute("DELETE FROM icongen_reviewer WHERE email = %s", (email,))


# ---------- reading ----------

# Today's page can approve an icon, or take it out of the library, without
# touching icongen_item. history.approved wins, whatever the item says.
STATUS = ("CASE WHEN h.approved THEN 'approved' WHEN i.status = 'approved' THEN 'in_review' "
          "ELSE COALESCE(i.status, 'draft') END")
FIELDS = ("name", "category", "words", "used_for", "different", "reason", "note", "use_instead")
_SELECT = (f"SELECT COALESCE(i.id, h.id) AS id, h.id AS image_id, h.email AS owner, h.image_url, h.prompt, "
           f"h.title, h.created_at, h.approved, h.approved_by, {STATUS} AS status, "
           f"{', '.join('i.' + f for f in FIELDS)}, COALESCE(i.version, 0) AS version, "
           f"i.sent_at, i.decided_at, i.decided_by "
           f"FROM history h LEFT JOIN icongen_item i ON i.image_id = h.id WHERE h.kind = 'icon' ")


def _view(r, reviewer=False):
    """What the browser gets. Makers don't see who decided."""
    out = {
        "id": r["id"], "imageId": r["image_id"], "imageUrl": r["image_url"], "status": r["status"],
        "version": r["version"], "name": r["name"] or r["title"] or "", "category": r["category"] or "",
        "words": r["words"] or "", "usedFor": r["used_for"] or "", "different": r["different"] or "",
        "reason": r["reason"] or "", "note": r["note"] or "", "useInstead": r["use_instead"] or "",
        "prompt": r["prompt"] or "", "createdAt": r["created_at"], "sentAt": r["sent_at"],
        "decidedAt": r["decided_at"],
    }
    if reviewer:
        out["owner"] = r["owner"]
        out["decidedBy"] = r["decided_by"] or r["approved_by"] or ""
    return out


def mine(email):
    """The caller's icons. An image that was since replaced by a fix isn't listed again."""
    with transaction() as conn:
        rows = conn.execute(
            _SELECT + "AND h.email = %s AND (i.id IS NOT NULL OR NOT EXISTS "
            "(SELECT 1 FROM icongen_event e WHERE e.image_id = h.id)) "
            "ORDER BY h.created_at DESC LIMIT 1000", (email,)).fetchall()
    return [_view(r) for r in rows]


def icons(conn, image_ids):
    """Where each of these images stands. 'replaced' means a fix took its place, so it can't be sent."""
    if not image_ids:
        return {}
    used = {r["image_id"] for r in conn.execute(
        "SELECT DISTINCT image_id FROM icongen_event WHERE image_id = ANY(%s)", (image_ids,)).fetchall()}
    current = {r["image_id"] for r in conn.execute(
        "SELECT image_id FROM icongen_item WHERE image_id = ANY(%s)", (image_ids,)).fetchall()}
    out = {}
    for r in conn.execute(_SELECT + "AND h.id = ANY(%s)", (image_ids,)).fetchall():
        out[r["image_id"]] = _view(r)
        if r["image_id"] in used and r["image_id"] not in current:
            out[r["image_id"]]["status"] = "replaced"
    return out


def draft_url(image_id, email):
    """Where an unapproved icon's image is, for its maker or a reviewer."""
    with transaction() as conn:
        row = conn.execute("SELECT email, image_url, approved FROM history WHERE id = %s AND kind = 'icon'",
                           (image_id,)).fetchone()
    if row is None or (row["email"] != email and not is_reviewer(email)):
        raise FlowError(404, "This icon no longer exists.")
    if row["approved"]:
        raise FlowError(409, "This icon is approved now. Refresh the page to download the clean file.", status="approved")
    return row["image_url"]


def queue():
    """Waiting for a decision, oldest first."""
    with transaction() as conn:
        rows = conn.execute(
            _SELECT + f"AND {STATUS} = 'in_review' ORDER BY i.sent_at, h.id LIMIT 1000").fetchall()
    return [_view(r, reviewer=True) for r in rows]


def approved():
    """Approved icons for the library. No makers and no prompts: everyone can read this."""
    with transaction() as conn:
        rows = conn.execute(_SELECT + "AND h.approved ORDER BY h.approved_at DESC NULLS LAST").fetchall()
    return [{"id": r["image_id"], "itemId": r["id"], "version": r["version"], "imageUrl": r["image_url"], "name": r["name"] or r["title"] or "",
             "category": r["category"] or "", "words": r["words"] or ""} for r in rows]


def is_waiting(image_id):
    """True while an icon is with the reviewers or back with its maker."""
    with transaction() as conn:
        return conn.execute(_SELECT + f"AND h.id = %s AND {STATUS} IN ('in_review', 'changes_needed')",
                            (image_id,)).fetchone() is not None


# ---------- changing ----------

def _load(conn, item_id):
    """The icon as it is now, locked until the transaction ends: a second
    decision waits here, then sees the first one."""
    conn.execute("SELECT pg_advisory_xact_lock(hashtext(%s))", ("icongen_item:" + item_id,))
    item = conn.execute("SELECT image_id FROM icongen_item WHERE id = %s", (item_id,)).fetchone()
    image_id = item["image_id"] if item else item_id
    # Locks the image too, so cleanup can't delete it while it is being sent.
    conn.execute("SELECT id FROM history WHERE id = %s FOR UPDATE", (image_id,))
    row = conn.execute(_SELECT + "AND h.id = %s", (image_id,)).fetchone()
    if row is None or row["id"] != item_id:
        raise FlowError(404, "This icon no longer exists.")
    return row


def _expect(row, version):
    if type(version) is not int:
        raise FlowError(400, "Missing version.")
    if row["version"] != version:
        raise FlowError(409, "This icon changed since you opened it.", status=row["status"])


def _text(data, key, limit, needed=None):
    value = data.get(key)
    value = " ".join(value.split()) if isinstance(value, str) else ""
    if needed and not value:
        raise FlowError(400, needed, field=key)
    if len(value) > limit:
        raise FlowError(400, f"Keep this under {limit} characters.", field=key)
    return value


def _details(data):
    category = data.get("category")
    out = {"name": _text(data, "name", 80, "Add a name.")}
    if category not in CATEGORIES:
        raise FlowError(400, "Choose a category.", field="category")
    out["category"] = category
    out["words"] = _text(data, "words", 300, "Add at least one search word.")
    return out


def _change(conn, row, kind, by_email, status, image_id=None, **fields):
    """Write the new state and its event. The only place a status changes."""
    image_id = image_id or row["image_id"]
    before = {f: row[f] or "" for f in FIELDS}
    before.update(status=row["status"], title=row["title"], sent_at=row["sent_at"],
                  decided_at=row["decided_at"], decided_by=row["decided_by"])
    new = {**{f: before[f] for f in FIELDS}, **fields}
    stamps = {k: fields.get(k, before[k]) for k in ("sent_at", "decided_at", "decided_by")}
    new.update(stamps, status=status, image_id=image_id, owner=row["owner"], version=row["version"] + 1)
    columns = list(new)
    try:
        conn.execute(
            f"INSERT INTO icongen_item (id, {', '.join(columns)}) VALUES (%s{', %s' * len(columns)}) "
            f"ON CONFLICT (id) DO UPDATE SET {', '.join(f'{c} = EXCLUDED.{c}' for c in columns)}",
            (row["id"], *(new[c] for c in columns)))
    except psycopg2.errors.UniqueViolation:
        raise FlowError(409, "That image already belongs to another icon.")
    conn.execute(
        "INSERT INTO icongen_event (id, item_id, image_id, version, kind, by_email, at, before, after) "
        "VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)",
        (uuid.uuid4().hex, row["id"], image_id, new["version"], kind, by_email, _now(),
         json.dumps(before), json.dumps(new)))
    return {"id": row["id"], "imageId": image_id, "status": status, "version": new["version"]}


def _set_library(conn, image_id, in_library, by_email, title):
    conn.execute("UPDATE history SET approved = %s, approved_by = %s, approved_at = %s, title = %s WHERE id = %s",
                 (in_library, by_email if in_library else None, _now() if in_library else None, title, image_id))


def _own(row, email):
    # The same answer as for a missing icon: a draft's existence is private too.
    if row["owner"] != email:
        raise FlowError(404, "This icon no longer exists.")


def submit(item_id, email, data):
    """Send for approval, or fix and send again (which needs a new image)."""
    details = _details(data)
    details["used_for"] = _text(data, "usedFor", 200, "Say where you will use it.")
    details["different"] = _text(data, "different", 300)
    with transaction() as conn:
        row = _load(conn, item_id)
        _own(row, email)
        _expect(row, data.get("version"))
        if row["status"] not in ("draft", "changes_needed"):
            raise FlowError(409, "This icon was already sent.", status=row["status"])
        image_id = str(data.get("imageId") or row["image_id"])
        if row["status"] == "changes_needed" and image_id == row["image_id"]:
            raise FlowError(400, "Make a new image before sending this again.", field="imageId")
        if image_id != row["image_id"]:
            new = conn.execute("SELECT email, kind, approved, created_at FROM history WHERE id = %s FOR UPDATE",
                               (image_id,)).fetchone()
            if not new or new["email"] != email or new["kind"] != "icon" or new["approved"]:
                raise FlowError(400, "Choose one of your own new images.", field="imageId")
            if conn.execute("SELECT 1 FROM icongen_event WHERE image_id = %s", (image_id,)).fetchone():
                raise FlowError(409, "That image was already sent.", field="imageId")
            if row["status"] == "changes_needed" and new["created_at"] < (row["decided_at"] or 0):
                raise FlowError(400, "Make a new image before sending this again.", field="imageId")
        # The reviewer's note stays, so they can check it was followed.
        return _change(conn, row, "submit", email, "in_review", image_id=image_id, sent_at=_now(), **details)


def withdraw(item_id, email, data):
    with transaction() as conn:
        row = _load(conn, item_id)
        _own(row, email)
        if row["status"] != "in_review":
            raise FlowError(409, "This icon isn't waiting for review any more.", status=row["status"])
        _expect(row, data.get("version"))
        return _change(conn, row, "withdraw", email, "draft")


def publish(item_id, email, data):
    """A reviewer's own icon goes straight into the library. The design doesn't
    ask the visual design team where it will be used, so that stays optional."""
    details = _details(data)
    details["used_for"] = _text(data, "usedFor", 200)
    details["different"] = _text(data, "different", 300)
    with transaction() as conn:
        row = _load(conn, item_id)
        _own(row, email)
        _expect(row, data.get("version"))
        if row["status"] != "draft":
            raise FlowError(409, "Only a draft can be added to the library.", status=row["status"])
        _set_library(conn, row["image_id"], True, email, details["name"])
        return _change(conn, row, "publish", email, "approved", decided_at=_now(), decided_by=email, **details)


def decide(item_id, email, data):
    """The first decision counts. A later one is told who decided, and what."""
    kind = data.get("decision")
    if kind not in DECISIONS:
        raise FlowError(400, "Choose approve, changes or exists.", field="decision")
    fields = {"reason": "", "note": "", "use_instead": ""}
    if kind == "approve":
        fields.update(_details(data))
    elif kind == "changes":
        if data.get("reason") not in REASONS:
            raise FlowError(400, "Choose a reason.", field="reason")
        fields.update(reason=data["reason"], note=_text(data, "note", 500, "Add a note for the designer."))
    else:
        fields["use_instead"] = _text(data, "useInstead", 200, "Choose the icon to use instead.")
    with transaction() as conn:
        row = _load(conn, item_id)
        if row["status"] != "in_review":
            if row["status"] == "draft":
                raise FlowError(409, "The designer took this icon back.", status="draft")
            raise FlowError(409, "Another reviewer already decided on this icon.", status=row["status"],
                            decidedBy=(row["approved_by"] if row["approved"] else row["decided_by"]) or "")
        _expect(row, data.get("version"))
        if kind == "exists" and not _in_library(conn, fields["use_instead"], row["image_id"]):
            raise FlowError(400, "Choose an icon that is in the library.", field="useInstead")
        if kind == "approve":
            _set_library(conn, row["image_id"], True, email, fields["name"])
        return _change(conn, row, kind, email, DECISIONS[kind], decided_at=_now(), decided_by=email, **fields)


def remove(item_id, email, data):
    """Take an approved icon out of the library. It goes back to In review."""
    with transaction() as conn:
        row = _load(conn, item_id)
        if row["status"] != "approved":
            raise FlowError(409, "This icon isn't in the library.", status=row["status"])
        _expect(row, data.get("version"))
        _set_library(conn, row["image_id"], False, email, row["title"])
        return _change(conn, row, "remove", email, "in_review", sent_at=_now(), decided_at=None, decided_by=None,
                       name=row["name"] or row["title"] or "")


def undo(item_id, email, data):
    """Take back your own last decision, as long as nothing has happened since."""
    with transaction() as conn:
        row = _load(conn, item_id)
        _expect(row, data.get("version"))
        last = conn.execute("SELECT kind, by_email, before, after FROM icongen_event WHERE item_id = %s AND version = %s",
                            (item_id, row["version"])).fetchone()
        if not last or last["kind"] not in UNDOABLE or json.loads(last["after"])["status"] != row["status"]:
            raise FlowError(409, "There is nothing to undo.", status=row["status"])
        if last["by_email"] != email:
            raise FlowError(403, "Only the person who decided can undo it.")
        before = json.loads(last["before"])
        title, status = before.pop("title"), before.pop("status")
        if (status == "approved") != row["approved"]:
            _set_library(conn, row["image_id"], status == "approved", email, title)
        return _change(conn, row, "undo", email, status, **before)


_asset_keys = None


def _in_library(conn, key, not_image_id):
    """`key` as the library uses it: a manifest key, or h:<id> for an approved icon."""
    global _asset_keys
    if key.startswith("h:"):
        return key[2:] != not_image_id and conn.execute(
            "SELECT 1 FROM history WHERE id = %s AND kind = 'icon' AND approved", (key[2:],)).fetchone() is not None
    if _asset_keys is None:
        with open(paths.STYLE03_MANIFEST, encoding="utf-8") as f:
            _asset_keys = {k for group in json.load(f).values() if isinstance(group, dict) for k in group}
    return key in _asset_keys

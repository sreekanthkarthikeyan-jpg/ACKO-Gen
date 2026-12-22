"""
Icon Gen only: making icons as a server job, so closing the tab doesn't lose them.

The browser builds the prompt with the unchanged prompt engine
(web/icongen/engine.js) and sends it here with the references. Then it starts
each view with its own request:

  POST /api/icongen/requests                         keep the request; nothing runs yet
  POST /api/icongen/requests/<id>/views/<n>/run      make and save one view

`run` answers when the image is saved, but nobody has to wait for the answer:
it finishes even if the browser has gone, and GET /api/icongen/requests/<id>
says how far it got. One request per view also gives each view the whole 300
seconds Vercel allows, and lets one fail without the other.

icongen_request  what was asked: references, prompt, settings. Deleted after
                 30 days, with any image somebody uploaded.
icongen_view     one per image. States: queued, generating, done, failed,
                 cancelled. A finished view is an ordinary `history` row, so
                 it shows in My works like any other draft.
"""
import base64
import io
import json
import os
import re
import threading
import time
import urllib.error
import urllib.request
import uuid

import blob_store
import db
import history_store
import icongen_flow as flow
import paths
from icongen_flow import FlowError

# The model and settings today's page uses (web/icongen/api.js).
MODEL_ID, MODEL_NAME = "gpt-image-2.5-sunburst", "GPT Image 2.5"
IMAGE_SETTINGS = {"model": MODEL_ID, "n": "1", "size": "1024x1024", "quality": "high",
                  "background": "transparent", "output_format": "png"}
OPENAI_IMAGES = "https://api.openai.com/v1/images/"

MAX_REFS, MAX_VIEWS, MAX_NEW_VIEWS = 2, 8, 2
MAX_PROMPT, MAX_FULL_PROMPT = 300, 40_000
MAX_UPLOAD = 2_000_000  # bytes, after decoding
MAX_BODY = 4_300_000    # Vercel refuses anything over 4.5 MB
KEEP_DAYS = 30
# Vercel stops a request at 300 seconds, so the image must arrive with time left
# to save it. A view still "generating" after STALE_S was cut off.
IMAGE_TIMEOUT_S, STALE_S = 270, 320
WAITING = ("queued", "generating")
TOO_LONG = "This took too long and was stopped. Try again."

_ready = False
_lock = threading.Lock()


class DrawError(Exception):
    """A failed image, in words for the person who asked for it."""


def init_db():
    global _ready
    if _ready:
        return
    with _lock:
        if _ready:
            return
        with flow.transaction() as conn:
            # Two servers starting together would both try to create the tables.
            conn.execute("SELECT pg_advisory_xact_lock(hashtext('icongen_generate_tables'))")
            conn.execute("""
                CREATE TABLE IF NOT EXISTS icongen_request (
                    id         TEXT PRIMARY KEY,
                    owner      TEXT NOT NULL,
                    prompt     TEXT NOT NULL,
                    refs       TEXT NOT NULL,
                    settings   TEXT NOT NULL,
                    created_at BIGINT NOT NULL
                )
            """)
            conn.execute("CREATE INDEX IF NOT EXISTS idx_icongen_request_owner ON icongen_request(owner, created_at)")
            conn.execute("""
                CREATE TABLE IF NOT EXISTS icongen_view (
                    request_id  TEXT NOT NULL REFERENCES icongen_request(id) ON DELETE CASCADE,
                    n           INTEGER NOT NULL,
                    label       TEXT NOT NULL,
                    full_prompt TEXT NOT NULL,
                    images      TEXT NOT NULL,
                    based_on    INTEGER,
                    change      TEXT NOT NULL DEFAULT '',
                    state       TEXT NOT NULL,
                    attempt     INTEGER NOT NULL DEFAULT 1,
                    started_at  BIGINT,
                    image_id    TEXT,
                    error       TEXT NOT NULL DEFAULT '',
                    PRIMARY KEY (request_id, n)
                )
            """)
        _ready = True


# ---------- what the browser gets ----------

def _expire(conn, request_id):
    conn.execute(
        "UPDATE icongen_view SET state = 'failed', error = %s "
        "WHERE request_id = %s AND state = 'generating' AND started_at < %s",
        (TOO_LONG, request_id, flow._now() - STALE_S * 1000))


def _request(conn, request_id, email):
    row = conn.execute("SELECT * FROM icongen_request WHERE id = %s AND owner = %s", (request_id, email)).fetchone()
    if row is None:
        raise FlowError(404, "This request no longer exists. Requests are kept for 30 days.")
    return row


def _show(conn, row):
    _expire(conn, row["id"])
    views = conn.execute(
        "SELECT v.*, h.image_url FROM icongen_view v LEFT JOIN history h ON h.id = v.image_id "
        "WHERE v.request_id = %s ORDER BY v.n", (row["id"],)).fetchall()
    now = flow._now()
    icons = flow.icons(conn, [v["image_id"] for v in views if v["image_id"]])
    out = []
    for v in views:
        gone = v["state"] == "done" and not v["image_url"]
        out.append({
            "n": v["n"], "label": v["label"], "basedOn": v["based_on"], "change": v["change"],
            "state": "failed" if gone else v["state"], "attempt": v["attempt"],
            "error": "This draft was deleted." if gone else v["error"],
            "imageId": v["image_id"], "image": v["image_url"], "icon": icons.get(v["image_id"]),
            "seconds": max(0, (now - v["started_at"]) // 1000) if v["state"] == "generating" else 0,
        })
    return {"id": row["id"], "prompt": row["prompt"], "refs": json.loads(row["refs"]),
            "settings": json.loads(row["settings"]), "createdAt": row["created_at"], "views": out}


def get(request_id, email):
    init_db()
    with flow.transaction() as conn:
        return _show(conn, _request(conn, request_id, email))


def latest(email):
    """The last request from the past day, so work started in a closed tab can be found."""
    init_db()
    with flow.transaction() as conn:
        row = conn.execute(
            "SELECT r.id, r.prompt, r.refs FROM icongen_request r WHERE owner = %s AND created_at > %s "
            "AND EXISTS (SELECT 1 FROM icongen_view v WHERE v.request_id = r.id AND v.state <> 'cancelled') "
            "ORDER BY created_at DESC LIMIT 1", (email, flow._now() - 86_400_000)).fetchone()
        if row is None:
            return None
        _expire(conn, row["id"])
        states = [v["state"] for v in conn.execute(
            "SELECT state FROM icongen_view WHERE request_id = %s", (row["id"],)).fetchall()]
    return {"id": row["id"], "title": _title(row), "working": any(s in WAITING for s in states),
            "done": states.count("done")}


def _title(row):
    return row["prompt"] or " + ".join(r["name"] for r in json.loads(row["refs"]))


def works(email):
    """My works: finished icons, views that didn't generate, and requests still being made."""
    init_db()
    items = flow.mine(email)
    with flow.transaction() as conn:
        conn.execute(
            "UPDATE icongen_view v SET state = 'failed', error = %s FROM icongen_request r "
            "WHERE r.id = v.request_id AND r.owner = %s AND v.state = 'generating' AND v.started_at < %s",
            (TOO_LONG, email, flow._now() - STALE_S * 1000))
        rows = conn.execute(
            "SELECT v.request_id, v.n, v.state, v.image_id, v.error, r.prompt, r.refs, r.created_at "
            "FROM icongen_view v JOIN icongen_request r ON r.id = v.request_id "
            "WHERE r.owner = %s AND v.state <> 'cancelled' ORDER BY r.created_at DESC, v.n", (email,)).fetchall()
    count, place, failed, making = {}, {}, [], {}
    for r in rows:
        count[r["request_id"]] = count.get(r["request_id"], 0) + 1
        if r["image_id"]:
            place[r["image_id"]] = r
        elif r["state"] == "failed":
            failed.append({"requestId": r["request_id"], "view": r["n"], "title": _title(r), "error": r["error"],
                           "createdAt": r["created_at"]})
        elif r["created_at"] > flow._now() - 86_400_000:
            made = making.setdefault(r["request_id"], {"id": r["request_id"], "title": _title(r), "count": 0})
            made["count"] += 1
    for item in items:
        at = place.get(item["imageId"])
        item.update(requestId=at["request_id"] if at else None, view=at["n"] if at else None,
                    views=count[at["request_id"]] if at else 1, title=_title(at) if at else item["prompt"])
    for f in failed:
        f["views"] = count[f["requestId"]]
    return {"items": items, "failed": failed, "making": list(making.values())}


def reviewing():
    """The review queue, with the names of what each icon was made from while its request is kept."""
    init_db()
    items = flow.queue()
    with flow.transaction() as conn:
        rows = conn.execute("SELECT v.image_id, r.refs FROM icongen_view v JOIN icongen_request r ON r.id = v.request_id "
                            "WHERE v.image_id = ANY(%s) ORDER BY r.created_at DESC", ([i["imageId"] for i in items],)).fetchall()
    # Reopening an old icon makes a request without references, so the oldest request wins.
    refs = {r["image_id"]: [ref["name"] for ref in json.loads(r["refs"])] for r in rows}
    return [{**item, "madeFrom": refs.get(item["imageId"], [])} for item in items]


def open_icon(item_id, email):
    """The request an icon belongs to, so it can be sent or fixed in Create. Icons made on today's page, or
    whose request is full or was deleted after 30 days, get a new one with the icon as its first view."""
    init_db()
    with flow.transaction() as conn:
        icon = flow._load(conn, item_id)
        flow._own(icon, email)
        at = conn.execute(
            "SELECT v.request_id, v.n, (SELECT count(*) FROM icongen_view o WHERE o.request_id = v.request_id) AS views "
            "FROM icongen_view v JOIN icongen_request r ON r.id = v.request_id "
            "WHERE v.image_id = %s AND r.owner = %s ORDER BY r.created_at DESC LIMIT 1", (icon["image_id"], email)).fetchone()
        if at and (at["views"] < MAX_VIEWS or icon["status"] != "changes_needed"):
            return {"id": at["request_id"], "view": at["n"]}
        request_id = uuid.uuid4().hex
        # What follows the dash is a change made to an earlier image, not part of the request.
        prompt = " ".join((icon["prompt"] or icon["name"] or "").split(" — ")[0].split())[:MAX_PROMPT]
        conn.execute("INSERT INTO icongen_request (id, owner, prompt, refs, settings, created_at) "
                     "VALUES (%s, %s, %s, '[]', '{}', %s)", (request_id, email, prompt, flow._now()))
        conn.execute("INSERT INTO icongen_view (request_id, n, label, full_prompt, images, state, image_id) "
                     "VALUES (%s, 1, 'Made earlier', '', '[]', 'done', %s)", (request_id, icon["image_id"]))
        return {"id": request_id, "view": 1}


# ---------- asking ----------

def _clean(value, limit, what, needed=False):
    value = " ".join(value.split()) if isinstance(value, str) else ""
    if needed and not value:
        raise FlowError(400, f"Missing {what}.")
    if len(value) > limit:
        raise FlowError(400, f"Keep the {what} under {limit} characters.")
    return value


def _exact(value):
    """The engine's prompt, kept word for word and space for space."""
    if not isinstance(value, str) or not value.strip():
        raise FlowError(400, "Missing full prompt.")
    if len(value) > MAX_FULL_PROMPT:
        raise FlowError(400, "That prompt is too long.")
    return value


_manifest = None


def _library_url(conn, key, email):
    """Where a library icon's image is. Browsers send keys, never addresses, so
    the server only ever opens images it already knows."""
    global _manifest
    if key.startswith("h:"):
        row = conn.execute("SELECT image_url FROM history WHERE id = %s AND kind = 'icon' AND (approved OR email = %s)",
                           (key[2:], email)).fetchone()
        return row and row["image_url"]
    if _manifest is None:
        with open(paths.STYLE03_MANIFEST, encoding="utf-8") as f:
            _manifest = {k: v.get("ref") or v.get("original") for group in json.load(f).values()
                         if isinstance(group, dict) for k, v in group.items() if isinstance(v, dict)}
    return _manifest.get(key)


def _upload_bytes(data):
    from PIL import Image
    match = re.fullmatch(r"data:image/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)", data)
    try:
        raw = base64.b64decode(match[2], validate=True)
        if len(raw) > MAX_UPLOAD:
            raise FlowError(400, "That image is too large. Use one under 2 MB.")
        with Image.open(io.BytesIO(raw)) as im:
            if im.format not in ("PNG", "JPEG", "WEBP") or max(im.size) > 4096:
                raise ValueError
            im.verify()
    except FlowError:
        raise
    except Exception:
        raise FlowError(400, "Upload a PNG, JPG or WebP. Your prompt is still here.", field="refs")
    return raw


def _references(conn, refs, email):
    if not isinstance(refs, list) or len(refs) > MAX_REFS:
        raise FlowError(400, "Use up to 2 references.", field="refs")
    out = []
    for ref in refs:
        if not isinstance(ref, dict):
            raise FlowError(400, "Invalid reference.")
        item = {"name": _clean(ref.get("name"), 120, "reference name", needed=True), "auto": ref.get("auto") is True}
        if isinstance(ref.get("data"), str):
            _upload_bytes(ref["data"])
            item["data"] = ref["data"]
        else:
            key = str(ref.get("key") or "")
            if not _library_url(conn, key, email):
                raise FlowError(400, f"{item['name']} is no longer in the library. Remove it and try again.", field="refs")
            item["key"] = key
        out.append(item)
    return out


def _room(conn, email, count):
    """Images being made count towards the daily limit too, so pressing twice can't pass it."""
    limit = int(os.environ.get("DAILY_GENERATION_LIMIT", "100"))
    conn.execute("SELECT pg_advisory_xact_lock(hashtext(%s))", ("icongen_limit:" + email,))
    waiting = conn.execute(
        "SELECT COUNT(*) AS c FROM icongen_view v JOIN icongen_request r ON r.id = v.request_id "
        "WHERE r.owner = %s AND v.state IN ('queued', 'generating') AND r.created_at > %s",
        (email, flow._now() - 86_400_000)).fetchone()["c"]
    used = history_store.count_today(email) + waiting
    if used + count > limit:
        left = max(0, limit - used)
        raise FlowError(429, f"You have {left} of {limit} images left today." if left
                        else f"You have used all {limit} images for today. Try again tomorrow.", used=used, limit=limit)


def _add_view(conn, request_id, n, label, full_prompt, images, based_on=None, change=""):
    conn.execute("INSERT INTO icongen_view (request_id, n, label, full_prompt, images, based_on, change, state) "
                 "VALUES (%s, %s, %s, %s, %s, %s, %s, 'queued')",
                 (request_id, n, label, full_prompt, json.dumps(images), based_on, change))


def create(email, data):
    init_db()
    prompt = _clean(data.get("prompt"), MAX_PROMPT, "prompt")
    views, settings = data.get("views"), data.get("settings")
    if not isinstance(views, list) or not 1 <= len(views) <= MAX_NEW_VIEWS or not all(isinstance(v, dict) for v in views):
        raise FlowError(400, "Ask for 1 or 2 images.")
    if not isinstance(settings, dict) or len(json.dumps(settings)) > 1000:
        raise FlowError(400, "Invalid settings.")
    with flow.transaction() as conn:
        refs = _references(conn, data.get("refs"), email)
        if not prompt and not refs:
            raise FlowError(400, "Add a reference or write a prompt first.")
        _room(conn, email, len(views))
        row = {"id": uuid.uuid4().hex, "owner": email, "prompt": prompt, "refs": json.dumps(refs),
               "settings": json.dumps(settings), "created_at": flow._now()}
        conn.execute(f"INSERT INTO icongen_request ({', '.join(row)}) VALUES ({', '.join(['%s'] * len(row))})",
                     tuple(row.values()))
        for n, view in enumerate(views, 1):
            images = view.get("images")
            if not isinstance(images, list) or sorted(images, key=str) != list(range(len(refs))):
                raise FlowError(400, "Invalid view.")
            _add_view(conn, row["id"], n, _clean(view.get("label"), 120, "view label", needed=True),
                      _exact(view.get("prompt")), images)
        return _show(conn, row)


def refine(request_id, email, data):
    """One more view, made from an existing one. The others stay."""
    init_db()
    change = _clean(data.get("change"), MAX_PROMPT, "change")
    if not change:
        raise FlowError(400, "Say what should change.", field="change")
    full_prompt = _exact(data.get("prompt"))
    with flow.transaction() as conn:
        row = _request(conn, request_id, email)
        _room(conn, email, 1)
        views = conn.execute("SELECT n, state, image_id FROM icongen_view WHERE request_id = %s ORDER BY n FOR UPDATE",
                             (request_id,)).fetchall()
        base = next((v for v in views if v["n"] == data.get("view") and v["state"] == "done"), None)
        if base is None:
            raise FlowError(400, "Choose a finished view first.")
        if len(views) >= MAX_VIEWS:
            raise FlowError(400, f"A request can have {MAX_VIEWS} views. Start a new icon to make more.")
        _add_view(conn, request_id, views[-1]["n"] + 1, f"Refined from View {base['n']}", full_prompt,
                  ["h:" + base["image_id"]], based_on=base["n"], change=change)
        return _show(conn, row)


def retry(request_id, n, email):
    init_db()
    with flow.transaction() as conn:
        row = _request(conn, request_id, email)
        _expire(conn, request_id)
        _room(conn, email, 1)
        conn.execute("UPDATE icongen_view SET state = 'queued', error = '', image_id = NULL, started_at = NULL, "
                     "attempt = attempt + 1 WHERE request_id = %s AND n = %s AND state = 'failed'", (request_id, n))
        return _show(conn, row)


def cancel(request_id, email):
    """Stops waiting. An image already being made is thrown away when it arrives."""
    init_db()
    with flow.transaction() as conn:
        row = _request(conn, request_id, email)
        conn.execute("UPDATE icongen_view SET state = 'cancelled' WHERE request_id = %s AND state IN ('queued', 'generating')",
                     (request_id,))
        return _show(conn, row)


# ---------- making ----------

def run(request_id, n, email):
    """Makes one queued view and saves it. A second call for the same view does nothing."""
    init_db()
    with flow.transaction() as conn:
        row = _request(conn, request_id, email)
        view = conn.execute(
            "UPDATE icongen_view SET state = 'generating', started_at = %s "
            "WHERE request_id = %s AND n = %s AND state = 'queued' RETURNING *",
            (flow._now(), request_id, n)).fetchone()
        if view is None:
            return _show(conn, row)
        refs = json.loads(row["refs"])
        images = []
        for image in json.loads(view["images"]):
            ref = refs[image] if type(image) is int else {"key": image}
            images.append(_upload_bytes(ref["data"]) if "data" in ref else _library_url(conn, ref["key"], email))
    # No transaction is open from here until the image is back: that can take minutes.
    try:
        url, saved = _make(view, row, images)
    except DrawError as e:
        _finish(view, "failed", error=str(e))
        return get(request_id, email)
    except Exception as e:
        print(f"[icongen] view {request_id}/{n} failed: {e}")
        _finish(view, "failed", error="Something went wrong. Try again.")
        return get(request_id, email)
    prompt = row["prompt"] or " + ".join(r["name"] for r in refs)
    parent = None
    if view["based_on"]:
        prompt = f"{prompt} — {view['change']}"  # how today's page names a changed icon
        parent = json.loads(view["images"])[0][2:]
    try:
        image_id = history_store.add_history_row(
            email, url, "image/png", kind="icon", prompt=prompt, full_prompt=view["full_prompt"],
            model=MODEL_NAME if saved else "Sample image", model_id=MODEL_ID if saved else "sample",
            batch_id=request_id, variant_of=parent)
        kept = _finish(view, "done", image_id=image_id)
    except Exception as e:
        print(f"[icongen] could not record {url}: {e}")
        db.get_conn().rollback()
        _discard(url, saved)
        _finish(view, "failed", error="The image was made but couldn’t be saved. Try again.")
        return get(request_id, email)
    if not kept:  # Cancelled while it was being made.
        history_store.delete_history_row(image_id)
        _discard(url, saved)
    return get(request_id, email)


def _finish(view, state, image_id=None, error=""):
    """False when the view was cancelled, timed out or started again meanwhile."""
    with flow.transaction() as conn:
        return conn.execute(
            "UPDATE icongen_view SET state = %s, image_id = %s, error = %s "
            "WHERE request_id = %s AND n = %s AND attempt = %s AND state = 'generating'",
            (state, image_id, error, view["request_id"], view["n"], view["attempt"])).rowcount > 0


def _discard(url, saved):
    key = blob_store.key_from_url(url) if saved else None
    if key:
        try:
            blob_store.delete_icongen_key(key)
        except Exception as e:
            print(f"[icongen] could not delete {key}: {e}")


def _make(view, row, images):
    """The new image's address, and whether it is a file of ours."""
    if samples():
        return _sample(view, images), False
    key = os.environ.get("OPENAI_API_KEY", "")
    if not key:
        raise DrawError("Image generation isn’t set up on this server yet. Ask the Icon Gen team.")
    png = _draw(key, view["full_prompt"], [i if isinstance(i, bytes) else _fetch(i) for i in images])
    try:
        return blob_store.upload_icongen(png, "image/png", f"generated/icon-{uuid.uuid4().hex[:10]}.png"), True
    except Exception as e:
        print(f"[icongen] could not save an image: {e}")
        raise DrawError("The image was made but couldn’t be saved. Try again.")


def _fetch(url):
    try:
        if not url:
            raise ValueError("no address")
        with urllib.request.urlopen(url, timeout=30) as r:
            return r.read()
    except Exception as e:
        print(f"[icongen] could not read a reference: {e}")
        raise DrawError("A reference image couldn’t be read. Try again, or use a different one.")


def _draw(key, prompt, images):
    fields = {**IMAGE_SETTINGS, "prompt": prompt}
    if images:
        body, content_type = _form(fields, images)
    else:
        body, content_type = json.dumps({**fields, "n": 1}).encode(), "application/json"
    request = urllib.request.Request(OPENAI_IMAGES + ("edits" if images else "generations"), data=body, method="POST",
                                     headers={"Content-Type": content_type, "Authorization": f"Bearer {key}"})
    try:
        with urllib.request.urlopen(request, timeout=IMAGE_TIMEOUT_S) as r:
            return base64.b64decode(json.load(r)["data"][0]["b64_json"])
    except urllib.error.HTTPError as e:
        print(f"[icongen] image service answered {e.code}: {e.read()[:300]!r}")
        if e.code == 400:
            raise DrawError("The image service refused this request. Change the prompt or a reference, then try again.")
        if e.code == 429:
            raise DrawError("The image service is busy. Wait a minute, then try again.")
        if e.code in (401, 403):
            raise DrawError("Icon Gen can’t reach the image service. Ask the Icon Gen team to check its key.")
        raise DrawError("The image service had a problem. Try again.")
    except (KeyError, IndexError, TypeError, ValueError) as e:
        print(f"[icongen] unexpected answer from the image service: {e}")
        raise DrawError("No image came back. Try again.")
    except OSError as e:
        print(f"[icongen] image service unreachable: {e}")
        raise DrawError("The image service didn’t answer in time. Try again.")


def _form(fields, images):
    """multipart/form-data, with the images in order: the prompt calls them IMAGE 1 and IMAGE 2."""
    mark = "----IconGen" + uuid.uuid4().hex
    parts = [f'--{mark}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode() for k, v in fields.items()]
    for i, raw in enumerate(images, 1):
        mime = ("image/webp" if raw[8:12] == b"WEBP" else "image/jpeg" if raw[:2] == b"\xff\xd8" else "image/png")
        parts.append(f'--{mark}\r\nContent-Disposition: form-data; name="image[]"; filename="reference-{i}.png"\r\n'
                     f"Content-Type: {mime}\r\n\r\n".encode() + raw + b"\r\n")
    return b"".join(parts) + f"--{mark}--\r\n".encode(), f"multipart/form-data; boundary={mark}"


# ---------- sample images, for trying the screens without a key ----------

def samples():
    """Only when asked for, only without a key, and never on Vercel."""
    return (os.environ.get("ICONGEN_SAMPLE_IMAGES") == "1" and not os.environ.get("OPENAI_API_KEY")
            and not os.environ.get("VERCEL"))


def _sample(view, images):
    """A library icon in place of a new one. "fail" in the prompt shows a failure, "fail one" only on the second view."""
    time.sleep(float(os.environ.get("ICONGEN_SAMPLE_SECONDS", "4")) + 1.5 * (view["n"] - 1))
    asked = view["full_prompt"].lower()
    if view["attempt"] == 1 and re.search(r"\bfail\b", asked) and ("fail one" not in asked or view["n"] == 2):
        raise DrawError("The image service had a problem. Try again.")
    known = [i for i in images if isinstance(i, str)]
    return known[0] if known else _library_url(None, ("Canonical_Umbrella", "Canonical_House_Home")[view["n"] % 2], "")


# ---------- cleaning up ----------

def delete_old():
    """Requests hold uploaded images, so they aren't kept longer than drafts."""
    init_db()
    with flow.transaction() as conn:
        return conn.execute("DELETE FROM icongen_request WHERE created_at < %s",
                            (flow._now() - KEEP_DAYS * 86_400_000,)).rowcount

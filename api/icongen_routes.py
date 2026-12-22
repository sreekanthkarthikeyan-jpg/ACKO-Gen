"""
Icon Gen only: the addresses for the approval flow (rules in icongen_flow.py)
and for making icons (icongen_generate.py).

GET   /api/icongen/me                    who you are, whether you may use Icon Gen, and whether you review
POST  /api/icongen/access                ask an Admin for access
GET   /api/icongen/mine                  My works: your icons, failed views, and what is being made
GET   /api/icongen/drafts/<image id>     your unapproved icon as a file, with a draft mark
GET   /api/icongen/approved              approved icons for the library
GET   /api/icongen/queue                 reviewers: waiting icons, oldest first
POST  /api/icongen/items/<id>/submit     send for approval, or fix and send again
POST  /api/icongen/items/<id>/open       the request it came from, to send or fix it in Create
POST  /api/icongen/items/<id>/withdraw   take back before a decision
POST  /api/icongen/items/<id>/publish    reviewers: add your own icon
POST  /api/icongen/items/<id>/decide     reviewers: approve, changes or exists
POST  /api/icongen/items/<id>/remove     reviewers: take out of the library
POST  /api/icongen/items/<id>/undo       reviewers: undo your last decision
GET, POST  /admin/icongen/reviewers      Admins: list, add or remove reviewers

POST  /api/icongen/requests                      ask for 1 or 2 images
GET   /api/icongen/requests/latest               your last request from the past day
GET   /api/icongen/requests/<id>                 one of your requests, and how far it is
POST  /api/icongen/requests/<id>/refine          one more view, made from another
POST  /api/icongen/requests/<id>/cancel          stop waiting
POST  /api/icongen/requests/<id>/views/<n>/run   make one view; finishes without the browser
POST  /api/icongen/requests/<id>/views/<n>/retry put a failed view back in line

Every item change sends the `version` it was looking at, so a stale screen can't
overwrite a newer decision.
"""
import json
import re

import blob_store
import history_store
import icongen_flow as flow
import icongen_generate as generate
from icongen_draft import draft_file
import user_store

READS = {"/api/icongen/me", "/api/icongen/mine", "/api/icongen/approved", "/api/icongen/queue"}
# Browsing needs only a sign-in, like the rest of the library. These skip the
# access check because failing it files an access request for that person.
OPEN_READS = {"/api/icongen/me", "/api/icongen/approved"}
ACCESS = "/api/icongen/access"
REVIEWERS = "/admin/icongen/reviewers"
ITEM = re.compile(r"/api/icongen/items/([A-Za-z0-9_-]{1,64})/(submit|open|withdraw|publish|decide|remove|undo)")
DRAFT = re.compile(r"/api/icongen/drafts/([A-Za-z0-9_-]{1,64})")
REQUESTS = "/api/icongen/requests"
REQUEST = re.compile(REQUESTS + r"/([a-z0-9]{1,64})(?:/(refine|cancel)|/views/(\d{1,2})/(run|retry))?")
MAKER_ACTIONS = {"submit", "open", "withdraw"}
MAX_BODY = 64 * 1024


def handle(request, method, sign_in, check_access):
    """Answers the request and returns True, or returns False if it isn't ours."""
    path = request.path.split("?", 1)[0]
    item = ITEM.fullmatch(path)
    asked = path == REQUESTS or REQUEST.fullmatch(path)
    draft = DRAFT.fullmatch(path) if method == "GET" else None
    if not (path == REVIEWERS or asked or draft or (method == "GET" and path in READS) or (method == "POST" and (item or path == ACCESS))):
        return False
    try:
        raw = _read_body(request, generate.MAX_BODY if path == REQUESTS else MAX_BODY) if method == "POST" else b""
        signed_in, email = sign_in(request.headers.get("x-session-token", ""))
        if not signed_in:
            raise flow.FlowError(401, "Not signed in.")
        if path == REVIEWERS:
            reply = _reviewers(raw, method, email)
        elif path == ACCESS:
            user_store.get_or_create_user(email)
            user_store.mark_pending(email)
            reply = _access(email)
        elif path in OPEN_READS:
            reply = _read(path, email)
        else:
            allowed, refusal = check_access(email, flow.ALLOWED)
            if not allowed:
                request.send_json(403, refusal)
                return True
            reply = (_draft(draft[1], email) if draft else _generate(raw, method, path, email) if asked
                     else _act(raw, item, email) if item else _read(path, email))
    except flow.FlowError as e:
        request.send_json(e.code, {"error": e.message, **e.extra})
        return True
    except Exception as e:
        print(f"[icongen] {method} {path} failed: {e}")
        request.send_json(500, {"error": "Something went wrong. Try again."})
        return True
    try:
        if isinstance(reply, bytes):
            _send_png(request, reply)
        else:
            request.send_json(200, reply)
    except (BrokenPipeError, ConnectionResetError):
        pass  # They closed the tab. The work is saved.
    return True


def _draft(image_id, email):
    url = flow.draft_url(image_id, email)
    try:
        return draft_file(generate._fetch(url))
    except Exception as e:
        print(f"[icongen] could not make a draft file for {image_id}: {e}")
        raise flow.FlowError(502, "The draft didn’t download. Try again.")


def _send_png(request, body):
    request.send_response(200)
    request.send_header("Content-Type", "image/png")
    request.send_header("Cache-Control", "no-store")
    request.send_header("Content-Length", str(len(body)))
    request.send_cors()
    request.end_headers()
    request.wfile.write(body)


def _read_body(request, limit):
    """Read before anything is refused: a browser still sending an upload when the
    answer comes sees a dropped connection, not "sign in again"."""
    try:
        length = int(request.headers.get("Content-Length", 0))
    except ValueError:
        length = -1
    if not 0 <= length <= limit:
        request.close_connection = True
        raise flow.FlowError(400, "That is too large to send. Use a smaller image." if length > limit
                             else "Invalid request body.")
    return request.rfile.read(length)


def _json(raw):
    try:
        data = json.loads(raw or b"{}")
    except ValueError:
        data = None
    if not isinstance(data, dict):
        raise flow.FlowError(400, "Invalid request body.")
    return data


def _need_reviewer(email):
    if not flow.is_reviewer(email):
        raise flow.FlowError(403, "Only Icon Gen reviewers can do this.")


def _reviewers(raw, method, email):
    if user_store.get_permission(email) != "Admin":
        raise flow.FlowError(403, "Admin access required.")
    if method == "POST":
        data = _json(raw)
        who = data.get("email")
        if not isinstance(who, str) or not who.strip() or type(data.get("reviewer")) is not bool:
            raise flow.FlowError(400, "Send an email, and reviewer as true or false.")
        flow.set_reviewer(who, data["reviewer"], email)
    return {"reviewers": flow.list_reviewers()}


def _access(email):
    user = user_store.get_user(email)
    return {"access": bool(user) and user["permission"] in flow.ALLOWED, "requested": bool(user) and user["requestPending"]}


def _read(path, email):
    if path.endswith("/me"):
        return {"email": email, **_access(email), "reviewer": flow.is_reviewer(email), "samples": generate.samples()}
    if path.endswith("/mine"):
        return generate.works(email)
    if path.endswith("/approved"):
        return {"items": flow.approved()}
    _need_reviewer(email)
    return {"items": generate.reviewing()}


def _generate(raw, method, path, email):
    if path == REQUESTS:
        if method != "POST":
            raise flow.FlowError(405, "Send a request to make an icon.")
        return generate.create(email, _json(raw))
    request_id, action, n, step = REQUEST.fullmatch(path).groups()
    if method == "GET":
        if action or step:
            raise flow.FlowError(405, "This address only takes changes.")
        return {"request": generate.latest(email)} if request_id == "latest" else generate.get(request_id, email)
    if not (action or step):
        raise flow.FlowError(405, "This address is read only.")
    data = _json(raw)
    if action == "refine":
        return generate.refine(request_id, email, data)
    if action == "cancel":
        return generate.cancel(request_id, email)
    return getattr(generate, step)(request_id, int(n), email)


def _act(raw, item, email):
    item_id, action = item.groups()
    data = _json(raw)
    if action not in MAKER_ACTIONS:
        _need_reviewer(email)
    if action == "open":
        return generate.open_icon(item_id, email)
    result = getattr(flow, action)(item_id, email, data)
    if action in ("publish", "decide", "remove", "undo"):
        _refresh_cache(result["imageId"])
    return result


def _refresh_cache(image_id):
    """Browsers keep library icons for a year and drafts for 30 days. Best effort."""
    try:
        row = history_store.get_history_row(image_id)
        key = blob_store.key_from_url(row["imageUrl"])
        if key:
            blob_store.set_icongen_cache(key, blob_store.ICONGEN_CACHE_CONTROL if row["approved"]
                                         else blob_store.ICONGEN_DRAFT_CACHE_CONTROL)
    except Exception as e:
        print(f"[icongen] could not update cache header for {image_id}: {e}")

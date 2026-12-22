#!/usr/bin/env python3
"""
CORS proxy + app backend for ACKO Image Generator.
Relays browser requests → api.magnific.com, adding CORS headers.
Also gates access behind a simple @acko.tech email login.
Run: scripts/start.sh (or python3 api/main.py) and open the printed address.
Deployed on Render as a normal long-running process (no serverless entry
point needed). Persistent state lives in Postgres (db.py, e.g. Neon) and
Supabase Storage (blob_store.py) — Render's own filesystem is NOT durable
across restarts/redeploys/sleep on the free tier, so nothing here writes to
local disk for anything that needs to survive.
"""
import json
import time
import hmac
import base64
import hashlib
import secrets
import uuid
import threading
import urllib.request
import urllib.error
import urllib.parse
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
import os
import sys

# On Vercel, this file is imported directly by its absolute path without its
# own directory being added to sys.path first, so the plain sibling imports
# below (import db, import blob_store, ...) would otherwise raise
# ModuleNotFoundError at runtime even though they resolve fine locally and
# on Render (both invoke this file in a way that already puts api/ on the
# path). Harmless no-op there since the entry is already present.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))


def load_env_file(path):
    """Minimal .env parser (stdlib only) — sets os.environ from KEY=VALUE lines,
    without overriding anything already set in the real environment."""
    try:
        with open(path, "r") as f:
            for line in f:
                line = line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                key, _, value = line.partition("=")
                key, value = key.strip(), value.strip()
                if key and key not in os.environ:
                    os.environ[key] = value
    except FileNotFoundError:
        pass


# MUST run before the sibling imports below: db.py and blob_store.py read
# DATABASE_URL / SUPABASE_* at module scope, so anything loaded after them is
# already too late. Deployments set these in the dashboard instead, where the
# .env file simply doesn't exist and this is a no-op.
import paths
load_env_file(paths.ENV_FILE)

import db
import blob_store
import user_store
import catalogue_db
import catalogue_validation
import catalogue_prompt_builder
import acko_mcp_server
import character_store
import history_store
import collection_store
import feedback_store
import icongen_cleanup
import icongen_flow
import icongen_routes
import icongen_state

PORT = int(os.environ.get("PORT", 3458))
MAGNIFIC_BASE = "https://api.magnific.com"
OPENAI_BASE = "https://api.openai.com"
REMOVE_BG_API = "https://api.remove.bg/v1.0/removebg"
# This file must stay in api/: Vercel's Python runtime only recognizes the
# `handler` convention there. Pages and data live elsewhere; see paths.py.


def _ext_for_mime(mime):
    mime = (mime or "").split(";")[0].strip().lower()
    return {
        "image/png": ".png",
        "image/jpeg": ".jpg",
        "image/jpg": ".jpg",
        "image/webp": ".webp",
        "image/gif": ".gif",
        "video/mp4": ".mp4",
        "video/webm": ".webm",
        "video/quicktime": ".mov",
    }.get(mime, ".png" if mime.startswith("image/") else ".mp4" if mime.startswith("video/") else ".png")


def save_generated_bytes(raw_bytes, mime="image/png", kind="generate", email=""):
    """
    Persist image bytes to Supabase Storage (no durable local disk on
    Render's free tier). The bucket is Public, so this is a permanent URL —
    callers can both persist it (e.g. history_store.add_history_row) and use
    it immediately in this response.
    """
    if not raw_bytes:
        raise ValueError("No image bytes to save.")
    safe_kind = "".join(c if c.isalnum() or c in "-_" else "-" for c in (kind or "generate"))[:40] or "generate"
    short = uuid.uuid4().hex[:10]
    path_hint = f"generated/{safe_kind}-{short}{_ext_for_mime(mime)}"
    # Icongen generations get a thumbnail and long-lived browser caching;
    # every other mode keeps the plain upload it had.
    if safe_kind == "icon":
        url = blob_store.upload_icongen(raw_bytes, mime or "image/png", path_hint)
    else:
        url = blob_store.upload_bytes(raw_bytes, mime or "image/png", path_hint)
    return {
        "id": short,
        "url": url,
        "mime": mime or "image/png",
        "bytes": len(raw_bytes),
    }


MAGNIFIC_KEY = os.environ.get("MAGNIFIC_KEY", "")
# GPT Image 1, called directly against OpenAI (not via Magnific) — same
# server-side-only key pattern as MAGNIFIC_KEY: the browser never sees it.
OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY", "")
# Same API the https://github.com/remove-bg/remove-bg-cli tool uses.
REMOVE_BG_API_KEY = os.environ.get("REMOVE_BG_API_KEY", "")


def encode_multipart(fields, files=None):
    """Build multipart/form-data body (stdlib only)."""
    boundary = "----AckoFormBoundary" + uuid.uuid4().hex
    body = bytearray()
    for name, value in fields.items():
        body.extend(f"--{boundary}\r\n".encode("utf-8"))
        body.extend(
            f'Content-Disposition: form-data; name="{name}"\r\n\r\n'.encode("utf-8")
        )
        if isinstance(value, bytes):
            body.extend(value)
        else:
            body.extend(str(value).encode("utf-8"))
        body.extend(b"\r\n")
    for name, (filename, content, content_type) in (files or {}).items():
        body.extend(f"--{boundary}\r\n".encode("utf-8"))
        body.extend(
            (
                f'Content-Disposition: form-data; name="{name}"; '
                f'filename="{filename}"\r\n'
            ).encode("utf-8")
        )
        body.extend(f"Content-Type: {content_type}\r\n\r\n".encode("utf-8"))
        body.extend(content)
        body.extend(b"\r\n")
    body.extend(f"--{boundary}--\r\n".encode("utf-8"))
    return bytes(body), f"multipart/form-data; boundary={boundary}"


def remove_bg_cutout(image_url=None, image_bytes=None, filename="vehicle.png"):
    """
    Call remove.bg with car-tuned options (matches the official CLI example):
      type=car, semitransparency=true, shadow_type=car
    Returns (png_bytes, meta_dict).
    """
    if not REMOVE_BG_API_KEY:
        raise RuntimeError("REMOVE_BG_API_KEY is not configured.")

    fields = {
        "size": "auto",
        "format": "png",
        "type": "car",
        "semitransparency": "true",
        # Car contact shadow from remove.bg (replaces fragile client-side restore)
        "shadow_type": "car",
        "shadow_opacity": "60",
    }
    files = None
    if image_bytes:
        files = {
            "image_file": (filename, image_bytes, "image/png"),
        }
    elif image_url:
        fields["image_url"] = image_url
    else:
        raise ValueError("image_url or image_bytes is required.")

    body, content_type = encode_multipart(fields, files)
    req = urllib.request.Request(
        REMOVE_BG_API,
        data=body,
        headers={
            "X-Api-Key": REMOVE_BG_API_KEY,
            "Content-Type": content_type,
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            png = r.read()
            meta = {
                "provider": "remove.bg",
                "shadow": "car",
                "credits_charged": r.headers.get("X-Credits-Charged"),
                "detected_type": r.headers.get("X-Type"),
            }
            return png, meta
    except urllib.error.HTTPError as e:
        err_body = e.read().decode(errors="replace")
        try:
            err_json = json.loads(err_body)
        except Exception:
            err_json = {"error": err_body[:400]}
        raise RuntimeError(json.dumps({"status": e.code, "body": err_json})) from e

# Universal vehicle base reference — kept server-side only (never shown in the
# prompt UI). Injected into Magnific requests when the client sends
# x-acko-vehicle-ref: 1.
VEHICLE_REF_PATH = paths.VEHICLE_REF_IMAGE
_vehicle_ref_cache = None  # (data_uri, mime, mtime)


def _log_gen_debug(message):
    # Render captures process stdout as logs — no local disk to append to.
    print(f"  [gen_debug] {message}")


def get_vehicle_reference_image():
    """Load the universal vehicle base reference as a compact data URI for
    Magnific reference_images. Full PNG (~1MB) overloads Freepik when a second
    (user model) ref is also attached — so we serve a compressed JPEG (~100KB).
    Cached until the file on disk changes."""
    global _vehicle_ref_cache
    try:
        mtime = os.path.getmtime(VEHICLE_REF_PATH)
    except OSError:
        return None
    if _vehicle_ref_cache and _vehicle_ref_cache[2] == mtime:
        return _vehicle_ref_cache[0]
    try:
        from PIL import Image
        import io
        with Image.open(VEHICLE_REF_PATH) as im:
            rgb = im.convert("RGB")
            rgb.thumbnail((1024, 1024))
            buf = io.BytesIO()
            rgb.save(buf, format="JPEG", quality=72, optimize=True)
            raw = buf.getvalue()
        mime = "image/jpeg"
        data_uri = "data:image/jpeg;base64," + base64.b64encode(raw).decode("ascii")
    except Exception as ex:
        _log_gen_debug(f"vehicle ref jpeg compress failed ({ex}); using png")
        with open(VEHICLE_REF_PATH, "rb") as f:
            raw = f.read()
        mime = "image/png"
        data_uri = "data:image/png;base64," + base64.b64encode(raw).decode("ascii")
    _vehicle_ref_cache = (data_uri, mime, mtime)
    _log_gen_debug(f"vehicle base ref ready mime={mime} uri_chars={len(data_uri)}")
    return data_uri


def get_vehicle_reference_mime():
    if _vehicle_ref_cache:
        return _vehicle_ref_cache[1]
    get_vehicle_reference_image()
    if _vehicle_ref_cache:
        return _vehicle_ref_cache[1]
    return "image/jpeg"


# Magnific only accepts these for reference_images[].mime_type
_MAGNIFIC_REF_MIMES = frozenset({"image/png", "image/jpeg", "image/webp"})


def sanitize_magnific_ref_mime(mime, data_uri=""):
    """Normalize client mime aliases; infer from data URI when needed.
    Returns a Magnific-safe mime or None if unrecoverable."""
    m = (mime or "").split(";")[0].strip().lower()
    if m in ("image/jpg", "image/pjpeg", "image/x-jpeg"):
        m = "image/jpeg"
    elif m == "image/x-png":
        m = "image/png"
    if m in _MAGNIFIC_REF_MIMES:
        return m
    uri = data_uri or ""
    if uri.startswith("data:"):
        try:
            header = uri.split(",", 1)[0]  # data:image/jpeg;base64
            raw = header[5:]  # strip "data:"
            inferred = raw.split(";")[0].strip().lower()
            if inferred in ("image/jpg", "image/pjpeg", "image/x-jpeg"):
                inferred = "image/jpeg"
            elif inferred == "image/x-png":
                inferred = "image/png"
            if inferred in _MAGNIFIC_REF_MIMES:
                return inferred
        except Exception:
            pass
    return None


def sanitize_reference_images(refs):
    """Drop / fix reference_images entries so Freepik does not 400 on mime_type."""
    if not isinstance(refs, list):
        return []
    out = []
    for item in refs:
        if not isinstance(item, dict) or not item.get("image"):
            continue
        fixed = dict(item)
        safe = sanitize_magnific_ref_mime(fixed.get("mime_type"), fixed.get("image") or "")
        if not safe:
            _log_gen_debug(
                f"dropping ref with invalid mime_type={fixed.get('mime_type')!r}"
            )
            continue
        fixed["mime_type"] = safe
        out.append(fixed)
    return out


# Magnific/Freepik only accepts these for reference_images[].mime_type.
_ALLOWED_REF_MIMES = frozenset({"image/png", "image/jpeg", "image/webp"})


def sanitize_reference_mime(mime, data_uri=""):
    """Normalize aliases (image/jpg → image/jpeg) and infer from data URI when needed.

    Freepik returns HTTP 400 if mime_type is anything else (avif, heic, gif, empty…).
    """
    m = (mime or "").split(";")[0].strip().lower()
    if m in ("image/jpg", "image/pjpeg", "image/x-jpeg"):
        m = "image/jpeg"
    elif m == "image/x-png":
        m = "image/png"
    if m in _ALLOWED_REF_MIMES:
        return m
    # Infer from data: URI header when client sent a bad/empty mime_type.
    uri = data_uri or ""
    if uri.startswith("data:"):
        try:
            header = uri.split(",", 1)[0]  # data:image/jpeg;base64
            inferred = header[5:].split(";")[0].strip().lower()
            if inferred in ("image/jpg", "image/pjpeg", "image/x-jpeg"):
                inferred = "image/jpeg"
            elif inferred == "image/x-png":
                inferred = "image/png"
            if inferred in _ALLOWED_REF_MIMES:
                return inferred
        except Exception:
            pass
    return ""


def sanitize_reference_images(refs):
    """Drop / repair reference_images entries so Magnific validation cannot 400 on mime."""
    if not isinstance(refs, list):
        return []
    out = []
    for item in refs:
        if not isinstance(item, dict) or not item.get("image"):
            continue
        fixed = dict(item)
        mime = sanitize_reference_mime(fixed.get("mime_type"), fixed.get("image") or "")
        if not mime:
            _log_gen_debug(
                f"dropping ref with invalid mime={fixed.get('mime_type')!r} "
                f"uri_prefix={(str(fixed.get('image') or ''))[:40]!r}"
            )
            continue
        fixed["mime_type"] = mime
        out.append(fixed)
    return out


ALLOWED_EMAIL_DOMAIN = "acko.tech"


def is_allowed_email(email):
    """A bare "@acko.tech" satisfies endswith("@acko.tech") — the local part is
    allowed to be empty — so the domain check alone let empty-name accounts be
    created and then sit in the user list as real people. Require a local part."""
    email = str(email or "").strip().lower()
    if email.count("@") != 1:
        return False
    local, _, domain = email.partition("@")
    return domain == ALLOWED_EMAIL_DOMAIN and len(local) >= 2
SESSION_TTL_SECONDS = 12 * 60 * 60  # 12 hours

# /mcp cost guardrail — a sliding-window limit, not an audit record
# (last_used_at on the token already covers that). Postgres-backed: an
# in-memory dict wouldn't survive between separate serverless invocations.
MCP_RATE_LIMIT_PER_HOUR = int(os.environ.get("MCP_RATE_LIMIT_PER_HOUR", "20"))

# Per-person daily cap on actual image generations (web app + MCP alike, since
# both ultimately call history_store.add_history_row on success) — backed by
# the history table itself (history_store.count_today), not a separate
# in-memory counter, so it survives restarts and isn't per-instance like the
# MCP hourly limiter above.
DAILY_GENERATION_LIMIT = int(os.environ.get("DAILY_GENERATION_LIMIT", "100"))

# Separate, tighter daily cap on "Animate" (image-to-video) generations —
# video API calls cost meaningfully more than image ones, so they're tracked
# against their own budget (history_store.count_today(email, kind="animate"))
# rather than sharing DAILY_GENERATION_LIMIT above.
DAILY_VIDEO_LIMIT = int(os.environ.get("DAILY_VIDEO_LIMIT", "15"))


def init_mcp_rate_table():
    conn = db.get_conn()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS mcp_rate_log (
            id         SERIAL PRIMARY KEY,
            email      TEXT NOT NULL,
            called_at  DOUBLE PRECISION NOT NULL
        )
    """)
    conn.execute("CREATE INDEX IF NOT EXISTS idx_mcp_rate_log_email_time ON mcp_rate_log(email, called_at)")
    conn.commit()


def check_mcp_rate_limit(email):
    now = time.time()
    conn = db.get_conn()
    conn.execute("DELETE FROM mcp_rate_log WHERE called_at < %s", (now - 3600,))
    row = conn.execute("SELECT COUNT(*) AS c FROM mcp_rate_log WHERE email = %s", (email,)).fetchone()
    if row["c"] >= MCP_RATE_LIMIT_PER_HOUR:
        conn.commit()
        return False
    conn.execute("INSERT INTO mcp_rate_log (email, called_at) VALUES (%s, %s)", (email, now))
    conn.commit()
    return True


_initialized = False


def _ensure_initialized():
    # Deferred rather than run at import time: on Vercel, this module is
    # imported during the build itself (to check what it exports), before any
    # runtime env vars like DATABASE_URL are necessarily available — an
    # eager DB connection here would crash that import and get misreported as
    # "doesn't export a handler". Render/local dev call this explicitly at
    # startup instead (see __main__ below), so behavior there is unchanged.
    global _initialized
    if _initialized:
        return
    user_store.init_db()
    bootstrap_admin_emails = [e for e in os.environ.get("ADMIN_EMAILS", "").split(",") if e.strip()]
    if bootstrap_admin_emails:
        user_store.bootstrap_admins(bootstrap_admin_emails)
    catalogue_db.init_db()
    character_store.init_db()
    history_store.init_db()
    collection_store.init_db()
    feedback_store.init_db()
    init_mcp_rate_table()
    if not SESSION_SECRET:
        # Same import-time-safety reasoning as above: this must not raise until
        # a real request (or local/Render startup) actually needs it.
        raise RuntimeError(
            "SESSION_SECRET is not configured. Set a fixed random value as an "
            "environment variable (e.g. python3 -c \"import secrets; "
            "print(secrets.token_hex(32))\" to generate one) — without it, every "
            "cold start would sign sessions with a different secret and silently "
            "invalidate every login."
        )
    _initialized = True

SESSION_SECRET = os.environ.get("SESSION_SECRET", "")


def make_session(email):
    payload = json.dumps({"email": email, "exp": int(time.time()) + SESSION_TTL_SECONDS}).encode()
    payload_b64 = base64.urlsafe_b64encode(payload).decode().rstrip("=")
    sig = hmac.new(SESSION_SECRET.encode(), payload_b64.encode(), hashlib.sha256).hexdigest()
    return f"{payload_b64}.{sig}"


def verify_session(token):
    """Returns (True, email) if the session token is valid and unexpired, else (False, None).
    This only proves identity (a signed-in acko.tech email) — it says nothing about what
    that user is allowed to do. Permission level is looked up fresh, per gated action, via
    require_permission() below, never cached in or trusted from the token itself."""
    if not token or "." not in token:
        return False, None
    payload_b64, sig = token.rsplit(".", 1)
    expected_sig = hmac.new(SESSION_SECRET.encode(), payload_b64.encode(), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(sig, expected_sig):
        return False, None
    try:
        padded = payload_b64 + "=" * (-len(payload_b64) % 4)
        payload = json.loads(base64.urlsafe_b64decode(padded))
    except Exception:
        return False, None
    if payload.get("exp", 0) < time.time():
        return False, None
    email = payload.get("email", "").lower()
    if not is_allowed_email(email):
        return False, None
    return True, email


def require_permission(email, allowed_levels):
    """Checks a signed-in user's current permission against a gated feature's allowed
    set. Returns (ok, error_response_dict_or_None). Marks the user pending (only from
    'No access', idempotently) when they're blocked for lack of any grant at all."""
    permission = user_store.get_permission(email)
    if permission in allowed_levels:
        return True, None
    if permission == "No access":
        user_store.mark_pending(email)
        return False, {"error": "Your request has been sent for admin approval.", "pending": True}
    return False, {"error": f"Your current access level ({permission}) doesn't include this feature."}


def require_admin(token):
    """Returns (True, email) if the token is valid AND that user is an Admin, else (False, None)."""
    ok, email = verify_session(token)
    if not ok:
        return False, None
    if user_store.get_permission(email) != "Admin":
        return False, None
    return True, email


def route(path):
    """Map /api/<provider>/... to (upstream_url, provider)."""
    if path.startswith("/api/magnific/"):
        return MAGNIFIC_BASE + path[len("/api/magnific"):], "magnific"
    if path.startswith("/api/openai/"):
        return OPENAI_BASE + path[len("/api/openai"):], "openai"
    return None, None


def upstream_headers(provider, incoming_headers):
    # Preserve the client's Content-Type (e.g. multipart/form-data; boundary=... for
    # image edit uploads) instead of forcing JSON, so multipart bodies parse correctly upstream.
    content_type = incoming_headers.get("Content-Type", "application/json")
    if provider == "magnific":
        # The real key lives only here, loaded from .env — the browser never sees it and
        # any client-supplied x-magnific-api-key header is ignored, not trusted.
        return {"Content-Type": content_type, "x-magnific-api-key": MAGNIFIC_KEY}
    if provider == "openai":
        return {"Content-Type": content_type, "Authorization": f"Bearer {OPENAI_API_KEY}"}
    return {"Content-Type": "application/json"}


class handler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        print(f"  {args[0]} {args[1]}")

    def send_cors(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header(
            "Access-Control-Allow-Headers",
            "Content-Type, Authorization, x-session-token, x-acko-vehicle-ref, x-acko-vehicle-view",
        )

    def send_json(self, status, obj):
        body = json.dumps(obj).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_cors()
        self.end_headers()
        self.wfile.write(body)

    # ── MCP (Model Context Protocol) ─────────────────────────────────────────
    # Lets a teammate generate an image by typing a request into their own
    # Claude, authenticated with a personal access token instead of the 12h
    # browser session. JSON-only Streamable HTTP transport — no SSE, since every
    # call here is a single request/response, nothing needs a server push.
    def handle_mcp_request(self):
        length = int(self.headers.get("Content-Length", 0))
        try:
            req = json.loads(self.rfile.read(length) or b"{}")
        except Exception:
            self.send_json(400, {"jsonrpc": "2.0", "id": None,
                                  "error": {"code": -32700, "message": "Parse error"}})
            return

        method = req.get("method", "")
        id_ = req.get("id")
        params = req.get("params") or {}

        if id_ is None:
            # Notifications (e.g. notifications/initialized) get no JSON-RPC response.
            self.send_response(202)
            self.send_cors()
            self.end_headers()
            return

        if method == "initialize":
            self.send_json(200, {"jsonrpc": "2.0", "id": id_, "result": {
                "protocolVersion": params.get("protocolVersion", "2024-11-05"),
                "capabilities": {"tools": {}},
                "serverInfo": {"name": "acko-image-generator", "version": "1.0"},
            }})
            return

        if method == "tools/list":
            # Harmless to expose without auth — same spirit as showing UI to any
            # signed-in user before gating the actual (billable) action below.
            self.send_json(200, {"jsonrpc": "2.0", "id": id_, "result": {"tools": [acko_mcp_server.TOOL]}})
            return

        if method == "tools/call":
            auth = self.headers.get("Authorization", "")
            token = auth[7:].strip() if auth.lower().startswith("bearer ") else ""
            ok, email = user_store.verify_pat(token)
            if not ok:
                self.send_json(401, {"jsonrpc": "2.0", "id": id_, "error": {
                    "code": -32001,
                    "message": "Invalid or missing bearer token. Generate a personal access "
                               "token from the ACKO Image Generator web app's API Tokens panel.",
                }})
                return

            name = params.get("name")
            args = params.get("arguments") or {}
            if name != "generate_acko_image":
                self.send_json(200, {"jsonrpc": "2.0", "id": id_,
                                      "error": {"code": -32601, "message": f"Unknown tool: {name}"}})
                return

            # Same permission gate as the web UI — a valid token proves identity
            # only; this call is what actually costs money.
            perm_ok, perm_err = require_permission(email, user_store.IMAGE_GEN_ALLOWED)
            if not perm_ok:
                self.send_json(200, {"jsonrpc": "2.0", "id": id_, "result": {
                    "content": [{"type": "text", "text": perm_err["error"]}],
                    "isError": True,
                }})
                return

            if not check_mcp_rate_limit(email):
                self.send_json(200, {"jsonrpc": "2.0", "id": id_, "result": {
                    "content": [{"type": "text", "text":
                        f"Rate limit reached (max {MCP_RATE_LIMIT_PER_HOUR} images/hour). Try again later."}],
                    "isError": True,
                }})
                return

            scene = str(args.get("scene", ""))
            model = str(args.get("model", "magnific"))
            prompt = acko_mcp_server.build_prompt(
                scene, args.get("moment", "care"), args.get("product", "general"),
                args.get("skin_tone", ""), args.get("region", ""), args.get("age", ""),
                args.get("life_stage", ""),
            )
            try:
                if model == "nano_banana_2":
                    # Blocks this request's thread for up to ~2 minutes (job
                    # creation + polling) — safe under ThreadingHTTPServer
                    # (doesn't freeze other users), but a calling MCP client
                    # with a shorter tool-call timeout may see this fail even
                    # though generation succeeds server-side. Accepted tradeoff.
                    b64, _meta = acko_mcp_server.generate_nano_banana(
                        prompt, args.get("ratio", "16:9"), args.get("resolution", "2K"),
                        api_key=MAGNIFIC_KEY,
                    )
                else:
                    b64, _meta = acko_mcp_server.generate_magnific(
                        prompt, args.get("ratio", "16:9"), float(args.get("guidance", 1.2)),
                        args.get("seed"), api_key=MAGNIFIC_KEY,
                    )
            except Exception as e:
                self.send_json(200, {"jsonrpc": "2.0", "id": id_, "result": {
                    "content": [{"type": "text", "text": f"Generation failed: {e}"}],
                    "isError": True,
                }})
                return

            # Best-effort — an MCP-originated image should be as visible/auditable
            # to admins as a web-app one, but a save hiccup shouldn't fail the call.
            try:
                saved = save_generated_bytes(base64.b64decode(b64), mime="image/png", kind="mcp-generate", email=email)
                history_store.add_history_row(
                    email, saved["url"], "image/png", kind="mcp-generate",
                    prompt=scene, full_prompt=prompt, model=model,
                    ratio=args.get("ratio", "16:9"), resolution=args.get("resolution", ""),
                    product=str(args.get("product", "general")),
                )
            except Exception as ex:
                print(f"  MCP save-to-gallery failed (non-fatal): {ex}")

            self.send_json(200, {"jsonrpc": "2.0", "id": id_, "result": {
                "content": [
                    {"type": "text", "text": f"ACKO image generated for {email} · scene: {scene}"},
                    {"type": "image", "data": b64, "mimeType": "image/png"},
                ],
            }})
            return

        self.send_json(200, {"jsonrpc": "2.0", "id": id_,
                              "error": {"code": -32601, "message": f"Method not found: {method}"}})

    # ── Vehicle catalogue routes ────────────────────────────────────────────
    def handle_catalogue_get(self, path_no_query):
        """Routes for GET /api/catalogue/*. Only surfaces production-ready
        (approved / confidence>=0.80) rows outside the admin endpoints — see
        catalogue_models.MarketPhase.is_production_ready."""
        parts = [p for p in path_no_query.split("/") if p]  # ['api','catalogue', ...]
        rest = parts[2:]  # after 'api','catalogue'

        if rest == ["makes"]:
            rows = catalogue_db.query("SELECT * FROM makes WHERE active_in_india = 1 ORDER BY name")
            self.send_json(200, {"makes": rows})
            return

        if len(rest) == 3 and rest[0] == "makes" and rest[2] == "models":
            rows = catalogue_db.query(
                "SELECT * FROM model_families WHERE make_id = ? AND active = 1 ORDER BY name", (rest[1],)
            )
            self.send_json(200, {"models": rows})
            return

        if len(rest) == 3 and rest[0] == "models" and rest[2] == "generations":
            rows = catalogue_db.query(
                "SELECT * FROM generations WHERE model_family_id = ? ORDER BY india_start_date", (rest[1],)
            )
            self.send_json(200, {"generations": rows})
            return

        if len(rest) == 3 and rest[0] == "generations" and rest[2] == "phases":
            rows = catalogue_db.query(
                """SELECT * FROM market_phases WHERE generation_id = ?
                   AND (review_status = 'approved' OR confidence_score >= 0.80)
                   ORDER BY india_start_date""",
                (rest[1],),
            )
            self.send_json(200, {"phases": rows})
            return

        if len(rest) == 3 and rest[0] == "phases" and rest[2] == "variants":
            rows = catalogue_db.query("SELECT * FROM variants WHERE market_phase_id = ? ORDER BY name", (rest[1],))
            self.send_json(200, {"variants": rows})
            return

        if len(rest) == 3 and rest[0] == "variants" and rest[2] == "colours":
            variant = catalogue_db.query_one("SELECT * FROM variants WHERE id = ?", (rest[1],))
            if not variant:
                self.send_json(404, {"error": "Unknown variant_id."})
                return
            rows = catalogue_db.query(
                """SELECT c.* FROM colours c
                   JOIN colour_availability ca ON ca.colour_id = c.id
                   WHERE ca.market_phase_id = ? AND (ca.variant_id = ? OR ca.variant_id IS NULL)
                   ORDER BY c.official_name""",
                (variant["market_phase_id"], rest[1]),
            )
            self.send_json(200, {"colours": rows})
            return

        if len(rest) == 2 and rest[0] == "configurations":
            # A "configuration" id here is just "<phase_id>:<variant_id-or-_>:<colour_id-or-_>"
            # — there's no separate configurations table; this endpoint exists for API-shape
            # parity with the spec and resolves + validates on the fly.
            try:
                phase_id, variant_id, colour_id = (rest[1].split(":") + ["_", "_"])[:3]
            except ValueError:
                self.send_json(400, {"error": "Malformed configuration id."})
                return
            phase = catalogue_db.query_one("SELECT * FROM market_phases WHERE id = ?", (phase_id,))
            if not phase:
                self.send_json(404, {"error": "Unknown configuration."})
                return
            self.send_json(200, {
                "market_phase": phase,
                "variant_id": None if variant_id == "_" else variant_id,
                "colour_id": None if colour_id == "_" else colour_id,
            })
            return

        if rest == ["search"]:
            qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            q = (qs.get("q") or [""])[0].strip().lower()
            if not q:
                self.send_json(200, {"results": []})
                return
            makes = catalogue_db.query(
                "SELECT id, name, 'make' as entity_type FROM makes WHERE lower(name) LIKE ?", (f"%{q}%",)
            )
            models = catalogue_db.query(
                "SELECT id, name, 'model_family' as entity_type FROM model_families WHERE lower(name) LIKE ?",
                (f"%{q}%",),
            )
            alias_hits = catalogue_db.query(
                "SELECT entity_type, entity_id, alias FROM aliases WHERE lower(alias) LIKE ?", (f"%{q}%",)
            )
            self.send_json(200, {"results": makes + models, "alias_matches": alias_hits})
            return

        if len(rest) == 3 and rest[0] == "sources":
            entity_type, entity_id = rest[1], rest[2]
            evidence = catalogue_db.query(
                "SELECT * FROM catalogue_evidence WHERE entity_type = ? AND entity_id = ?",
                (entity_type, entity_id),
            )
            source_ids = list({e["source_id"] for e in evidence})
            sources = []
            if source_ids:
                placeholders = ",".join("?" * len(source_ids))
                sources = catalogue_db.query(f"SELECT * FROM source_records WHERE id IN ({placeholders})", source_ids)
            self.send_json(200, {"evidence": evidence, "sources": sources})
            return

        if rest == ["validate"]:
            self.send_json(200, {"findings": catalogue_validation.run_all_validations()})
            return

        self.send_json(404, {"error": f"Unknown catalogue route: /{'/'.join(parts)}"})

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_cors()
        self.end_headers()

    def do_GET(self):
        try:
            _ensure_initialized()
            self._do_GET_inner()
        except Exception as e:
            # Last-resort safety net: whatever broke, make sure this request gets
            # SOME response instead of hanging (which is what made the proxy look
            # "unreachable" from the browser even though the process was alive).
            print(f"  ERROR handling GET {self.path}: {e}")
            try:
                self.send_response(500)
                self.end_headers()
            except Exception:
                pass

    def _do_GET_inner(self):
        # Serve generate.html directly. "/generate.html?x=y" (any query string) should
        # still match — strip it before comparing, otherwise a cache-busting query
        # param would silently 404 instead of serving the page.
        path_no_query = self.path.split("?", 1)[0]
        # Icongen-only deployments: with ICONGEN_HOME set, the bare address opens
        # Icongen v2. Off by default, so the shared site keeps "/" = generate.html
        # (still reachable at /generate.html either way). 302, not 301, so turning
        # the setting off takes effect at once instead of staying cached.
        if path_no_query == "/" and os.environ.get("ICONGEN_HOME", "").strip().lower() in ("1", "true", "yes", "on"):
            self.send_response(302)
            self.send_header("Location", "/icongen.html")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        if path_no_query == "/" or path_no_query == "/generate.html":
            try:
                with open(os.path.join(paths.WEB_DIR, "generate.html"), "rb") as f:
                    body = f.read()
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", len(body))
                self.send_cors()
                self.end_headers()
                self.wfile.write(body)
            except FileNotFoundError:
                self.send_response(404)
                self.end_headers()
            return

        # Icongen only: daily cleanup of generations nobody approved within
        # 30 days. Called by Vercel cron, which sends "Bearer $CRON_SECRET";
        # without CRON_SECRET set, the route refuses everyone.
        if path_no_query == "/api/icongen/cleanup":
            secret = os.environ.get("CRON_SECRET", "")
            given = self.headers.get("Authorization", "")
            if not secret or not hmac.compare_digest(given, f"Bearer {secret}"):
                self.send_json(401, {"error": "Unauthorized."})
                return
            dry = "dry_run=1" in self.path
            self.send_json(200, icongen_cleanup.run(dry_run=dry))
            return

        # Vehicle catalog + exportable prompt lists.
        if path_no_query in paths.DATA_FILES:
            fname = paths.DATA_FILES[path_no_query]
            try:
                with open(fname, "rb") as f:
                    body = f.read()
                ctype = "application/json" if fname.endswith(".json") else "text/plain; charset=utf-8"
                self.send_response(200)
                self.send_header("Content-Type", ctype)
                self.send_header("Content-Length", len(body))
                self.send_cors()
                self.end_headers()
                self.wfile.write(body)
            except FileNotFoundError:
                self.send_response(404)
                self.end_headers()
            return

        # Generated images now live in Supabase Storage (history.image_url
        # holds the permanent public URL directly) — no /generated/<file>
        # route needed.

        # Icongen v2: its own page and its own static files (web/icongen/), so the
        # shared generate.html is never touched. Whitelisted by extension.
        if path_no_query == "/icongen.html" or path_no_query.startswith("/icongen/"):
            rel = "icongen.html" if path_no_query == "/icongen.html" else path_no_query.lstrip("/")
            ext = os.path.splitext(rel)[1].lower()
            ctypes = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
                      ".css": "text/css; charset=utf-8", ".json": "application/json",
                      ".svg": "image/svg+xml", ".otf": "font/otf", ".png": "image/png"}
            if ".." in rel or ext not in ctypes:
                self.send_response(404)
                self.end_headers()
                return
            try:
                with open(os.path.join(paths.WEB_DIR, rel), "rb") as f:
                    body = f.read()
            except FileNotFoundError:
                self.send_response(404)
                self.end_headers()
                return
            self.send_response(200)
            self.send_header("Content-Type", ctypes[ext])
            self.send_header("Content-Length", len(body))
            # Fonts and the design system rarely change; our own code may.
            self.send_header("Cache-Control", "public, max-age=86400" if "/ds/" in rel else "no-cache")
            self.send_cors()
            self.end_headers()
            self.wfile.write(body)
            return

        # Icon Gen: approval flow (see api/icongen_routes.py).
        if icongen_routes.handle(self, "GET", verify_session, require_permission):
            return

        # Icongen v2: review state (curator) and library edits (everyone signed in).
        if path_no_query in ("/api/icongen/state", "/api/icongen/library"):
            token = self.headers.get("x-session-token", "")
            if path_no_query == "/api/icongen/state":
                ok, _email = require_admin(token)
                if not ok:
                    self.send_json(403, {"error": "Admin access required."})
                    return
                self.send_json(200, {"items": icongen_state.all_state()})
                return
            ok, _email = verify_session(token)
            if not ok:
                self.send_json(401, {"error": "Not signed in."})
                return
            self.send_json(200, {"items": icongen_state.library_edits()})
            return

        # Design system (tokens, fonts), in design-system/ but served at /Skills/.
        if path_no_query.startswith("/Skills/"):
            rel = path_no_query[len("/Skills/"):]
            if ".." in rel or rel.startswith("/"):
                self.send_response(400)
                self.end_headers()
                return
            fpath = os.path.join(paths.DESIGN_SYSTEM_DIR, rel)
            try:
                with open(fpath, "rb") as f:
                    body = f.read()
            except FileNotFoundError:
                self.send_response(404)
                self.end_headers()
                return
            if rel.endswith(".css"):
                ctype = "text/css; charset=utf-8"
            elif rel.endswith(".woff2"):
                ctype = "font/woff2"
            elif rel.endswith(".woff"):
                ctype = "font/woff"
            elif rel.endswith(".mdc"):
                ctype = "text/plain; charset=utf-8"
            else:
                ctype = "application/octet-stream"
            self.send_response(200)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", len(body))
            self.send_header("Cache-Control", "public, max-age=3600")
            self.send_cors()
            self.end_headers()
            self.wfile.write(body)
            return

        # CoreUI Icons (npm) — only this package tree is exposed.
        if path_no_query.startswith("/node_modules/@coreui/icons/"):
            rel = path_no_query[len("/node_modules/@coreui/icons/"):]
            if ".." in rel or rel.startswith("/"):
                self.send_response(400)
                self.end_headers()
                return
            fpath = os.path.join(paths.COREUI_ICONS_DIR, rel)
            try:
                with open(fpath, "rb") as f:
                    body = f.read()
            except FileNotFoundError:
                self.send_response(404)
                self.end_headers()
                return
            if rel.endswith(".css"):
                ctype = "text/css; charset=utf-8"
            elif rel.endswith(".woff2"):
                ctype = "font/woff2"
            elif rel.endswith(".woff"):
                ctype = "font/woff"
            elif rel.endswith(".ttf"):
                ctype = "font/ttf"
            elif rel.endswith(".svg"):
                ctype = "image/svg+xml"
            elif rel.endswith(".js"):
                ctype = "application/javascript; charset=utf-8"
            else:
                ctype = "application/octet-stream"
            self.send_response(200)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", len(body))
            self.send_header("Cache-Control", "public, max-age=86400")
            self.send_cors()
            self.end_headers()
            self.wfile.write(body)
            return

        # Session check — lets the frontend confirm a stored session is still valid,
        # and always returns the user's current (live, never cached) permission level.
        if self.path == "/auth/session":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            permission = user_store.get_permission(email) if ok else None
            self.send_json(200, {"valid": ok, "email": email, "permission": permission})
            return

        # Admin-only: list users whose access request is awaiting a decision.
        if self.path == "/admin/pending":
            ok, _email = require_admin(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(403, {"error": "Admin access required."})
                return
            self.send_json(200, {"pending": user_store.list_pending()})
            return

        # Admin-only: the full user list, for the permission-management table.
        if self.path == "/admin/users":
            ok, _email = require_admin(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(403, {"error": "Admin access required."})
                return
            self.send_json(200, {"users": user_store.list_all_users()})
            return

        # Self-service: a signed-in user's own API tokens (for the /mcp endpoint).
        # Not admin-gated — a token only proves identity, require_permission still
        # gates actual generation, same split the rest of the app already uses.
        if self.path == "/account/tokens":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            self.send_json(200, {"tokens": user_store.list_api_tokens(email)})
            return

        # Admin-only: every API token across every user, for spotting stale/leaked PATs.
        if self.path == "/admin/tokens":
            ok, _email = require_admin(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(403, {"error": "Admin access required."})
                return
            self.send_json(200, {"tokens": user_store.list_all_api_tokens()})
            return

        # Admin-only: every piece of feedback ever submitted, newest first.
        if self.path == "/admin/feedback":
            ok, _email = require_admin(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(403, {"error": "Admin access required."})
                return
            self.send_json(200, {"feedback": feedback_store.list_feedback()})
            return

        # Character reference library — list (metadata only, no image bytes).
        if path_no_query == "/api/characters":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            perm_ok, perm_err = require_permission(email, user_store.IMAGE_GEN_ALLOWED)
            if not perm_ok:
                self.send_json(403, perm_err)
                return
            self.send_json(200, {"characters": character_store.list_characters()})
            return

        # Character portraits now live in Supabase Storage (characters.imageUrl
        # is returned directly by /api/characters) — no separate image route needed.

        # Shared generation history — every user's generations, most-recent-first.
        # Cursor-paginated via before_ts (epoch ms, exclusive) so a growing shared
        # library never forces one giant response.
        if path_no_query == "/api/history":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            perm_ok, perm_err = require_permission(email, user_store.IMAGE_GEN_ALLOWED)
            if not perm_ok:
                self.send_json(403, perm_err)
                return
            qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            try:
                limit = min(300, max(1, int((qs.get("limit") or ["150"])[0])))
            except ValueError:
                limit = 150
            before_ts = (qs.get("before_ts") or [""])[0]
            try:
                before_ts = int(before_ts) if before_ts else None
            except ValueError:
                before_ts = None
            # ?approved=icon returns every approved Icongen icon however old,
            # so the Style 03 library and prompt matching are not limited to
            # the newest page of history. Without it, the route is unchanged.
            if (qs.get("approved") or [""])[0] == "icon":
                items = history_store.list_approved(limit=1000, kind="icon")
            else:
                items = history_store.list_history(limit=limit, before_ts=before_ts)
            self.send_json(200, {"items": items, "you": email})
            return

        # Icongen's saved collection, per person. Imagen/Vehiclegen keep
        # theirs in the browser's localStorage — untouched by this route.
        # Returns only the caller's own saves; a collection is private.
        if path_no_query == "/api/collections":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            perm_ok, perm_err = require_permission(email, user_store.IMAGE_GEN_ALLOWED)
            if not perm_ok:
                self.send_json(403, perm_err)
                return
            self.send_json(200, {"items": collection_store.list_for(email)})
            return

        # Today's generation-count vs the per-person daily cap — lets the UI
        # show "X / 100 today" without exposing anyone else's usage.
        if path_no_query == "/api/usage/today":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            self.send_json(200, {"used": history_store.count_today(email), "limit": DAILY_GENERATION_LIMIT})
            return

        # Same as /api/usage/today above, but for the separate "Animate"
        # (image-to-video) daily cap.
        if path_no_query == "/api/usage/video-today":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            self.send_json(200, {
                "used": history_store.count_today(email, kind="animate"),
                "limit": DAILY_VIDEO_LIMIT,
            })
            return

        # ── Vehicle catalogue (new, sourced relational data — separate from the
        # legacy vehicle_catalog.json flat file the current selector still uses).
        # Gated the same way as the rest of Vehiclegen: signed-in + image-gen access.
        if path_no_query.startswith("/api/catalogue/") or path_no_query == "/api/catalogue":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            perm_ok, perm_err = require_permission(email, user_store.IMAGE_GEN_ALLOWED)
            if not perm_ok:
                self.send_json(403, perm_err)
                return
            self.handle_catalogue_get(path_no_query)
            return

        # Fetch a remote generation URL server-side (avoids browser CORS) so the
        # UI can persist Magnific temp image links as durable data URLs.
        if path_no_query == "/api/fetch-image":
            qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            # <img src> cannot send custom headers — allow token via query too.
            token = self.headers.get("x-session-token", "") or (qs.get("token") or [""])[0]
            ok, email = verify_session(token)
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            perm_ok, perm_err = require_permission(email, user_store.IMAGE_GEN_ALLOWED)
            if not perm_ok:
                self.send_json(403, perm_err)
                return
            remote = (qs.get("url") or [""])[0].strip()
            parsed = urllib.parse.urlparse(remote)
            if parsed.scheme not in ("http", "https") or not parsed.netloc:
                self.send_json(400, {"error": "Invalid image URL."})
                return
            host = parsed.netloc.lower()
            allowed_hosts = (
                "magnific.com",
                "freepik.com",
                "freepik.es",
                "amazonaws.com",
                "cloudfront.net",
                "googleusercontent.com",
                "supabase.co",
            )
            if not any(host == h or host.endswith("." + h) for h in allowed_hosts):
                self.send_json(400, {"error": "Host not allowed for image fetch."})
                return
            try:
                req = urllib.request.Request(
                    remote,
                    headers={"User-Agent": "ACKO-Gen-Proxy/1.0", "Accept": "image/*,*/*"},
                    method="GET",
                )
                with urllib.request.urlopen(req, timeout=60) as r:
                    body = r.read()
                    ctype = r.headers.get("Content-Type", "image/png")
                self.send_response(200)
                self.send_header("Content-Type", ctype.split(";")[0].strip() or "image/png")
                self.send_header("Content-Length", len(body))
                self.send_header("Cache-Control", "private, max-age=3600")
                self.send_cors()
                self.end_headers()
                self.wfile.write(body)
            except urllib.error.HTTPError as e:
                # Magnific/CDN temp URLs commonly expire as 403 — return a clear JSON error
                # so the browser Mirror/Edit path can surface a useful message.
                if e.code in (403, 404, 410):
                    self.send_json(
                        e.code,
                        {
                            "error": (
                                "Source image URL expired or is no longer accessible. "
                                "Re-generate the image, then try Mirror / Edit again while it is still open."
                            )
                        },
                    )
                    return
                err_body = e.read() if e.fp else b""
                self.send_response(e.code)
                self.send_cors()
                self.end_headers()
                self.wfile.write(err_body)
            except Exception as e:
                self.send_json(502, {"error": f"Failed to fetch image: {e}"})
            return

        # Proxy GET (used for Magnific's async polling endpoint) — requires a valid
        # session AND a permission level allowed to use the image generator.
        if self.path.startswith("/api/"):
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            perm_ok, perm_err = require_permission(email, user_store.IMAGE_GEN_ALLOWED)
            if not perm_ok:
                self.send_json(403, perm_err)
                return
            target, provider = route(self.path)
            if not target:
                self.send_response(404)
                self.end_headers()
                return
            req = urllib.request.Request(target, headers=upstream_headers(provider, self.headers), method="GET")
            try:
                with urllib.request.urlopen(req, timeout=30) as r:
                    body = r.read()
                self.send_response(r.status)
                self.send_header("Content-Type", "application/json")
                self.send_cors()
                self.end_headers()
                self.wfile.write(body)
            except urllib.error.HTTPError as e:
                body = e.read()
                self.send_response(e.code)
                self.send_header("Content-Type", "application/json")
                self.send_cors()
                self.end_headers()
                self.wfile.write(body)
            except Exception as ex:
                # Network blip, DNS hiccup, timeout, etc. reaching Magnific —
                # tell the client cleanly instead of leaving the request hanging.
                self.send_json(502, {"error": f"Upstream request failed: {ex}"})
            return

        self.send_response(404)
        self.end_headers()

    def do_POST(self):
        try:
            _ensure_initialized()
            self._do_POST_inner()
        except Exception as e:
            print(f"  ERROR handling POST {self.path}: {e}")
            try:
                self.send_response(500)
                self.end_headers()
            except Exception:
                pass

    def _do_POST_inner(self):
        # MCP endpoint — its own JSON-RPC error envelopes must always be well-
        # formed, so it's handled entirely inside handle_mcp_request() rather
        # than relying on the outer do_POST's generic bare-500 exception handler.
        if self.path == "/mcp":
            self.handle_mcp_request()
            return

        # Icongen v2 only: a download at 500 or 1000 px, losslessly optimised.
        if self.path == "/api/icongen/download":
            ok, _email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in."})
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
                px = int(data.get("px", 0))
                fmt = str(data.get("format", "png")).lower()
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            if px not in (500, 1000) or fmt not in ("png", "webp"):
                self.send_json(400, {"error": "Size must be 500 or 1000, format PNG or WebP."})
                return
            try:
                body = blob_store.icongen_download_png(str(data.get("url", "")), px, fmt,
                                                       square=data.get("square") is True)
            except ValueError as e:
                self.send_json(400, {"error": str(e)})
                return
            except Exception:
                self.send_json(502, {"error": "Couldn't prepare the download. Try again."})
                return
            self.send_response(200)
            self.send_header("Content-Type", "image/webp" if fmt == "webp" else "image/png")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(body)))
            self.send_cors()
            self.end_headers()
            self.wfile.write(body)
            return

        # Icon Gen: approval flow (see api/icongen_routes.py).
        if icongen_routes.handle(self, "POST", verify_session, require_permission):
            return

        # Icongen v2 only (see api/icongen_state.py).
        if self.path in ("/api/icongen/used", "/admin/icongen/reject", "/admin/icongen/library"):
            token = self.headers.get("x-session-token", "")
            if self.path == "/api/icongen/used":
                ok, email = verify_session(token)
                if not ok:
                    self.send_json(401, {"error": "Not signed in."})
                    return
            else:
                ok, email = require_admin(token)
                if not ok:
                    self.send_json(403, {"error": "Admin access required."})
                    return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            if self.path == "/admin/icongen/library":
                key = str(data.get("key", "")).strip()
                if not key:
                    self.send_json(400, {"error": "Missing asset key."})
                    return
                icongen_state.save_library_edit(key, str(data.get("name", "")).strip(),
                                                str(data.get("category", "")).strip(),
                                                str(data.get("words", "")).strip(), email)
                self.send_json(200, {"ok": True})
                return
            history_id = str(data.get("id", "")).strip()
            row = history_store.get_history_row(history_id) if history_id else None
            if not row or row.get("kind") != "icon":
                self.send_json(404, {"error": "No such icon."})
                return
            if self.path == "/api/icongen/used":
                icongen_state.mark_used(history_id, str(data.get("how", "")))
            else:
                icongen_state.set_rejected(history_id, bool(data.get("rejected", True)), email)
            self.send_json(200, {"ok": True, "id": history_id})
            return

        # Vehicle catalogue prompt builder — resolves + validates every ID
        # server-side (never trusts the client's selection) then returns the
        # structured positive/negative prompt. See catalogue_prompt_builder.py.
        if self.path == "/api/prompts/build":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            perm_ok, perm_err = require_permission(email, user_store.IMAGE_GEN_ALLOWED)
            if not perm_ok:
                self.send_json(403, perm_err)
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            try:
                result = catalogue_prompt_builder.build_prompt(
                    make_id=data.get("make_id"),
                    model_family_id=data.get("model_family_id"),
                    generation_id=data.get("generation_id"),
                    market_phase_id=data.get("market_phase_id"),
                    variant_id=data.get("variant_id"),
                    colour_id=data.get("colour_id"),
                    camera_preset=data.get("camera_preset", "front_driver_three_quarter"),
                    output=data.get("output") or {},
                )
            except catalogue_prompt_builder.ConfigurationError as e:
                self.send_json(400, {"error": str(e)})
                return
            except Exception as e:
                self.send_json(500, {"error": f"Prompt build failed: {e}"})
                return
            self.send_json(200, result)
            return

        # Login — validates the email domain and issues a signed session token.
        # Login only proves identity now; it always succeeds for a valid acko.tech
        # address (creating a 'No access' user record on first sight). Whether that
        # user can actually do anything is decided per gated feature, not here.
        if self.path == "/auth/login":
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            email = str(data.get("email", "")).strip().lower()
            if not is_allowed_email(email):
                self.send_json(403, {"error": f"Access is limited to @{ALLOWED_EMAIL_DOMAIN} email addresses."})
                return
            user = user_store.get_or_create_user(email)
            token = make_session(email)
            self.send_json(200, {
                "token": token, "email": email, "expiresIn": SESSION_TTL_SECONDS,
                "permission": user["permission"],
            })
            return

        # Admin-only: change a user's permission level.
        if self.path == "/admin/users/update":
            ok, admin_email = require_admin(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(403, {"error": "Admin access required."})
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            target_email = str(data.get("email", "")).strip().lower()
            new_permission = str(data.get("permission", "")).strip()
            if not is_allowed_email(target_email):
                self.send_json(400, {"error": f"Access is limited to @{ALLOWED_EMAIL_DOMAIN} email addresses."})
                return
            user_store.get_or_create_user(target_email)
            try:
                updated = user_store.set_permission(target_email, new_permission, granted_by=admin_email)
            except ValueError as e:
                self.send_json(400, {"error": str(e)})
                return
            self.send_json(200, {"user": updated})
            return

        # Admin-only: permanently remove a user (and any pending request) from the store.
        if self.path == "/admin/users/delete":
            ok, admin_email = require_admin(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(403, {"error": "Admin access required."})
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            target_email = str(data.get("email", "")).strip().lower()
            if target_email == admin_email:
                self.send_json(400, {"error": "You can't delete your own admin account."})
                return
            try:
                user_store.delete_user(target_email)
            except ValueError as e:
                self.send_json(400, {"error": str(e)})
                return
            self.send_json(200, {"ok": True})
            return

        # Self-service: generate a personal access token for the /mcp endpoint.
        # Any signed-in user may create one for themselves — see /account/tokens (GET).
        if self.path == "/account/tokens/create":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            label = str(data.get("label", "")).strip()[:80]
            raw_token, record = user_store.create_api_token(email, label=label)
            self.send_json(200, {"token": raw_token, "record": record})
            return

        # Self-service: revoke one of your own tokens.
        if self.path == "/account/tokens/revoke":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
                token_id = int(data.get("id"))
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            try:
                user_store.revoke_api_token(token_id, requester_email=email)
            except ValueError as e:
                self.send_json(400, {"error": str(e)})
                return
            self.send_json(200, {"ok": True})
            return

        # Admin-only: force-revoke any user's token (offboarding, suspected leak).
        if self.path == "/admin/tokens/revoke":
            ok, admin_email = require_admin(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(403, {"error": "Admin access required."})
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
                token_id = int(data.get("id"))
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            try:
                user_store.revoke_api_token(token_id, requester_email=admin_email, allow_any=True)
            except ValueError as e:
                self.send_json(400, {"error": str(e)})
                return
            self.send_json(200, {"ok": True})
            return

        # Character reference library — add a new character (any signed-in
        # generation-capable user; additive/low-blast-radius, unlike delete below).
        if self.path == "/api/characters/create":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            perm_ok, perm_err = require_permission(email, user_store.IMAGE_GEN_ALLOWED)
            if not perm_ok:
                self.send_json(403, perm_err)
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            name = str(data.get("name", "")).strip()[:80]
            image_b64 = str(data.get("image_b64", "")).strip()
            if not name or not image_b64.startswith("data:"):
                self.send_json(400, {"error": "name and image_b64 (data URI) are required."})
                return
            mime = "image/jpeg"
            try:
                header, image_b64 = image_b64.split(",", 1)
                if ";base64" in header and ":" in header:
                    maybe_mime = header.split(":", 1)[1].split(";", 1)[0]
                    if maybe_mime.startswith("image/"):
                        mime = maybe_mime
                raw = base64.b64decode(image_b64, validate=False)
            except Exception:
                self.send_json(400, {"error": "Invalid image_b64."})
                return
            try:
                record = character_store.create_character(
                    name, raw, mime,
                    role=str(data.get("role", ""))[:80],
                    location=str(data.get("location", ""))[:80],
                    age=str(data.get("age", ""))[:20],
                    created_by=email,
                )
            except ValueError as e:
                self.send_json(400, {"error": str(e)})
                return
            self.send_json(200, {"character": record})
            return

        # Character reference library — admin-only delete: this removes a shared
        # resource other people's generations may depend on for consistency, so
        # it gets the higher bar (matches /admin/tokens/revoke vs /account/tokens/revoke).
        if self.path == "/admin/characters/delete":
            ok, admin_email = require_admin(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(403, {"error": "Admin access required."})
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            char_id = str(data.get("id", "")).strip()
            try:
                character_store.delete_character(char_id)
            except ValueError as e:
                self.send_json(400, {"error": str(e)})
                return
            self.send_json(200, {"ok": True})
            return

        # Character reference library — admin-only rename/metadata edit.
        if self.path == "/admin/characters/update":
            ok, admin_email = require_admin(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(403, {"error": "Admin access required."})
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            char_id = str(data.get("id", "")).strip()
            kwargs = {}
            for field in ("name", "role", "location", "age"):
                if field in data:
                    kwargs[field] = str(data.get(field) or "")
            try:
                record = character_store.update_character(char_id, **kwargs)
            except ValueError as e:
                self.send_json(400, {"error": str(e)})
                return
            self.send_json(200, {"character": record})
            return

        # Shared history — delete your own item, or (Admin) anyone's. Closer to
        # /account/tokens/revoke's self-service model than the Admin-only
        # character delete: nothing else references a history row by id, so
        # letting people clean up their own noise while Admins moderate the
        # rest fits a shared gallery better than an Admin-only landmine.
        # Save / unsave one icon to the caller's own collection. `saved`
        # is the desired end state, so a double-click can't flip it twice.
        if self.path == "/api/collections/toggle":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            perm_ok, perm_err = require_permission(email, user_store.IMAGE_GEN_ALLOWED)
            if not perm_ok:
                self.send_json(403, perm_err)
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            item_id = str(data.get("id", "")).strip()
            if not item_id:
                self.send_json(400, {"error": "Missing image id."})
                return
            if data.get("saved"):
                collection_store.add(
                    email, item_id,
                    cached_title=str(data.get("cachedTitle", ""))[:300],
                    cached_ts=data.get("cachedTs") if isinstance(data.get("cachedTs"), int) else None,
                )
            else:
                collection_store.remove(email, item_id)
            self.send_json(200, {"ok": True, "saved": bool(data.get("saved"))})
            return

        # Empty the caller's own collection. Never touches anyone else's.
        if self.path == "/api/collections/clear":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            collection_store.clear(email)
            self.send_json(200, {"ok": True})
            return

        if self.path == "/api/history/delete":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            hist_id = str(data.get("id", "")).strip()
            row = history_store.get_history_row(hist_id)
            if row is None:
                self.send_json(404, {"error": "No such history item."})
                return
            if row["email"] != email and user_store.get_permission(email) != "Admin":
                self.send_json(403, {"error": "You can only delete your own history items."})
                return
            # Icon Gen only: an icon in the approval flow can't vanish from under it.
            if row["kind"] == "icon" and icongen_flow.is_waiting(hist_id):
                self.send_json(409, {"error": "This icon is in the approval flow, so it can't be deleted."})
                return
            try:
                history_store.delete_history_row(hist_id)
            except ValueError as e:
                self.send_json(400, {"error": str(e)})
                return
            # Best-effort: a stale bookmark is harmless, a failed delete is not.
            try:
                collection_store.remove_item_everywhere(hist_id)
            except Exception as e:
                print(f"[collections] cleanup after delete failed: {e}")
            self.send_json(200, {"ok": True})
            return

        # Any signed-in user can send feedback — not gated by IMAGE_GEN_ALLOWED,
        # since reporting a problem (e.g. "I can't get access") shouldn't require
        # the access this is about. Every Admin sees the shared list below.
        if self.path == "/api/feedback/create":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            try:
                feedback_store.create_feedback(
                    email,
                    str(data.get("message", "")),
                    category=str(data.get("category", "other")),
                )
            except ValueError as e:
                self.send_json(400, {"error": str(e)})
                return
            self.send_json(200, {"ok": True})
            return

        # Admin-only: mark a feedback item reviewed/unreviewed, to keep the list manageable.
        # Approving a generation is what promotes it into the reusable Style 03
        # library, so it is deliberately admin-only — the tool owner curates it.
        # Rename an icon in the Style 03 library. The prompt is never changed —
        # it stays the record of what was asked for.
        # Admin-only: rename a Style 03 library asset. The label lives in the
        # manifest, and for canonical subjects ALSO in canonical_meta, which
        # takes precedence when the dropdown and matcher are built — so both
        # have to move together or a rename half-applies.
        if self.path == "/admin/style03/label":
            ok, _admin_email = require_admin(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(403, {"error": "Admin access required."})
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            group = str(data.get("group", "")).strip()
            key = str(data.get("key", "")).strip()
            label = str(data.get("label", "")).strip()[:160]
            if group not in ("core", "reference", "semantic", "logo"):
                self.send_json(400, {"error": "Unknown library group."})
                return
            if not key or not label:
                self.send_json(400, {"error": "Both an asset and a name are required."})
                return
            man_path = paths.STYLE03_MANIFEST
            set_path = paths.STYLE03_SETTINGS
            try:
                with open(man_path, "r", encoding="utf-8") as f:
                    man = json.load(f)
                if key not in man.get(group, {}):
                    self.send_json(404, {"error": "No such asset in that group."})
                    return
                man[group][key]["label"] = label
                tmp = man_path + ".tmp"
                with open(tmp, "w", encoding="utf-8") as f:
                    json.dump(man, f, indent=2, ensure_ascii=False)
                os.replace(tmp, man_path)

                if group == "core":
                    with open(set_path, "r", encoding="utf-8") as f:
                        cfg = json.load(f)
                    if key in cfg.get("canonical_meta", {}):
                        cfg["canonical_meta"][key]["label"] = label
                        tmp = set_path + ".tmp"
                        with open(tmp, "w", encoding="utf-8") as f:
                            json.dump(cfg, f, indent=2, ensure_ascii=False)
                        os.replace(tmp, set_path)
            except Exception as e:
                self.send_json(500, {"error": f"Could not save the name: {e}"})
                return
            self.send_json(200, {"ok": True, "group": group, "key": key, "label": label})
            return

        if self.path == "/admin/history/title":
            ok, _admin_email = require_admin(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(403, {"error": "Admin access required."})
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            history_id = str(data.get("id", "")).strip()
            if not history_id:
                self.send_json(400, {"error": "Missing image id."})
                return
            title = str(data.get("title", "")).strip()
            if not history_store.set_title(history_id, title):
                self.send_json(404, {"error": "No such history item."})
                return
            self.send_json(200, {"ok": True, "id": history_id, "title": title[:120]})
            return

        if self.path == "/admin/history/approve":
            ok, admin_email = require_admin(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(403, {"error": "Admin access required."})
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            history_id = str(data.get("id", "")).strip()
            approved = bool(data.get("approved", True))
            # Approving is where an icon gets its library name, so the rename
            # rides along rather than needing a second round-trip.
            if "title" in data:
                try:
                    history_store.set_title(history_id, str(data.get("title", "")))
                except Exception as e:
                    print(f"[history] could not set title on {history_id}: {e}")
            try:
                found = history_store.set_approved(history_id, approved, admin_email)
            except ValueError as e:
                self.send_json(400, {"error": str(e)})
                return
            if not found:
                self.send_json(404, {"error": "No such history item."})
                return
            # Icongen: approved visuals are kept, so browsers may cache them for
            # a year; un-approving puts them back on the 30-day draft header.
            try:
                row = history_store.get_history_row(history_id)
                key = blob_store.key_from_url((row or {}).get("imageUrl") or "")
                if row and row.get("kind") == "icon" and key:
                    blob_store.set_icongen_cache(
                        key, blob_store.ICONGEN_CACHE_CONTROL if approved
                        else blob_store.ICONGEN_DRAFT_CACHE_CONTROL)
            except Exception as e:
                print(f"[icongen] could not update cache header for {history_id}: {e}")
            self.send_json(200, {"ok": True, "id": history_id, "approved": approved})
            return

        if self.path == "/admin/feedback/resolve":
            ok, _admin_email = require_admin(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(403, {"error": "Admin access required."})
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            try:
                feedback_store.set_resolved(str(data.get("id", "")).strip(), bool(data.get("resolved", True)))
            except ValueError as e:
                self.send_json(400, {"error": str(e)})
                return
            self.send_json(200, {"ok": True})
            return

        # Admin-only: permanently remove a feedback item.
        if self.path == "/admin/feedback/delete":
            ok, _admin_email = require_admin(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(403, {"error": "Admin access required."})
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            try:
                feedback_store.delete_feedback(str(data.get("id", "")).strip())
            except ValueError as e:
                self.send_json(400, {"error": str(e)})
                return
            self.send_json(200, {"ok": True})
            return

        # Persist any generation / edit / cutout to ./generated (local disk; S3 later).
        if self.path == "/api/generated/save":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            perm_ok, perm_err = require_permission(email, user_store.IMAGE_GEN_ALLOWED)
            if not perm_ok:
                self.send_json(403, perm_err)
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return
            kind = str(data.get("kind") or "generate").strip() or "generate"
            mime = str(data.get("mime") or "image/png").strip() or "image/png"
            image_b64 = str(data.get("image_b64") or "").strip()
            image_url = str(data.get("image_url") or "").strip()
            hist_prompt = str(data.get("prompt") or "")
            hist_full_prompt = str(data.get("full_prompt") or "")
            hist_model = str(data.get("model") or "")
            hist_model_id = str(data.get("model_id") or "")
            hist_ratio = str(data.get("ratio") or "")
            hist_resolution = str(data.get("resolution") or "")
            hist_batch_id = data.get("batch_id") or None
            hist_variant_of = data.get("variant_of") or None
            hist_product = str(data.get("product") or "")
            hist_vehicle = data.get("vehicle") if isinstance(data.get("vehicle"), dict) else None
            raw = None
            if image_b64.startswith("data:"):
                try:
                    header, image_b64 = image_b64.split(",", 1)
                    if ";base64" in header and ":" in header:
                        maybe_mime = header.split(":", 1)[1].split(";", 1)[0]
                        if maybe_mime.startswith("image/"):
                            mime = maybe_mime
                except ValueError:
                    image_b64 = ""
            if image_b64:
                try:
                    raw = base64.b64decode(image_b64, validate=False)
                except Exception:
                    self.send_json(400, {"error": "Invalid image_b64."})
                    return
            elif image_url.startswith("http://") or image_url.startswith("https://"):
                try:
                    req = urllib.request.Request(
                        image_url,
                        headers={"User-Agent": "ACKO-Gen-Proxy/1.0", "Accept": "image/*,*/*"},
                        method="GET",
                    )
                    with urllib.request.urlopen(req, timeout=60) as r:
                        raw = r.read()
                        ctype = (r.headers.get("Content-Type") or "").split(";")[0].strip()
                        if ctype.startswith("image/"):
                            mime = ctype
                except Exception as ex:
                    self.send_json(502, {"error": f"Could not download image for local save: {ex}"})
                    return
            else:
                self.send_json(400, {"error": "Provide image_b64 or image_url."})
                return
            try:
                saved = save_generated_bytes(raw, mime=mime, kind=kind, email=email)
            except Exception as ex:
                self.send_json(500, {"error": f"Failed to save generated image: {ex}"})
                return
            try:
                saved["history_id"] = history_store.add_history_row(
                    email, saved["url"], mime, kind=kind,
                    prompt=hist_prompt, full_prompt=hist_full_prompt,
                    model=hist_model, model_id=hist_model_id,
                    ratio=hist_ratio, resolution=hist_resolution,
                    batch_id=hist_batch_id, variant_of=hist_variant_of,
                    product=hist_product, vehicle=hist_vehicle,
                )
            except Exception as ex:
                _log_gen_debug(f"history row insert failed: {ex}")
            self.send_json(200, saved)
            return

        # Vehicle / results: background removal via remove.bg (car mode).
        # Same API as https://github.com/remove-bg/remove-bg-cli
        if self.path == "/api/vehicle/remove-bg":
            ok, email = verify_session(self.headers.get("x-session-token", ""))
            if not ok:
                self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
                return
            perm_ok, perm_err = require_permission(email, user_store.IMAGE_GEN_ALLOWED)
            if not perm_ok:
                self.send_json(403, perm_err)
                return
            if not REMOVE_BG_API_KEY:
                self.send_json(500, {
                    "error": (
                        "REMOVE_BG_API_KEY is not configured. Add it to .env "
                        "(from https://www.remove.bg/dashboard#api-key)."
                    )
                })
                return
            length = int(self.headers.get("Content-Length", 0))
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self.send_json(400, {"error": "Invalid request body."})
                return

            image_url = str(data.get("image_url") or "").strip()
            image_b64 = str(data.get("image_b64") or "").strip()
            if image_b64.startswith("data:"):
                # data:image/png;base64,....
                try:
                    image_b64 = image_b64.split(",", 1)[1]
                except IndexError:
                    image_b64 = ""

            image_bytes = None
            if image_b64:
                try:
                    image_bytes = base64.b64decode(image_b64, validate=False)
                except Exception:
                    self.send_json(400, {"error": "Invalid image_b64."})
                    return
            elif image_url.startswith("http://") or image_url.startswith("https://"):
                pass
            else:
                self.send_json(400, {
                    "error": "Provide image_url or image_b64 for background removal."
                })
                return

            try:
                png_bytes, meta = remove_bg_cutout(
                    image_url=image_url if not image_bytes else None,
                    image_bytes=image_bytes,
                )
            except RuntimeError as ex:
                msg = str(ex)
                try:
                    parsed = json.loads(msg)
                    status = int(parsed.get("status") or 502)
                    body = parsed.get("body") or {"error": msg}
                    if isinstance(body, dict):
                        self.send_json(status, body)
                    else:
                        self.send_json(status, {"error": str(body)})
                except Exception:
                    self.send_json(502, {"error": f"remove.bg failed: {msg[:400]}"})
                return
            except Exception as ex:
                self.send_json(502, {"error": f"Background removal failed: {ex}"})
                return

            saved = None
            try:
                saved = save_generated_bytes(png_bytes, mime="image/png", kind="no-bg", email=email)
            except Exception as ex:
                _log_gen_debug(f"local save (no-bg) failed: {ex}")
            history_id = None
            if saved:
                try:
                    history_id = history_store.add_history_row(
                        email, saved["url"], "image/png", kind="no-bg",
                        variant_of=data.get("variant_of") or None,
                        product=str(data.get("product") or ""),
                        vehicle=data.get("vehicle") if isinstance(data.get("vehicle"), dict) else None,
                    )
                except Exception as ex:
                    _log_gen_debug(f"history row insert failed (no-bg): {ex}")
            payload = {
                "b64": base64.b64encode(png_bytes).decode("ascii"),
                "mime": "image/png",
                "provider": meta.get("provider", "remove.bg"),
                "shadow": meta.get("shadow", "car"),
                "credits_charged": meta.get("credits_charged"),
                "detected_type": meta.get("detected_type"),
            }
            if saved:
                payload["local_url"] = saved["url"]
            if history_id:
                payload["history_id"] = history_id
            self.send_json(200, payload)
            return

        target, provider = route(self.path)
        if not target:
            self.send_response(404)
            self.end_headers()
            return

        ok, email = verify_session(self.headers.get("x-session-token", ""))
        if not ok:
            self.send_json(401, {"error": "Not signed in. Please sign in with your acko.tech email."})
            return
        perm_ok, perm_err = require_permission(email, user_store.IMAGE_GEN_ALLOWED)
        if not perm_ok:
            self.send_json(403, perm_err)
            return

        # "Animate" (image-to-video) submissions route through this same
        # generic proxy — give them their own, tighter daily cap instead of
        # sharing DAILY_GENERATION_LIMIT, since video costs meaningfully more
        # per call. Detected by path shape (/v1/ai/image-to-video/<model>),
        # not by an explicit flag, since this proxy is a thin pass-through.
        if "/image-to-video/" in self.path:
            used_today = history_store.count_today(email, kind="animate")
            if used_today >= DAILY_VIDEO_LIMIT:
                self.send_json(429, {
                    "error": f"Daily video generation limit reached ({DAILY_VIDEO_LIMIT}/day). "
                             "Try again tomorrow.",
                    "used": used_today,
                    "limit": DAILY_VIDEO_LIMIT,
                })
                return
        else:
            used_today = history_store.count_today(email)
            if used_today >= DAILY_GENERATION_LIMIT:
                self.send_json(429, {
                    "error": f"Daily image generation limit reached ({DAILY_GENERATION_LIMIT}/day). "
                             "Try again tomorrow.",
                    "used": used_today,
                    "limit": DAILY_GENERATION_LIMIT,
                })
                return

        length = int(self.headers.get("Content-Length", 0))
        body_in = self.rfile.read(length)

        # Vehicle Image Gen: attach the universal base reference server-side so
        # the browser never sees or embeds the reference image in the prompt.
        if (
            provider == "magnific"
            and self.headers.get("x-acko-vehicle-ref", "").strip() == "1"
            and "nano-banana" in (self.path or "")
        ):
            ref_uri = get_vehicle_reference_image()
            if not ref_uri:
                self.send_json(500, {"error": "Vehicle base reference image is missing on the server."})
                return
            try:
                payload = json.loads(body_in or b"{}")
            except json.JSONDecodeError:
                self.send_json(400, {"error": "Invalid JSON body."})
                return
            payload.pop("use_vehicle_reference", None)
            # Always attach Baleno/base for camera/lighting. If the client also sent
            # reference_images (e.g. user model-identity / facelift photo), keep those
            # after the base ref (Magnific allows up to 3). Edit/mirror omit
            # x-acko-vehicle-ref so they are not rewritten here.
            view = (self.headers.get("x-acko-vehicle-view") or "driver").strip().lower()
            if view == "passenger":
                side_text = (
                    "PROMPT SIDE WINS: Indian RHD passenger-side front 3/4 — camera at the "
                    "front-LEFT corner, LEFT/passenger flank, ~35° yaw. Do NOT copy the "
                    "reference plate's left/right if it differs. Do NOT mirror incorrectly."
                )
            else:
                side_text = (
                    "PROMPT SIDE WINS: Indian RHD driver-side front 3/4 — camera at the "
                    "front-RIGHT corner, RIGHT/driver flank, steering wheel on the RIGHT, "
                    "~35° yaw. Do NOT copy the reference plate's left/right if it differs. "
                    "Do NOT mirror or flip to the opposite side."
                )
            base_ref = {
                "image": ref_uri,
                "mime_type": get_vehicle_reference_mime(),
                "text": (
                    "Baleno/base vehicle reference — lock ONLY: camera HEIGHT (~1.2 m / "
                    "headlight level), ~85 mm framing style, pitch/roll, distance/crop, "
                    "centering, soft studio lighting/highlights, straight tyre orientation, "
                    "and soft tyre contact shadow on true alpha (no checkerboard). "
                    + side_text
                    + " Do not reproduce checkerboard transparency; output true alpha PNG "
                    "with natural ground contact shadow only. "
                    "If an ADDITIONAL MODEL REFERENCE is also attached, that photo defines "
                    "the car’s grille, lamps, bumper, wheels/tyres, and body design — "
                    "this Baleno/base image remains camera and lighting only."
                ),
            }
            existing_refs = payload.get("reference_images")
            client_sent_refs = isinstance(existing_refs, list) and any(
                isinstance(x, dict) and x.get("image") for x in existing_refs
            )
            # Sanitize client model-identity refs (image/jpg → jpeg, etc.)
            # before merging with Baleno/base — Freepik 400s on bad mime_type.
            extra = sanitize_reference_images(existing_refs)
            if client_sent_refs and not extra:
                self.send_json(
                    400,
                    {
                        "error": (
                            "Model reference image has an unsupported mime_type "
                            "(use PNG, JPEG, or WebP). Re-add the reference photo and try again."
                        )
                    },
                )
                return
            # Model-identity refs first (car design), then Baleno/base (camera). Cap 3.
            payload["reference_images"] = (extra[:2] + [base_ref])[:3]
            body_in = json.dumps(payload).encode()
            mimes = [r.get("mime_type") for r in payload["reference_images"]]
            _log_gen_debug(
                f"vehicle create refs={len(payload['reference_images'])} "
                f"mimes={mimes} client_extra={len(extra)} "
                f"body_bytes={len(body_in)} path={self.path}"
            )

        req = urllib.request.Request(target, data=body_in, headers=upstream_headers(provider, self.headers), method="POST")

        # Image generation/edit calls are synchronous upstream and routinely run
        # past 90s at high quality — a short timeout here surfaces as a failed
        # generation even though the upstream request was still working.
        upstream_timeout = 300 if "/images/" in self.path else 90

        try:
            with urllib.request.urlopen(req, timeout=upstream_timeout) as r:
                body_out = r.read()
            self.send_response(r.status)
            self.send_header("Content-Type", "application/json")
            self.send_cors()
            self.end_headers()
            self.wfile.write(body_out)
            if "nano-banana" in (self.path or "") and self.command == "POST":
                _log_gen_debug(f"upstream OK status={r.status} path={self.path}")
        except urllib.error.HTTPError as e:
            body_out = e.read()
            _log_gen_debug(
                f"upstream HTTP {e.code} path={self.path} "
                f"req_bytes={len(body_in)} err={body_out[:240]!r}"
            )
            # Freepik/CDN often returns HTML 502/403 for oversized reference payloads —
            # convert to a clear JSON error the UI can show.
            ctype = (e.headers.get("Content-Type") or "").lower() if e.headers else ""
            if e.code in (413, 502, 503) or "text/html" in ctype:
                self.send_json(
                    e.code if e.code >= 400 else 502,
                    {
                        "error": (
                            "Image generation upstream rejected the request "
                            f"(HTTP {e.code}). If you attached a reference photo, try a "
                            "smaller image or remove it and generate again."
                        )
                    },
                )
                return
            self.send_response(e.code)
            self.send_header("Content-Type", "application/json")
            self.send_cors()
            self.end_headers()
            self.wfile.write(body_out)
        except Exception as ex:
            _log_gen_debug(f"upstream exception path={self.path}: {ex}")
            # A stalled upstream surfaces here as socket's bare "The read
            # operation timed out", which reached the user verbatim and says
            # nothing about what happened or what to do about it.
            if isinstance(ex, (TimeoutError, OSError)) and "timed out" in str(ex).lower():
                detail = (
                    "The image service stopped responding, so the request was dropped "
                    f"after {upstream_timeout // 60} minutes. Nothing came back and "
                    "nothing was saved. This is almost always a temporary stall "
                    "upstream rather than a problem with your prompt — generate again. "
                    "If it keeps happening, try with fewer reference images."
                )
            else:
                detail = str(ex)
            msg = json.dumps({"error": detail}).encode()
            self.send_response(502)
            self.send_header("Content-Type", "application/json")
            self.send_cors()
            self.end_headers()
            self.wfile.write(msg)

# The class above is named `handler` (not, say, `ProxyHandler`) specifically
# because Vercel's Python runtime statically scans api/*.py for a top-level
# `class handler(BaseHTTPRequestHandler)` definition — a `handler = SomeClass`
# alias assignment is NOT recognized, only the literal class statement.
# Harmless for local dev/Render, which use the ThreadingHTTPServer below.

if __name__ == "__main__":
    # Fail fast here, same as before — unlike the serverless request path,
    # a persistent process should refuse to start at all if the DB is
    # unreachable, rather than accept connections it can't actually serve.
    _ensure_initialized()
    # 0.0.0.0 so this works both locally and on a real host.
    server = ThreadingHTTPServer(("0.0.0.0", PORT), handler)
    print(f"\n  ACKO Image Generator proxy running on port {PORT}")
    print(f"  Icongen            → http://localhost:{PORT}/icongen.html")
    print(f"  Imagen, Vehiclegen → http://localhost:{PORT}/generate.html\n")
    if not MAGNIFIC_KEY:
        print("  WARNING: MAGNIFIC_KEY is not set in .env — image generation will fail with a 401/403 until it is.\n")
    if not OPENAI_API_KEY:
        print("  WARNING: OPENAI_API_KEY is not set in .env — the GPT Image 1 model will fail with a 401 until it is.\n")
    if not REMOVE_BG_API_KEY:
        print("  WARNING: REMOVE_BG_API_KEY is not set in .env — Vehicle Remove BG will fail until it is.\n")
    else:
        print("  remove.bg API key loaded — Vehicle Remove BG uses type=car + car shadow.\n")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n  Stopped.")

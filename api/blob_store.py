"""
Supabase Storage helper for ACKO Image Generator.

Accessed via boto3's S3-compatible API (Supabase Storage supports this
directly — Project Settings → Storage → S3 Connection). The bucket is
Public, which Supabase allows for free (no payment method required, unlike
Cloudflare R2/Backblaze B2's public-bucket options) — so uploads return a
permanent public URL straight away; nothing needs to be re-signed on every
read the way the previous Backblaze setup required.
"""
import os
import uuid

import boto3
from botocore.config import Config

SUPABASE_S3_ENDPOINT = os.environ.get("SUPABASE_S3_ENDPOINT", "")  # e.g. https://<project-ref>.supabase.co/storage/v1/s3
SUPABASE_S3_REGION = os.environ.get("SUPABASE_S3_REGION", "")  # e.g. ap-southeast-1
SUPABASE_ACCESS_KEY_ID = os.environ.get("SUPABASE_ACCESS_KEY_ID", "")
SUPABASE_SECRET_ACCESS_KEY = os.environ.get("SUPABASE_SECRET_ACCESS_KEY", "")
SUPABASE_BUCKET = os.environ.get("SUPABASE_BUCKET_NAME", "")
# The public URL base for objects in this bucket — derived from the same
# project ref as the S3 endpoint, e.g.
# https://<project-ref>.supabase.co/storage/v1/object/public/<bucket>
SUPABASE_PROJECT_URL = os.environ.get("SUPABASE_PROJECT_URL", "")

_client = None


def _get_client():
    global _client
    if _client is not None:
        return _client
    if not (SUPABASE_S3_ENDPOINT and SUPABASE_S3_REGION and SUPABASE_ACCESS_KEY_ID
            and SUPABASE_SECRET_ACCESS_KEY and SUPABASE_BUCKET and SUPABASE_PROJECT_URL):
        raise RuntimeError(
            "SUPABASE_S3_ENDPOINT, SUPABASE_S3_REGION, SUPABASE_ACCESS_KEY_ID, "
            "SUPABASE_SECRET_ACCESS_KEY, SUPABASE_BUCKET_NAME, and "
            "SUPABASE_PROJECT_URL must all be set — create a Supabase Storage "
            "bucket (set to Public) and an S3 access key under Project "
            "Settings → Storage → S3 Connection."
        )
    _client = boto3.client(
        "s3",
        endpoint_url=SUPABASE_S3_ENDPOINT,
        aws_access_key_id=SUPABASE_ACCESS_KEY_ID,
        aws_secret_access_key=SUPABASE_SECRET_ACCESS_KEY,
        # Bounded timeouts: an unreachable/slow Supabase endpoint would otherwise
        # hang put_object/delete_object with no error, which from the browser
        # looks identical to a frozen "Generating…" spinner.
        config=Config(signature_version="s3v4", connect_timeout=10, read_timeout=30,
                      retries={"max_attempts": 2}),
        region_name=SUPABASE_S3_REGION,
    )
    return _client


def upload_bytes(data, mime, path_hint):
    """Uploads bytes to the (public) Supabase bucket under a key derived
    from path_hint plus a random suffix (so repeated uploads never
    collide). Returns the permanent public URL directly — the bucket is
    Public, so there's nothing to re-sign on later reads."""
    key = f"{path_hint}-{uuid.uuid4().hex[:12]}"
    _get_client().put_object(
        Bucket=SUPABASE_BUCKET, Key=key, Body=data,
        ContentType=mime or "application/octet-stream",
    )
    return f"{SUPABASE_PROJECT_URL.rstrip('/')}/storage/v1/object/public/{SUPABASE_BUCKET}/{key}"


def delete_urls(urls):
    """Best-effort delete of one or more previously-returned public URLs.
    Callers should treat failures as non-fatal — a stray orphaned object is
    a wart, not a bug. One delete_object call per key, not the batch
    DeleteObjects operation — Supabase's S3-compatibility layer doesn't
    support batch delete (returns an opaque error), single-object delete
    works fine."""
    if not urls:
        return
    urls = urls if isinstance(urls, list) else [urls]
    prefix = f"{SUPABASE_PROJECT_URL.rstrip('/')}/storage/v1/object/public/{SUPABASE_BUCKET}/"
    keys = [u[len(prefix):] for u in urls if u.startswith(prefix)]
    client = _get_client()
    for k in keys:
        try:
            client.delete_object(Bucket=SUPABASE_BUCKET, Key=k)
        except Exception:
            pass


# ---------------------------------------------------------------------------
# Icongen only. Nothing else calls these, so other modes keep upload_bytes()
# and its behaviour unchanged.
#
# Every Icongen object lives at a key that is never overwritten: generations
# get a random suffix, library replacements get a new -v2/-v3 key. That makes
# it safe to let browsers keep a copy for a year, which is what stops the same
# image being downloaded again on every visit (the cached-egress quota).
# Tiles show a 400px WebP thumbnail at thumbs/<key>.webp instead of the
# ~1 MB original; the original is still what downloads and generation use.
# ---------------------------------------------------------------------------
ICONGEN_CACHE_CONTROL = "public, max-age=31536000, immutable"
# Generations nobody has approved are deleted after ICONGEN_DRAFT_DAYS (see
# icongen_cleanup.py), so browsers shouldn't hold them longer than that.
# Approving one switches it to the one-year header.
ICONGEN_DRAFT_DAYS = 30
ICONGEN_DRAFT_CACHE_CONTROL = f"public, max-age={ICONGEN_DRAFT_DAYS * 86400}"
ICONGEN_THUMB_PX = 400


def public_url(key):
    return f"{SUPABASE_PROJECT_URL.rstrip('/')}/storage/v1/object/public/{SUPABASE_BUCKET}/{key}"


def key_from_url(url):
    prefix = public_url("")
    return url[len(prefix):] if url and url.startswith(prefix) else None


def thumb_key(key):
    return f"thumbs/{key}.webp"


def icongen_download_png(url, px, fmt="png", square=False):
    """A visual from this bucket, shrunk to `px` on its longest edge. PNG is
    losslessly optimised (same pixels); WebP is quality 85 with alpha, ~85%
    smaller, for screens. With `square`, the icon is centred on a clear px by px
    canvas (never stretched or enlarged). Only reads keys in our own bucket."""
    import io
    from PIL import Image
    prefix = public_url("")
    if not url or not url.startswith(prefix):
        raise ValueError("Not an Icongen image.")
    key = url[len(prefix):].split("?", 1)[0]
    if not key or ".." in key:
        raise ValueError("Not an Icongen image.")
    obj = _get_client().get_object(Bucket=SUPABASE_BUCKET, Key=key)
    im = Image.open(io.BytesIO(obj["Body"].read())).convert("RGBA")
    if max(im.size) > px:
        im.thumbnail((px, px), Image.LANCZOS)
    if square and im.size != (px, px):
        canvas = Image.new("RGBA", (px, px), (0, 0, 0, 0))
        canvas.paste(im, ((px - im.width) // 2, (px - im.height) // 2))
        im = canvas
    out = io.BytesIO()
    if fmt == "webp":
        im.save(out, "WEBP", quality=85, method=4)
    else:
        im.save(out, "PNG", optimize=True)
    return out.getvalue()


def make_thumbnail(data, px=ICONGEN_THUMB_PX):
    """400px WebP with the alpha channel kept, so transparency and the soft
    black shadow survive. Downscale only; a smaller source is left as is."""
    import io
    from PIL import Image
    im = Image.open(io.BytesIO(data))
    im = im.convert("RGBA")
    im.thumbnail((px, px), Image.LANCZOS)
    out = io.BytesIO()
    # method 4, not 6: ~70x faster (6 took ~3s per image) for a 3% bigger file.
    im.save(out, "WEBP", quality=85, method=4)
    return out.getvalue()


def put_icongen_object(key, data, mime="image/png", with_thumb=True,
                       cache_control=ICONGEN_CACHE_CONTROL):
    """Upload one Icongen object with browser caching and, for images,
    its thumbnail. The thumbnail is best-effort: a failure there must never
    lose the image itself. Returns the original's public URL."""
    client = _get_client()
    client.put_object(Bucket=SUPABASE_BUCKET, Key=key, Body=data,
                      ContentType=mime or "image/png",
                      CacheControl=cache_control)
    if with_thumb and (mime or "").startswith("image/"):
        try:
            client.put_object(Bucket=SUPABASE_BUCKET, Key=thumb_key(key),
                              Body=make_thumbnail(data), ContentType="image/webp",
                              CacheControl=cache_control)
        except Exception as e:
            print(f"[icongen] thumbnail failed for {key}: {e}")
    return public_url(key)


def upload_icongen(data, mime, path_hint):
    """upload_bytes() for Icongen generations: same unique-key scheme, plus a
    thumbnail. Starts as a draft, so it gets the short cache header."""
    return put_icongen_object(f"{path_hint}-{uuid.uuid4().hex[:12]}", data, mime,
                              cache_control=ICONGEN_DRAFT_CACHE_CONTROL)


def set_icongen_cache(key, cache_control):
    """Change the cache header on an image and its thumbnail without changing
    the bytes or the URL (S3 copy onto itself). Missing thumbnail is fine."""
    client = _get_client()
    for k in (key, thumb_key(key)):
        try:
            head = client.head_object(Bucket=SUPABASE_BUCKET, Key=k)
        except Exception:
            continue
        if head.get("CacheControl") == cache_control:
            continue
        client.copy_object(Bucket=SUPABASE_BUCKET, Key=k,
                           CopySource={"Bucket": SUPABASE_BUCKET, "Key": k},
                           MetadataDirective="REPLACE",
                           ContentType=head.get("ContentType") or "application/octet-stream",
                           CacheControl=cache_control)


def delete_icongen_key(key):
    """Delete an Icongen image and its thumbnail. Raises if the image itself
    can't be deleted, so the caller keeps its database row and retries."""
    client = _get_client()
    client.delete_object(Bucket=SUPABASE_BUCKET, Key=key)
    try:
        client.delete_object(Bucket=SUPABASE_BUCKET, Key=thumb_key(key))
    except Exception:
        pass

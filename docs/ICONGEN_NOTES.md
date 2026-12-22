# Icongen — handover notes

Icongen is the third mode of ACKO-Gen (after Imagen and Vehiclegen). It makes
ACKO **Style 03** 3D icons with GPT Image, guided by a rulebook and a library of
approved assets.

- **v1** is tagged `icongen-v1.0` (branch `icongen`).
- **v2** (UI revamp) is built on branch `icongen-v2`.
- Two folders, one repo (git worktree): `Documents/Icon gen test` is v1 on port
  **5700**; `Documents/Icongen v2` is v2 on port **5800**. Each has its own
  git-ignored `.env`; both share the same database, storage and library.

## Test deployment (16 Dec 2026)

- **Site:** https://icongen-v2.vercel.app/icongen.html — Vercel project `icongen-v2`
  (Hobby, fluid compute, region Mumbai `bom1`), deployed from the fork
  `sreekanthkarthikeyan-jpg/ACKO-Gen`, default branch `icongen-v2`. Pushing to the
  fork's `icongen-v2` redeploys it.
- **Database:** the Postgres inside the Supabase project (Mumbai), copied from
  the local database on 16 Dec (row-level security on, so Supabase's web API
  can't read it). Vercel uses the transaction pooler (port 6543).
- **Short link:** `ICONGEN_HOME=1` (Vercel, Production) makes the bare address
  redirect to `/icongen.html`. Without it, `/` is the shared generate.html, as
  on Roy's site. `/generate.html` works either way.
- **Settings:** in Vercel → Environment Variables; the source file is
  `vercel-settings.env` (git-ignored). Imagen/Vehiclegen keys are not set there.
- **One database for both:** since 16 Dec the local server's `.env`
  `DATABASE_URL` also points at the Supabase database (session pooler, 5432),
  so local and live show the same work. The old local database is still on
  this Mac (`LOCAL_DATABASE_URL`, commented out in `.env`) but is no longer
  updated. Local testing now writes to the live data: test drafts show up for
  the team too.

## Before going live — checklist

Keys never go to GitHub (`.env` is git-ignored), so a hosted copy has none until
they are entered in the host's settings (Vercel: **Settings → Environment
Variables**), then redeployed. Teammates only need the link, never the keys.

- [ ] **Agree hosting with Roy** — the repo and the hosting are his.
- [ ] `OPENAI_API_KEY` — every Icongen generation. Missing → the tool asks for an OpenAI key.
- [ ] Supabase storage — `SUPABASE_PROJECT_URL`, `SUPABASE_S3_ENDPOINT`,
      `SUPABASE_S3_REGION`, `SUPABASE_ACCESS_KEY_ID`, `SUPABASE_SECRET_ACCESS_KEY`,
      `SUPABASE_BUCKET_NAME` (`Icongen`). Missing → no library images, nothing saves.
- [ ] `DATABASE_URL` — the shared Postgres (history, approvals, collections).
- [ ] `SESSION_SECRET` — a fixed random value (`openssl rand -hex 32`); keeps sign-ins valid.
- [ ] `ADMIN_EMAILS` — your email, so you can approve icons.
- [ ] `CRON_SECRET` (**v2 only**) — random value (`openssl rand -hex 32`); lets the
      daily 30-day draft cleanup run. Missing → cleanup never runs (safe, nothing deleted).
- [ ] **Time limit** — `vercel.json` sets `maxDuration: 10` seconds; an icon takes
      longer, so raise it (e.g. 60+) or host on Render.
- [ ] After deploy: sign in, generate one icon, check the library and gallery show images.

Other modes' keys (`MAGNIFIC_KEY`, `REMOVE_BG_API_KEY`) belong to the shared app,
not Icongen — leave them to Roy.

## Ownership — read first

Only **Icongen** is ours. Do not change Imagen, Vehiclegen or shared behaviour.
`generate.html` holds all three modes, so Icongen changes must be gated
(`isIconMode()`, `kind === 'icon'`) and shared server code may only gain
additive, Icongen-only paths. For v2, prefer building Icongen as its own page.

## Where things are

| What | Where |
|---|---|
| UI (all modes, single file) | `web/generate.html` |
| **Icongen v2 page** | `web/icongen.html` + `web/icongen/` (see below) |
| Server (Python, port 5700) | `api/main.py` |
| Style 03 rules as data | `data/style03/style03_icon_settings.json` (invariants, derived clauses, controls, `canonical_meta` locks, `badge_suggestions`) |
| Library index | `data/style03/style03_asset_manifest.json` (groups: core, semantic, reference, logo) |
| Approved icons | `history` table rows with `approved = true` (title = library name) |
| Saved collections | `api/collection_store.py`, keyed by email |
| Images | Supabase Storage bucket `Icongen` (`style03/…` library, `generated/…` gallery, `thumbs/…` 400px WebP) |
| Database | local Postgres on 5433 (`~/.acko_gen_pgdata`) |

Do **not** use `02_COMPLETE_RULEBOOK_UPDATED.md` or `05_SEMANTIC_ASSET_GUIDE.md`
— they are older, weaker versions of the rules.

## Running it

See the [README](../README.md). `.env` holds live keys and is git-ignored:
never commit it.

## How generation works (short)

- Every Icongen request goes to OpenAI directly (`ICON_MODEL_ID`). The Magnific
  route was removed because it returned a glowing semi-transparent fringe.
- The prompt is built from the rulebook (`buildIconPrompt`, `buildIterationPrompt`).
  Re-prompts change only what was asked; everything else must stay the same.
- Attached library images each carry a numbered note (`IMAGE n: …`) so the model
  knows which image is the subject and which is the badge.
- With nothing selected, Generate attaches library matches by itself
  (`style03AutoPicks`): one subject per object word, approved icons only when the
  prompt asks for most of them, badges only when the symbol is named. A
  "Don't use library" switch sits under the Generate button.

## Icongen v2 (`/icongen.html`)

The new Icongen is its own page, so `generate.html` (shared) is untouched. It is
React 18 + `htm` from a CDN with no build step, on the ACKO design system.

| File | What it is |
|---|---|
| `web/icongen/app.js` | The screens: Library, Create (Combine / Generate / Refine), My work, Review |
| `web/icongen/copy.js` | **Every word the page shows.** The copywriter's text goes here only |
| `web/icongen/api.js` | Server calls (same session token as `generate.html`) |
| `web/icongen/app.css` | Layout, using DS tokens only |
| `web/icongen/library.json` | Category and search words for each library visual |
| `web/icongen/engine.js` | **Generated** — the Style 03 prompt code copied from `generate.html` by `scripts/icongen_extract_engine.py`. Edited by hand since (uploads, settings, back views), so re-running the script would delete those; it stops unless given `--force`. Copy prompt changes across by hand. De-duplicate once v1 is retired |
| `web/icongen/ds/` | Vendored ACKO DS (tokens, components, Euclid Circular B) |
| `api/icongen_state.py` | Two new tables: `icongen_state` (used / rejected, drives the Review queue) and `icongen_library` (curator edits to names, categories, search words) |

Server routes (additive, Icongen-only): `GET /icongen.html`, `/icongen/*`
(whitelisted file types), `GET /api/icongen/state` (admin), `GET
/api/icongen/library`, `POST /api/icongen/used`, `POST /admin/icongen/reject`,
`POST /admin/icongen/library`.

Rules the page follows: Review only shows visuals a designer downloaded or
saved to a collection; an approved later version takes the earlier ones out of
Pending; "Improved and added" shows only when someone else approved a version
of your visual. Curators are users with `Admin` permission.

## Adding or replacing a library asset

1. Check transparency (real alpha, transparent corners — reject baked checkerboards).
2. Pad to square if needed.
3. Upload with `blob_store.put_icongen_object(key, data, mime)` so it gets a
   thumbnail and one-year caching.
4. **Replacements always use a new key** (`@1k-v2.png`, `-v3`) — browsers cache
   images for a year, so an overwrite would show the old image. Delete the old object.
5. Add/update the manifest entry and, for canonical subjects, its `canonical_meta`
   lock (describe what must stay identical).
6. Check matching in the running app, then commit.

## Open items

- **White backgrounds removed (15 Dec 2026)** from 8 library visuals (Globe,
  Family, Maternity, Baggage, Coins, Cash wallet, Insurance policies, Premium
  increase), uploaded as `@1k-v2.png`. The old `@1k.png` files are **kept until
  this manifest is live**: the deployed site still points at them. Delete them
  after go-live (step 4 of "Adding or replacing a library asset").
- **Icongen v2, not yet checked (15 Dec 2026):** "Improved and added" and
  Swap in My work need a second account (a maker plus a curator); Generate with
  no library matches uses the plain generations endpoint, which wasn't run.
  Users with the "Icongen access" permission are blocked by
  `require_permission` (shared code: ask Roy). The new Icon Gen's own addresses
  (`/api/icongen/...`) accept that level since 22 December 2026.
- **Google sign-in (wanted later, 15 Dec 2026):** today sign-in is email only,
  with no check that the person owns that address. "Sign in with Google",
  limited to @acko.tech accounts, would fix that. Sign-in (`/auth/login`) is
  shared by all of ACKO Gen, so this is Roy's call, and it needs a Google OAuth
  client from ACKO's Google Workspace admin.
- **Sign-in runs out after 12 hours** (`SESSION_TTL_SECONDS`, shared). v2 reads
  the end time from the token and, when it has passed (or the server answers
  401), opens a "Sign in again" box over the current screen so work stays put.
  Without this, an expired Change/Refine showed "Failed to fetch": the server
  answers 401 before reading the uploaded image and drops the connection.
- **Supabase restored 12 Dec 2026** (free plan). The thumbnail backfill has run:
  every in-use image has a 400px thumbnail.
- **Cache headers:** the library and approved visuals are cached for 1 year;
  unapproved generations for 30 days (`ICONGEN_DRAFT_CACHE_CONTROL`). Approving
  or un-approving switches the header (`/admin/history/approve`).
- **30-day draft cleanup (built, not deployed):** `api/icongen_cleanup.py`
  deletes unapproved generations older than 30 days (image, thumbnail, history
  row). Never deletes approved, collection-saved or `style03/` items. Runs daily
  from Vercel cron (`/api/icongen/cleanup`, 03:00 UTC, 40 per run) once this
  branch is deployed **and `CRON_SECRET` is set in Vercel**. By hand:
  `scripts/icongen_cleanup.py --dry-run`.
  **The 30 days count from launch** (decided 14 Dec 2026): the first live run
  records its time in the `icongen_cleanup_state` table and deletes nothing
  until 30 days later, so drafts made before launch (about 126 already past
  30 days) get the full 30 days too. Dry runs never start the clock. **Don't
  run the script without `--dry-run` locally**: that would start the clock
  early, because v1, v2 and Vercel share one database.
- **Still to do:** make gallery delete also remove the file + thumbnail, add
  Delete next to Approve, and delete the 3 orphaned files (incl. old Shield
  tick/close images).
- **Figma library idea:** keep Supabase as storage; publish approved visuals as
  components in a Figma team library so replacements update every screen. Needs a
  small "Sync from Icongen" plugin.
- **Matching gaps:** "a person" matches nothing; Flight 1 lacks plane/aeroplane
  synonyms; six hospitals tie on "hospital".
- **Security:** rotate the OpenAI key in `.env` (it was exposed earlier).

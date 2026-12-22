# ACKO Gen: Icongen v2

Makes ACKO's Style 03 3D visuals from a library of approved assets, using
OpenAI's image model. The same server also hosts the older Imagen and
Vehiclegen modes.

## Run it

Needs Python 3.12 and Node. No system database is needed.

```bash
npm run setup
```

```bash
npm start
```

Open http://localhost:5800/icongen.html and sign in as `local.admin@acko.tech`.
Other `@acko.tech` addresses can sign in, but see nothing until an admin gives
them access. In the new front end they can send a request, which shows under
Pending Requests in the admin screen here.
On a Mac you can double-click `Start ACKO Image Gen.command` instead.

Setup creates `.env` from `.env.example`. The app opens without any keys, but:

| To do this | Set in `.env` |
|---|---|
| Generate visuals | `OPENAI_API_KEY` |
| Try the new Create screen without a key | `ICONGEN_SAMPLE_IMAGES=1`. Library icons stand in for new ones. Ignored once a key is set, and always on Vercel |
| Save them | all six `SUPABASE_*` values |
| Be an admin under your own address | `ADMIN_EMAILS` |
| Use Imagen and Vehiclegen | `MAGNIFIC_KEY`, `REMOVE_BG_API_KEY` |

Local data stays in `.local/pgdata`. If you point `DATABASE_URL` at the hosted
database, local testing writes to the team's live data.

On a Mac behind Zscaler, `npm start` also trusts the Zscaler certificate macOS already
trusts, for this app only. Without it, Python can't fetch or save images.

| Command | What it does |
|---|---|
| `npm test` | Checks that every page and file is served, private files aren't, and the approval flow works. The flow tests need the local database running (`npm start`) and are skipped without it |
| `npm run stop:db` | Stops the local database, which keeps running after the app stops |

## Where things are

| Folder | What's in it |
|---|---|
| `api/` | The Python server. `main.py` is the entry point and has to stay here for Vercel; `paths.py` says where every file lives; `*_store.py` are the database tables; `icongen_flow.py` holds the approval rules, `icongen_generate.py` makes the images for the new Create screen, `icongen_draft.py` marks drafts, and `icongen_routes.py` their addresses |
| `web/` | `icongen.html` and `icongen/` (this app), `generate.html` (Imagen and Vehiclegen) |
| `data/style03/` | Style 03 rules and the library index |
| `data/vehicles/` | Vehicle master list, and the catalogue built from it |
| `design-system/` | ACKO tokens and guidelines, served at `/Skills/` |
| `scripts/` | Setup, start and maintenance scripts |
| `tests/` | Checks for routes, approval and generation |
| `docs/` | [Handover notes](docs/ICONGEN_NOTES.md), [persona and voice](docs/ICONGEN_PERSONA.md), [Vercel](docs/DEPLOY_VERCEL.md), [Render](docs/DEPLOY_RENDER.md), [MCP](docs/CLAUDE_MCP_SETUP.md) |

`web/icongen/engine.js` started as a copy of the Style 03 code in
`web/generate.html`, made by `scripts/icongen_extract_engine.py`. It has been
edited by hand since, so edit it directly: regenerating it would delete the
uploaded-image, Style 03 settings and back-view features. The script stops
rather than do that.

## The redesign

The new Icon Gen front end is in `frontend/` and runs beside today's page. See `frontend/README.md` to start it and `docs/REDESIGN_PLAN.md` for the plan.

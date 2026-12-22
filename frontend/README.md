# Icon Gen front end

The redesigned Icon Gen (see `../docs/REDESIGN_PLAN.md`). It runs beside today's page, which it doesn't change.

```bash
npm start                        # in the repo root: the app and its local database, port 5800
npm --prefix frontend install    # first time only, on the ACKO Dev VPN
npm --prefix frontend run dev    # this front end, http://localhost:5801
npm --prefix frontend test       # library and category checks
```

**Design system.** `@acko/*` 4.0.3 comes from ACKO's own registry (`.npmrc`), so installing needs the VPN. Two rules:

- Use an ACKO component first. Build our own part only when there is none, and say so.
- Never restyle one. Our CSS places components; it doesn't set their colours, sizes, borders or tokens. Pick another `variant` or `size` instead.

`@acko/css` is written for Tailwind, which compiles those files and adds its base reset; our own styles don't use it. `src/umbrella/missing-tokens.css` fills in tokens that `@acko/css` uses and `@acko/tokens` 4.0.3 doesn't have. To update: raise the versions together, delete that file, and look at Dialog, the filter pills and the toast. Icons are Hugeicons.

**Try it as two people.** With both servers running, each address signs in by itself and keeps its own session. They work on the dev server only (`src/api/testers.ts`).

| Address | Who you are |
|---|---|
| http://designer.localhost:5801 | A product designer: "Send for approval", no Review tab |
| http://admin.localhost:5801 | An admin: "Add to library" and the Review tab |

The designer has to exist in your local database once: `.venv/bin/python scripts/icongen_test_designer.py`.

| Folder | What's in it |
|---|---|
| `src/umbrella` | The only door to the design system, the `@acko/*` packages. The icons, font files and missing tokens are here too, so a new version is dealt with in this folder only |
| `src/styles/tokens.css` | Every motion, colour-role and size token. Components never carry their own milliseconds or curves |
| `src/api` | Calls to the Python app |
| `src/shell` | Header, tabs, log in and access requests, routes, motion, focus |
| `src/library`, `src/create`, `src/works`, `src/review` | One folder per screen. `library/search.ts` holds the search and combine rules |

**Use an Umbrella component first.** In use: Alert, Avatar, Badge, Button, Chip, CounterBadge, Dialog, Dropdown, Skeleton, TextInput, Textarea, Toast, ToggleGroup, Typography. Built here, because Umbrella has nothing that fits:

| Here | Why not Umbrella's |
|---|---|
| Icon tiles | IconTile stops at 80 px, and these are 104 to 220 px |
| Side panel | Drawer covers the page. This one sits beside it |
| Header tabs | Tabs switch panels on one page. These are links to pages |
| Picking a view | RadioGroup can't hold a large image with its states |
| Image settings, More settings | Accordion's closed content can still be reached with Tab under React 18 |
| Review notes | Alert interrupts screen readers every time, and a note is there to be read |
| Upload box | Umbrella has none |

Line icons are Hugeicons (free set, MIT), chosen in `src/umbrella/globals.ts`.

Shared page parts: `shell/PageHead` (title, one line, the page's action), `shell/EmptyState` (nothing here yet), `library/Stage` (large image with the light and dark button).

**Log in.** Someone without permission sees an error and can send a request. An Admin answers it on today's page, under Pending Requests. Nothing sends an email.

In `src/create`, `plan.ts` decides what each view asks for, `engine.ts` calls today's prompt engine (never change its prompts), and `useRequest.ts` follows a request until it finishes. `send.ts` decides what can be sent, what a sent-back icon still needs, and whether a name is already in the library.

In `src/review`, `useQueue.ts` holds what is waiting (the count on the tab uses it too) and `review.ts` the rules: which icon comes next, what to compare with, and what to say when somebody else decided first.

**Working on Create without an image key:** set `ICONGEN_SAMPLE_IMAGES=1` in `../.env` and restart the app. A prompt with "fail" in it fails every view on the first try, and "fail one" fails only View 2. `ICONGEN_SAMPLE_SECONDS` sets how long each takes.

Categories come from `../data/icon-categories.csv`. Change `category`, `show_when_browsing` or `standard` there; a misspelt category fails the tests.

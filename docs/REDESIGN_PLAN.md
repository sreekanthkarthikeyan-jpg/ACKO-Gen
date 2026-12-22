# Icon Gen redesign: plan

22 December 2026. Based on the handoff (`SPEC.md`, `MOTION-AND-UI.md`, 23 screens, the prototype's code and the motion demo), compared with the code in this repo. Phase 0 started on 22 December 2026.

Screen codes (A5, C6) and motion codes (M3, M8) are the handoff's own.

## In short

The handoff changes how the product works, not only how it looks. Today, anything a designer downloads goes to review silently, and they are never asked to fix it. In the new design, designers send icons for approval, and reviewers can send them back with a note.

The library, search matching, prompt engine, downloads and storage can be reused. The four screens, the review workflow and the way generation runs need building.

## Fixed rule: the icon prompt does not change

Set on 22 December 2026. No phase may edit the main icon generation prompt or its style guide: `web/icongen/engine.js`, the Style 03 rules in `web/generate.html`, or the files in `design-system/`. New screens call the existing prompt engine as it is. Any setting that would need new prompt wording (D8, D10) stays out unless this rule is lifted.

## 1. Decisions needed

### Blocking: needed before the build starts

| # | Question | Why it matters | Recommendation |
|---|---|---|---|
| D1 | Does the new approval flow replace the 10 December decision? | `ICONGEN_PERSONA.md` said: no Send for review button, downloads go to review by themselves, makers are never asked to fix anything. | **Decided 22 December 2026: yes, replaced.** Designers send icons for approval, and reviewers can send them back with a note. Still to do: tell the visual design team, because their daily work changes. |
| D2 | Where does this live? | The spec says "the left tab of our main tool". Today Icongen is a separate page, and `generate.html` (Imagen, Vehiclegen) belongs to Roy. | **Decided 22 December 2026:** its own page that works with or without a left rail. Add the rail once the main tool and its owner are confirmed. |
| D3 | Who counts as the visual design team? | The only elevated role today is Admin, which also manages users. "Icongen access" exists as a level, but the server refused it everywhere. Icon Gen's own addresses accept it since phase 6; the shared ones still don't. | **Decided 22 December 2026:** a reviewer role for Icon Gen only, kept in an Icon Gen table. Admins can always review, and name the others through `/admin/icongen/reviewers`. Names still needed. |
| D4 | What happens to 9 categories when there are only 5? | A direct mapping puts 124 of 203 icons (61%) in General: 60 badges, 37 objects, 15 money, 8 logos, 4 buildings. | **Decided 22 December 2026:** the five from the spec. Each icon is sorted in `data/icon-categories.csv`, for the visual design team to correct. Badges and logos stay out of browsing, but can be found by search and used as references. |

### Needed before the phase that uses them

| # | Question | Phase | Recommendation |
|---|---|---|---|
| D5 | Which 5 icons are "Standard"? No such flag exists. | 2 | Visual design team picks them. Until then the page shows draft picks: Car, Scooter, Family, Flight, Health Shield. Change them in the `standard` column of `data/icon-categories.csv` |
| D6 | Do collections, Copy image, the right-click menu and "Manage library" stay? The spec leaves them out. | 2 | Keep Copy image, and editing or removing library icons. Drop collections only after checking how many people use them |
| D7 | 2 references or 3? Today it is 3, often subject + subject + badge. | 3 | 2, as specified |
| D8 | Framing, Detail and Leave out have no matching rule in the prompt engine, and the spec also says not to redesign prompts. | 3 | Leave them out of the first version until the visual design team writes the rules |
| D9 | Today's settings (straight-on angle, rim light, partial section, human treatment, recreate an upload, don't use the library) are missing from the spec. | 3 | Use the automatic defaults. Keep "straight-on" if the team uses it |
| D10 | How do the two views differ when there is one object? | 3 | Two objects: swap which one leads. One object: the visual design team defines the second view |
| D11 | Draft mark on unapproved downloads? | 4 | Yes, added on the server. See the limit in section 4 |
| D12 | What counts as a duplicate? | 4 | Same name after removing filler words, or the same main search words. Warn, never block |
| D13 | How are people told about a decision? | 4 | A count on My works first. Email or Slack later |
| D14 | What happens to icons already waiting in Review? | 5 | Move them to In review as they are, and tell their makers |

## 2. What we have against what is asked

| Area | Today | New design | Work |
|---|---|---|---|
| Library data | 203 visuals with names, categories, search words | Same, plus Standard and 5 categories | Small, mostly sorting |
| Search | Multi-word matching, best part per word, filler words ignored | Same idea, plus a Combine panel and "New, will be created" | Small, logic reused |
| Library screen | Grid, ticks to select, pop-up preview | Two-size grid, side panel, similar icons | Rebuild |
| Create | One image at a time, versions strip | 5 layout states, 2 views, partial failure, retry one, refine | Rebuild, largest screen |
| Progress | A bar that estimates progress from a typical time | Never estimate. Show elapsed time | Replace |
| My work | Generations and collections, 3 statuses | One list, 6 statuses, action panel | Rebuild |
| Review | Four tabs, approve or reject, no reason | Queue, large stage, 3 decisions, undo | Rebuild |
| Downloads | PNG and WebP at 500 and 1000, made on the server | Same | Reuse. Default changes from WebP to PNG |
| Prompt engine | `engine.js` | "Do not redesign prompts" | Reuse unchanged |
| Design system | Umbrella tokens, components and Euclid Circular B are in the repo | "Replace the stand-ins with Umbrella" | Already available |

## 3. Problems found in the server

These affect the design, and hiding things on screen does not fix them.

1. **Closing the tab loses the work.** The browser requests the image and then saves it. Screen A6 promises "You can leave this page", which is not true today. Generation and saving must move into one server job.
2. **Cleanup would delete icons under review.** The 30-day job removes anything unapproved that nobody saved to a collection. It must skip In review and Changes needed.
3. **Everyone can read everyone's drafts.** `/api/history` returns all rows, including full prompts, to anyone with access. My works needs its own endpoint that returns only the caller's icons.
4. **Unapproved icons download clean.** The download endpoint checks sign-in, not approval.
5. **Decisions can overwrite each other.** Nothing stops two reviewers deciding on the same icon. "The first decision counts" needs a check in the database.
6. **Failed requests are not kept.** History needs an image, so "Didn't generate" has nowhere to live.
7. **Cost per press doubles.** Generate goes from 1 image to 2. The 100-a-day limit becomes 50 presses.

**Where these stand after phase 1:** 2 and 5 are fixed. 3 is half fixed: `/api/icongen/mine` returns only the caller's icons, but today's page still loads `/api/history`, which stays open until the old page is retired. 4 belongs to downloads (phase 4).

**After phase 3:** the new Create fixes 1 and 6 (not yet proven on Vercel). 7 stands: two images is the default, one can be chosen, and the 100-a-day limit counts images.

**After phase 4:** 4 is fixed in the new Icon Gen only: it downloads unapproved icons with a mark made on the server. Today's page, the shared download endpoint and the public bucket still give a clean file to anyone signed in who has the image's address.

## 4. Technical approach

**Front end.** The spec asks for React. Today's page is React without a build step: one 1,360-line file, with React loaded from a public CDN. I recommend Vite, React and TypeScript in a new `frontend/` folder, using the component names in the spec. The current page stays live at `/icongen.html` until the new one is approved.

**Umbrella components.** ACKO's npm registry did not answer from this Mac, probably because it needs the office network or VPN. Vercel may not reach it either. Start with the Umbrella copy already in the repo, behind thin wrappers, so moving to `@acko/*` packages later changes one folder.

**Data.** Add Icon Gen tables and leave shared ones alone:

- `icongen_request`: owner, references, prompt, settings
- `icongen_view`: one per view of a request, with its full prompt, state, attempt, error and finished image
- `icongen_item`: one per view, with image, status, name, category, search words, intended use, "how is it different"
- `icongen_event`: every send, decision, note, undo, withdrawal and removal
- `icongen_reviewer`: who reviews Icon Gen icons

`history.approved` still decides what is in the library, so v1 keeps working. The local database is separate from the live one, so this can be built safely.

**Endpoints**, all new and all checking the role on the server:

| Purpose | Endpoint |
|---|---|
| Generate, refine, cancel | `POST /api/icongen/requests`, `/requests/:id/refine`, `/requests/:id/cancel` |
| Make one view, or try it again | `POST /api/icongen/requests/:id/views/:n/run`, `/retry` |
| Follow progress, find the last request | `GET /api/icongen/requests/:id`, `/requests/latest` |
| My works | `GET /api/icongen/mine` |
| Send, withdraw, add to library | `POST /api/icongen/items/:id/submit`, `/withdraw`, `/publish` |
| Review | `GET /api/icongen/queue`, `POST /api/icongen/items/:id/decide`, `/undo`, `/remove` |
| Who am I, approved icons | `GET /api/icongen/me`, `GET /api/icongen/approved` |
| Name reviewers (Admins) | `GET`, `POST /admin/icongen/reviewers` |

**Two limits to know about**

- On Vercel, a function may stop when its response ends, and is capped at 300 seconds. Test early that a generation finishes after the tab closes. If it does not, a job queue is needed.
- Images sit in a public bucket, so a clean draft is reachable by anyone who has its address. A draft mark discourages misuse but does not prevent it. Prevention means a private bucket for drafts.

## 5. Matching the look to Umbrella

The guide says to use the Umbrella value where one exists and keep the rule.

| Item | Handoff | Umbrella | Use |
|---|---|---|---|
| Font | DM Sans | Euclid Circular B | Umbrella |
| Main button | Black `#0F0F10` | Deep purple `#2D1362` | Umbrella. "One main action per screen" still applies |
| Selection | `#5B3BD6` | `#6841E6` (6.0:1) | Umbrella |
| Text | `#0F0F10` | `#0F0F10` | Same |
| Control border | `#8A8991` (3.5:1) | `#B7B7B8` (2.0:1) | Neither default. Umbrella's own `solidGrey350` `#8F8E92` gives 3.3:1 |
| Focus ring | Solid 2 px purple | Purple at 24% opacity | Handoff's rule, in Umbrella's purple |
| Smallest text | 13 | 12 and 14 | 14, and 12 only for status labels if the team agrees to relax the rule |
| Corners | 10, 12, 16 | Pill-shaped controls | Umbrella for controls, 12 and 16 for tiles and stages |
| Motion | 70 to 400 ms | No duration tokens. ACKO's motion guide allows 500 to 600 ms opens | Handoff's. This is a work tool, and speed matters more |
| Field errors | No shake | Shakes | Handoff's rule. Turn the shake off here |

**Prototype details not to copy**

- It mirrors icons to make them face the other way. The guide forbids this because the light is baked in. Direction must go through the prompt.
- Result frames sit 2 px lower in A6 and A7 than in A5. Reserve the header height so nothing moves.
- "Where will you use it?" is required for designers and not asked of the visual design team, although the spec says all fields are required.

## 6. Build order

This follows the handoff's order, with the server work it depends on added. Each phase ends with something that can be reviewed.

| Phase | What gets built | Done when |
|---|---|---|
| 0. Ground work (built 22 December 2026) | `frontend/` project, tokens in one file, Umbrella wrappers, the five "Fix first" items, app shell with tabs | Shell runs beside the current page |
| 1. Server (built 22 December 2026) | Tables, roles, status rules, endpoints, cleanup fix, own-icons endpoint, approved icons in the new Library. Generation as a server job moved to phase 3, because it needs an OpenAI key and a Vercel preview to test | Tests cover every status change, both roles and two reviewers at once |
| 2. Library (A1 to A3, C1; built 22 December 2026) | Two-size grid, side panel, search, Combine panel, M2 to M4, square downloads, removing designers' icons with undo. Combine and "Use in a new icon" carry the picks to Create, which phase 3 builds. Collections, the right-click menu and editing names stay on today's page until D6 is decided. The first 203 icons have no review history, so they can't be removed here | Works with the real 203 icons at four widths |
| 3. Create (A4 to A7, B1 to B3; built 22 December 2026 with sample images) | One state machine, server generation, partial failure, retry, refine, cancel, uploads, M6 to M8. As built: 2 references (D7); no Framing, Detail or Leave out (D8); automatic defaults for the old settings (D9); two objects take turns leading, one object faces right then left (D10). The leading object is named in the subject text, so the prompt engine is unchanged. Still to check: real images, real storage, and Vercel | A generation survives closing the tab, and nothing shifts between A5, A6 and A7 |
| 4. Send and My works (A8, A9, B4 to B6, C4, C5; built 22 December 2026 with sample images) | Send form, duplicate notice, 6 statuses, draft downloads, M11, M13, M14, M16. As built: the notice compares names only, ignoring small words and plurals, and warns without blocking (D12); drafts are PNG at 500 px with DRAFT across the middle (D11); decisions show as a count on My works, because nothing sends email or Slack yet (D13). A sent-back icon whose request is gone, full, or made on today's page gets a new request with the icon as its first view | A sent-back icon can be fixed and sent again |
| 5. Review (C6 to C8; built 22 December 2026 with sample images) | Queue, stage, three decisions, undo, "already decided", M12. As built: the icon's name sits above the image so focus has somewhere to land; "Already exists" can search the whole library, not only the similar icons; the details form is hidden while sending an icon back, because corrections are saved only on approval; the request also shows what the icon was made from and the last note. Still to check: how long a decision takes with real storage, which also updates the image's cache setting | The visual design team clears a real queue |
| 6. Finish (built 22 December 2026 with sample images) | M5 and M10, keyboard and screen reader pass, reduced motion, 390 to 1440 wide. As built: page titles per tab, a skip link, focus kept when a button goes away. Also asked for that day: a one-field log in where people without permission can send a request; the form on the side in every state of Create, with empty places beside it, so M6 is no longer needed; and Umbrella components wherever one does the job (list in `frontend/README.md`). Then a repolish from Mobbin research: every page starts with a title and its action, panels start with the name, the prompt comes before references, and empty pages have a picture | The guide's Part 4 checklist passes on every screen |
| 7. Switch over | Move waiting icons, Vercel preview, redirect the old page | Team signs off on the preview |

Phases 1 and 2 can run at the same time. Phase 3 needs 1, phase 4 needs 3, and phase 5 needs 1 and the send flow from 4.

## 7. Needed from people

| From | What |
|---|---|
| Product owner | D6, D11, D13 |
| Visual design team | Agreement to the new approval flow (D1), corrections to the draft categories (D4), D5, D8, D9, D10, the names of reviewers |
| Roy | Agreement on hosting and the main tool, and that Icon Gen can keep its own roles |
| You | `OPENAI_API_KEY` and a **separate test** Supabase bucket in `.env`, to check phases 3 and 4 with real images |

## 8. Main risks

| Risk | What we do |
|---|---|
| Reviewers become a bottleneck once every icon needs sending | Agree a target review time. Watch queue length after launch |
| Generation does not finish after the tab closes on Vercel | Works locally. Not tested on Vercel: that needs a preview. If it stops there, add a job queue. A cut-off view shows as failed and can be tried again |
| The new version affects v1's live data | New tables only, a separate test database and bucket, and a preview before the switch |
| "Two distinct views" come out nearly the same | Try 10 real requests with the visual design team before building the result screen |

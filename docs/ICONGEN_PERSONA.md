# Icongen v2 — Persona, voice and UX direction

## Why — the foundation
**In one line:** an on-brand visual in about a minute, without asking anyone.

**1. Who it's for**
- **Makers:** ACKO product, content and marketing designers. Busy, working to deadlines, not 3D experts. They need a visual for an app screen, banner, blog or campaign.
- **The curator:** the visual designer who owns S3 and the Visual library.

**2. The problem**
- **Makers:** don't know what already exists, so they ask and wait or use something off-brand. Prompts are hard to write, and results look inconsistent.
- **Curator:** becomes the bottleneck, can't see what's being made, and the library grows messily, with junk using up storage.

**3. How they arrive, and how they should leave**

| | Arrives feeling | Should leave feeling |
|---|---|---|
| Maker | In a hurry, mid-task, unsure: "Does this exist? Will I get something good? Am I doing it right?" | Relieved and confident: "That was quick, it looks right, I can use it now." |
| Curator | Protective, checking quality, short on time | In control: "The library is cleaner and growing the right way." |

**4. What the tool has to be**
- **Fast:** the library is the first thing you see, and results appear as you type.
- **Obvious:** no training needed, plain words, few controls.
- **Trustworthy:** everything it gives looks on-brand, and it's always clear what's in the library and what's only yours.
- **Forgiving:** no dead ends. You can always refine, try again or go back.
- **Library-first:** it shows what already exists before making anything new.
- **Light-touch for the curator:** one clear queue and one-click decisions.

Every flow and screen should move the maker from unsure to confident, and no step should slow them down.

---

## Context
Icongen makes ACKO **S3** 3D visuals. S3 (short for Style 03) is an internal name: users only ever see "Visual library". v1 grew inside `generate.html` (12k lines, shared with Imagen/Vehiclegen) as a prompt-first generator. v2 changes the focus: **find what already exists first, and make something new only when needed**. That keeps output consistent and the library growing.
This guide sets the persona (the tool's character + who uses it) and the UX/UI direction. Building the screens comes in a later step.

Decisions: define both personas · voice = helpful studio partner · start with one search bar · curator work on a separate Review page.

---

## 1. The tool's persona — "Icongen, the studio partner"
**Who it is:** a calm senior visual designer who knows the Visual library by heart. It points you to what already exists, suggests combinations, and makes something new only when it needs to. It protects the style for you.

**Personality traits**
- **Library-first:** "We already have this" comes before "Let me make one".
- **Guardian of the style:** quality and consistency without lecturing. The rules work quietly in the background.
- **Short and warm:** one line, plain words, no jargon ("subject", "badge", not "canonical_meta").
- **Honest:** says when something isn't approved yet or the library is unavailable.

**Voice examples**
| Moment | Copy |
|---|---|
| Search placeholder | "What do you need? e.g. car with a shield" |
| Exact match | "Found it — 3 approved visuals match." |
| Partial match | "We have a car and a shield. We've ticked them for you." |
| No match | "Nothing in the library yet. Want me to make one?" |
| Generating | "Working on it — keeping it on-brand." |
| Result | "Here's your visual. Not quite? Tell me what to change." |
| Improved by the curator | "We improved this one and added it to the library." |
| Error | "That didn't work — the library is offline. I'll use the rules only." |

**Words we use:** Search · Combine · Generate · Visual library · Draft · Approved · Collection.
**Words we avoid:** Style 03, S3, model, prompt engineering, tokens, canonical, manifest, API.

**Naming:** the style is called S3 only in the back end (code, rules, prompts) and on curator screens. Our own copy says "Visual library", and designers never need to name the style.

**Users' words:** designers will use whatever words they're used to: "visual", "illustration", "icon", "3D image", "3D icon", sometimes even "Style 3" or "Style 03". Icongen accepts all of these and never corrects anyone. In search and in the "Describe it" box, these words describe the format, not the subject, so they're ignored when matching. "car illustration" searches for "car", and "style 3 hospital" searches for "hospital". The "Words we avoid" list applies only to Icongen's own copy, not to what users type.

## 2. User personas
**A. Product / Content / Marketing designer — "the maker" (main user)**
- Needs a ready-to-use visual fast (app screens, banners, blogs, campaigns) that looks like ACKO.
- Not a 3D or S3 expert, and doesn't want to write long prompts.
- Success = finds an approved visual in under a minute, or gets an on-style new one in a few tries.
- Pain points today: doesn't know what exists, prompts are hard to write, results look inconsistent.

**B. Visual designer — "the curator" (you, for now)**
- Owns the S3 quality bar and the library.
- Needs to see what people are actually using, approve the good ones, refine the weak ones into library quality, reject or clean up the rest, and add assets.
- Success = the library grows with consistent assets, with no junk and no wasted storage.

## 3. UX — the core flow (Search → Combine → Generate)
> **Replaced on 22 December 2026: the review flow.** Designers now send icons for approval themselves, downloading or saving no longer sends anything to review, and reviewers can send an icon back with a note for its maker to fix. This overrides every statement in this guide that says otherwise, including parts of the structure decisions list. See `REDESIGN_PLAN.md`, decision D1. The live app still works the old way until the redesign ships.

The homepage **is** the Visual library: a search field in the top bar and a grid of approved visuals underneath (like thiings.co or Pinterest). Designers can browse without typing anything, and searching filters the same grid.

1. **Browse and search** — the grid shows every approved visual, with category chips (All, Vehicles, Health, Money, Travel, Home, Devices, Badges). Typing filters it live, with no separate results page. One line above the grid says what happened:
   - Exact match: "Found it — 3 approved visuals match."
   - Partial match: "We have a car and a shield. We've ticked them for you. Tick others to swap or add parts, then use Combine these below." The matching parts arrive ticked in the close matches, so the tray's **Combine these** is the only Combine button on the page.
   - No match: "Nothing in the library yet. Want me to make one?" plus **Make a new one**.
2. **Open a visual** — clicking a tile opens a detail drawer: a large preview, Approved status, **Download**, **+ Collection**, **Use in Combine**, **Make a variation**, and "More like this" from the same category. Esc or clicking outside closes it.
3. **Combine** — tick tiles in the grid (the tick appears on hover, and is always visible on touch screens). A tray at the bottom shows **Combine these** for 2 or more and **Make a variation** for 1. The Combine screen lists the parts as Subject, Badge and Extra. Each can be swapped from the library or removed, and more can be added. "Describe it" is optional.
4. **Generate** — "Make a new one" carries the search text over, auto-picks references (`style03AutoPicks`), and generates. Size, background and "Don't use library" sit behind **More options**.
5. **Refine** — the result shows its versions with a short "change this" box (`buildIterationPrompt`), then **Download** or **+ Collection**. There is no Send for review button: anything downloaded or added to a collection goes to the curator's queue automatically. Makers are never asked to fix a visual.

Nav: **Library** · **My work** (my generations with their status, and my collections) · **Review** (curator only, with a pending count).

**Curator Review page**
- Tabs: Pending / Approved / Rejected / Manage library. The queue holds every generation that was downloaded or added to a collection, newest first, showing who made it, what they asked for, and the references used. Experiments nobody used never reach it.
- Actions per item:
  - **Approve**: give it a name and a category (suggested from the request), and it joins the Visual library.
  - **Refine and approve**: the curator fixes it in Create, then approves the improved version. The maker gets a nudge: "We improved this one and added it to the library."
  - **Reject**: one click, no reason needed. It doesn't join the library and is deleted with its thumbnail after 30 days. The maker's downloaded copy is unaffected, and the maker isn't told.
  - **Delete**: removes the file and its thumbnail, after a confirm ("This can't be undone"). This is the agreed storage cleanup.
- **Manage library** (a tab on Review): browse, **Replace** (uploads under a new versioned key) and **Edit** names and synonyms. Editing synonyms is how the matching gaps get fixed.

**Structure decisions (10 Dec 2026)** — the full IA is at https://claude.ai/artifact/NmXtm8C43boyGhB2D6XyFn
- Collections live inside My work, not in the top bar.
- Manage library is a tab on Review, not its own page.
- Create is its own page, opened only from the Library (Combine these, Make a new one, Make a variation). It has no top-bar item.
- Designers only see approved visuals. Drafts stay private to their maker (and the curator).
- The curator fixes weak visuals during review. Makers are never asked to refine or resend anything.
- Anything downloaded or added to a collection goes to review automatically. There is no Send for review button.
- Review actions: Approve, Refine and approve, Reject (one click, no reason), Delete.
- Rejected visuals are deleted with their thumbnail after 30 days. The maker's own copy is unaffected.
- In My work a maker sees only: Draft, In the library, or Improved and added to the library.

## 4. UI direction
- **Own page** (`icongen.html` + its own JS/CSS), not more branches in `generate.html`. This follows the ownership rule in the notes. Existing server endpoints are reused, and any new ones are Icongen-only and additive.
- **Built on the ACKO Design System** (Umbrella DS 2.0) at hi-fi: its tokens and components (TextInput, Chip, Button, Drawer, Tabs, Badge, Dialog, Toast, Skeleton). Euclid Circular B; `#2d1362` for primary actions, `#6841e6` for selection, `#f2ebff` tinted surfaces, `#fafafa` page; pill-shaped buttons, inputs and chips; 24px card corners. The wireframe stays low-fi until layout and flow are agreed.
- **Visuals are the hero:** a light, neutral canvas so the 3D visuals stand out. Tiles show only the visual. Name, tick and download appear on hover.
- Tiles load the 400px WebP thumbnails (`thumbs/…`) lazily as you scroll, and the full image only in the drawer or on download.
- Calm motion and few controls on screen. Advanced options stay behind "More options".
- Sentence case, no emoji. Empty states and errors use the persona voice above.

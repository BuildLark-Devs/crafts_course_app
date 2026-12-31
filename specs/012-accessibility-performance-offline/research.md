# Research: Accessibility, performance and offline

Fourteen decisions. Five of them changed when something was measured rather than reasoned about, and
each of those says so.

## D1 · Where the code that serves offline lives, and how it starts

**Decision**: A service worker at `public/sw.js`, copied verbatim into `out/sw.js` by the static
export, scope `/`. It is registered after mount by a new client component rendered from both root
layouts.

**Rationale**: It cannot live in `src/`. Everything there is compiled, hashed and placed under
`_next/static/`, and a service worker must be served from a stable path at the scope it controls — a
worker at `/_next/static/chunks/abc123.js` controls `/_next/static/chunks/`, which is nothing worth
controlling. `public/` is the only directory a static export copies verbatim.

That is also precisely why FR-020 exists and why phase 2 closes that hole before phase 6 opens this
one. **The first draft of this plan assumed the obstacle was `check-no-exfiltration.mjs` refusing
`fetch(` in `src/`. It would — but the file never goes in `src/`, so the refusal never fires, and the
protection turns out to be a property of where a file sits rather than what it does.**

Registration after mount, by a component, because a learner without scripts must be unaffected: they
get the pre-rendered page, which is the whole page.

**Alternatives considered**: A worker emitted into `_next/` by the build — rejected, the scope is
wrong and the path is hashed. Registration in the layout's own markup — rejected, `src/app` runs at
build time and there is no learner there, a thing specs 009, 010 and 011 each proved by building it.

## D2 · Network-first, and what it costs

**Decision**: Every request is tried on the network first. A success is served and written to the
store. A failure is answered from the store. There is no other rule.

**Rationale**: One rule delivers FR-023 and FR-024 together. A lesson is stored *because* it was
visited — which is exactly the roadmap's "visited lessons" with no bookkeeping to decide what counts
as visited. And a learner with a connection is served the published lesson *because* the network is
tried first, which makes "an online learner reading a superseded precaution" **unrepresentable**
rather than unlikely.

That matters more here than it would in most courses. Three lessons declare hazards; the precaution
precedes the instruction by design since spec 004, checked at four separate points including byte
offsets in the built pages. A correction to a precaution that reached a learner a day late would
defeat all four.

**What it costs, stated plainly**: no faster first paint, ever. Offline here buys availability and
nothing else. A cache-first worker would make every page instant, and this plan gives that up.

**Alternatives considered**: Cache-first with background revalidation — rejected, it is the fast
option and it serves a stale precaution to an online learner by design. Cache-first for assets only,
network-first for documents — rejected as the tempting middle: a photograph *is* instructional
content here, showing what a stage should look like, and a replaced photograph is a corrected
instruction.

## D3 · No ceiling and no eviction

**Decision**: Neither.

**Rationale**: The course is **finite and the maximum is known**: 6.63 MB for every page and
photograph in both languages, about 757 KB for one lesson in one language, plus 628 KB of shared code
stored once. A ceiling would be arithmetic guarding against a bound that already exists.

This is the difference from spec 011, which needed three figures and an exact equality between them
because a learner may always take another photograph. Nothing a learner does here makes the course
bigger. **Writing the same three-figure machinery for a bounded set would be the kind of complexity
the constitution asks to be justified in writing, and it cannot be.**

**Alternatives considered**: A megabyte ceiling with oldest-visited eviction — rejected; eviction
needs an order, an order needs a time, and the nearest thing to a clock in this project is the one
spec 007 forbade. A learner-facing control showing what is stored and clearing it — rejected as out of
scope (it is a new control and a redesign) and recorded as a candidate for a later spec.

## D4 · The store is named for the build

**Decision**: The cache name carries the build identifier. A new build writes a new cache and deletes
every older one on activation.

**Rationale**: Network-first prevents an *online* learner seeing a stale lesson. It does nothing for
an *offline* learner holding a copy from before a correction. Nothing can — they have no connection
to learn of the correction through. What can be guaranteed is that the stale copy does not outlive
their next connected visit, and naming the cache for the build is what guarantees it.

**Alternatives considered**: One cache name forever with per-entry replacement — rejected; an asset
removed from the course is never removed from the store, so the course shrinks and the device does
not.

## D5 · What examines `public/`, and how it tells an asset from code

**Decision**: `scripts/check-public-shipped.mjs`. It refuses executable or markup content —
`.js`, `.mjs`, `.cjs`, `.ts`, `.html`, `.htm`, `.json` — anywhere in `public/`, with one pinned
exception. Assets are identified **positively**, by being declared in the content's asset manifest,
not by their extension.

**Rationale**: `public/` holds 81 files today, all of them assets, and is examined by nothing: not
`check-no-exfiltration.mjs`, whose `SOURCE_DIR` is `src` and `OUTPUT_DIR` is `out`; not
dependency-cruiser; not Biome, which is scoped to `src`, `tests`, `scripts` and root config. A static
export copies the lot into what ships.

Identifying assets positively rather than by extension is the point. An extension allow-list says
"`.webp` is fine", which is true and useless — it would pass a `.webp` nothing declares, and spec 009
found the build accepting exactly that for an unknown asset until the loop was grown. The manifest
already knows what should be there.

**Alternatives considered**: Extending `check-no-exfiltration.mjs` to scan `public/` — rejected; that
check scans for *patterns of sending*, and the finding here is *a file that should not exist at all*,
which is a different question with a different failure message. Scanning `out/` instead — rejected;
by then `public/` and the build's own output are indistinguishable, and `out/` is 133 HTML files of
framework runtime.

## D6 · `fetch(` is pinned by file and by count, which is spec 011's invention re-used knowingly

**Decision**: `check-no-exfiltration.mjs` keeps refusing `fetch(` across `src/`, and
`check-public-shipped.mjs` permits `public/sw.js` by **name and by count** — one worker, and a second
`fetch(` inside that same file is still refused.

**Rationale**: Spec 011 hit this shape exactly. `download` was already a shipped feature —
`TemplateSheet.tsx` renders `<a download href={src}>` for a printable template — so a blanket refusal
would have failed the build on an intended feature on its first run. The answer was to pin it by file
*and* by count, and the count exists because a second anchor in the pinned file passes the file check
alone. **That was found by running a grep, not by reasoning**, and it is recorded in `CLAUDE.md`.

`fetch(` is in that position now: forbidden everywhere, required in exactly one file, and a second one
in that file is the thing nobody would notice.

**Alternatives considered**: Permitting `fetch(` anywhere in `public/` — rejected; it makes the
directory a place where the project's one network prohibition does not apply, which is the hole this
phase closes, moved rather than closed.

## D7 · The key list is one declaration, and its parity is a test rather than a script

**Decision**: `src/ui/storage-keys.ts` declares every key the course writes. Every store module
imports it. `tests/unit/storage-keys-known.test.ts` reads
`scripts/check-no-exfiltration.mjs` and asserts it names each key, failing with the key that is
missing.

**Rationale**: The built-output half of that check knows **one key of four**. `PROGRESS_KEY` is
`crafts-course.progress.v2` and the scan looks for that string near an absolute URL. The keys that
exist are the progress record, its `told` flag, its legacy prefix, the checkpoint record, the gallery
and the locale. **The gallery key holds the photographs, was added by spec 011, and never reached
this check** — and spec 011 updated that check's own header to say it covers photographs. The `src/`
half does. The built half never learned.

A hand-maintained list drifts, which is the demonstrated failure and not a hypothesis: it has drifted
twice, once for the checkpoint record and once for the photographs.

**It is a test rather than a script for spec 008's recorded reason and not from laziness**: Node's
type stripping resolves ESM specifiers literally, so a script under `scripts/` cannot import `src/`,
whose imports are extensionless; and a tool under `tools/` may import `src/core` only, by rule R8. A
test may read the filesystem and import `src/` at once. Spec 008's template-size check is the
precedent and says so in its own body.

**Alternatives considered**: Generating the check's key list from the module, the way
`src/content/assets.ts` is generated — rejected; a generated `.mjs` is a fourth generated artefact to
keep committed and verified, to solve a problem one assertion solves.

## D8 · The budget figures, where they live, and what the failure says

**Decision**: `scripts/check-budgets.mjs`. Two figures, in a header comment beside the documented
route to raising them: the application's own code at **650 KB**, one lesson step at **700 KB**. It
measures `out/`, prints what it scanned, and fails when it scanned nothing.

**Rationale**: Today the figures are 622 KB and 680 KB, so each ceiling leaves a little room and
refuses drift. Photographs are **outside both**, deliberately, so spec 013's thirty-nine images break
nothing — a budget that fires on content which ought to ship is a budget that gets raised without
thought, and the route to raising it is written where the person raising it will read it.

`out/ NOT SCANNED` rather than a silent pass is spec 005's wording and spec 009's lesson: a green gate
that examined nothing looks exactly like a real pass, and `engine-craft-free` passed vacuously for
three specs.

**Alternatives considered**: A budget on the whole of `out/` — rejected; it is 11 MB of which 4.3 MB
is photographs, so it measures the content library and calls it performance. A budget per chunk —
rejected; chunk names are hashed and change every build.

## D9 · The 606 KB is the framework, and this is the measurement that narrowed a requirement

**Decision**: Hold the line with the budgets; do not promise a reduction.

**Rationale, measured**:

| | KB | What |
| --- | --- | --- |
| Every page, without exception | **598** | React, react-dom, the App Router client runtime, Turbopack's loader |
| The course's own client code | **38** | One chunk — the only one containing a storage key |
| A lesson step | **606** | The floor plus 8 KB |

The course page, the designs page and the project page each pull **598 KB**; a lesson page, a step
page and a checkpoint page each pull 606 KB. The spread across every page in the application is
**8 KB**. The build is production — minified, zero development warnings — so none of it is debug
weight.

FR-013a was written believing the 606 KB was the course's to reduce. **It is 94 % framework, and the
constitution names Next.js as the stack.** So the available reduction is a fraction of 8 KB, and this
plan says so rather than delivering a smaller number by changing what is measured. Recorded as a
deviation, with SC-008's second clause.

**Alternatives considered**: Removing client components so pages ship no runtime — rejected by the
measurement; the designs and project pages already have the floor without one. Leaving Next.js —
rejected; the constitution names it, and that is an amendment, not a performance task.

## D10 · One focus rule, in the one global stylesheet

**Decision**: `:focus-visible` declared once in `src/ui/global.css`, for every focusable element, in
the existing palette.

**Rationale**: `:focus-visible` appears **0** times and `:focus` **0** times in the entire built
stylesheet, so every control in this course — finish a lesson, clear all progress, remove a
photograph, choose an answer — shows a keyboard learner where they are only by whatever the browser
draws. One global rule reaches all of them without touching a component or a module stylesheet, which
is what "this specification changes no design" requires.

`:focus-visible` rather than `:focus` so a pointer user does not get a ring they did not ask for.

**Alternatives considered**: A rule per module stylesheet — rejected; it is nine files, it is a
redesign, and the tenth file added later would not have it.

## D11 · The focus check refuses removal, not `outline`

**Decision**: `scripts/check-focus-indicator.mjs` refuses `outline: none` or `outline: 0` in this
project's own stylesheets **unless the same rule block declares a replacement** — a `box-shadow`, a
`border`, or an `outline` set to something visible.

**Rationale**: The distinction is the check's entire value. `outline: none` has legitimate uses, so a
blanket refusal gets loosened by the first person with one, and a check loosened once protects
nothing afterwards. Refusing *removal without replacement* is the rule that can hold, because nobody
has a legitimate reason to leave a control with no indicator at all.

**Alternatives considered**: Asserting the built CSS contains `:focus-visible` at least once —
rejected; it passes while every control but one has lost its ring.

## D12 · The skip link, in both layouts

**Decision**: Both root layouts render it as the first focusable element. `id="main-content"` is added
to the `<main>` of each of the **eight** pages that render one. One new key, `a11y.skipToContent`. A
built test asserts that every page carrying the link carries the target.

**This decision was written wrongly first and corrected by looking.** The first draft said the layouts
render `<main>`. They do not: `grep` finds `<main>` in **eight `page.tsx` files and in neither
layout**, and **none of the eight carries an `id`**. That makes the link and its target two decisions
in two places, and an unpaired pair fails in the worst available way — **a skip link pointing at
nothing focuses nothing**, so a learner presses a key, receives no feedback, and is worse off than
with no link at all, because it looked like help.

**Rationale**: Every page puts a language switcher and navigation before `<main>`, on all 133 pages,
so a keyboard or screen-reader learner walks them every time. Two layouts because Next.js allows one
`<html>` per tree and spec 003 placed the entry address and the localised pages in separate route
groups; that constraint is untouched, each tree gains one link.

The key is a new entry in `MESSAGE_KEYS` and both catalogues. Adding a key **uses** the i18n layer; it
does not change it, which is what Out of Scope forbids — spec 011 added twenty-three under identical
wording.

**Alternatives considered**: moving `<main>` into the two layouts and removing it from the eight pages
— rejected; it refactors every page, and every built test asserting page structure, to avoid adding
eight attributes. Targeting the first heading instead — rejected; `<main>` is the landmark a screen
reader already announces, and an `h1` is not a focusable target.

## D13 · The accessor becomes a leaf and the parity test is deleted

**Decision**: `src/ui/storage.ts` holds `storage()` and imports nothing. The three copies go. The
parity test is **deleted**.

**Rationale**: The body reads `globalThis.localStorage` inside a `try` and returns `undefined` on
throw. It imports nothing, so a module holding only it is a leaf that all three may import, and the
dependency gate sees a sibling import inside `src/ui`, which crosses no layer. **The cycle spec 011
described is not in the way**, which was checked rather than assumed: that cycle was between
`clearAllProgress` and the two clearers, and a leaf is not part of it.

The test is deleted rather than kept because its purpose was to pin three copies to the same answer,
and its own body says it cannot make a future fix reach all three. With one copy there is nothing to
pin and nothing for a fix to miss. Its honest-table row **closes** — the first in this project closed
by making the problem not exist rather than by checking it.

**Alternatives considered**: Keeping the test against the single copy — rejected; it would assert that
one function equals itself.

## D14 · The image debt spec 001 assigned to this spec

**Decision**: Discharged by explanation. `images: { unoptimized: true }` stays and its comment is
rewritten from debt to reason.

**Rationale**: `next.config.ts` carries that setting with a comment saying spec 012 owns the image
pipeline, and spec 001's Complexity Tracking records it as a known debt for this spec. **The
specification did not carry it; it was found by reading the configuration.**

A static export has no server, so request-time optimisation cannot run — `unoptimized: true` is the
only correct setting, not a shortcut. Optimisation happens at authoring time and already does:
`tools/imagery/optimise.ts` encodes WebP at **quality 82**, and the 77 photographs run 24 KB to
118 KB with a **median of 52 KB**. The roadmap's "image pipeline tuning" is already true.

**The honest answer is that there is nothing to tune, not that tuning was done here.** Spec 001's row
closes with that reasoning.

**Alternatives considered**: A custom loader so `next/image` works under export — rejected; it adds a
request-time indirection to a site that has no server, to re-encode images a build-time tool already
encoded. Re-encoding at a lower quality — rejected; it is a content change dressed as performance, and
the median is 52 KB.

## Smaller decisions, recorded so they are not re-opened

**Reduced motion is a guard.** `transition`, `animation`, `@keyframes` and `scroll-behavior` are each
at **zero** in the built CSS. A `prefers-reduced-motion` block honouring a preference there is no
occasion to honour is the unverifiable claim principle V forbids. A check keeps the count at zero and
names the media query as the obligation arriving with the first animation.

**`aria-live` is made explicit.** `role="status"` carries an implicit `aria-live="polite"`, so the
three existing sites are not broken. Implicit is what no gate can see and no reviewer can grep;
explicit costs nothing and is checkable.

**Lazy loading touches two page kinds.** The designs page (six photographs) and the project page
(eight). A lesson step keeps its one photograph eager because that picture is why the page exists.
Explicit `width` and `height` stay everywhere: dimensions stop the layout moving, lazy loading defers
the request, and the two are independent — spec 004 protected the first and said nothing of the
second.

**The lesson never visited gets no sentence.** With no connection and no stored copy there is no page
to put one on. The browser's own failure is what a learner sees, and recording that is better than
inventing a page that cannot be served.

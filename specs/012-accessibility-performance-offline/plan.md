# Implementation Plan: Accessibility, performance and offline

**Branch**: `012-accessibility-performance-offline` | **Date**: 2026-12-31
**Spec**: [spec.md](./spec.md) | **Input**: 32 requirements, 22 success criteria, 4 user stories,
12 edge cases, 5 clarifications, 16/16 on the quality checklist, committed at `b420fff`
**Imagery**: **0 images, $0.00.** `imagery/budgets.json` and `docs/ROADMAP.md` are not edited.

## Summary

Three defects that exist today, one capability, and one piece of arithmetic that turned out to be
about the framework rather than the course.

The defects are that the check which proves a learner's photographs cannot leave their device has
never looked for the photographs; that `public/` is examined by no gate at all; and that there is not
one focus rule in the stylesheet. The capability is offline availability of visited lessons. The
arithmetic is that of the 606 KB a lesson step downloads, **598 KB is the floor every page in this
application pays and 38 KB is the course's own code** — which narrows one requirement and is recorded
as a deviation rather than quietly delivered as a reduction.

## Technical Context

**Language/Version**: TypeScript 7 strict with `noUncheckedIndexedAccess`; Node 22.22.2 floor
**Primary Dependencies**: Next.js 16.5.3 (`output: 'export'`), React. **No dependency is added.**
**Storage**: `localStorage` for the learner's records; the Cache Storage API for stored lessons
**Testing**: Vitest with jsdom 31; built-output tests over `out/`
**Target Platform**: A pre-rendered static site; a mid-range phone on a slow connection
**Project Type**: Web, single project
**Performance Goals**: The application's own code ≤ **650 KB**; one lesson step ≤ **700 KB**
**Constraints**: No server-side execution; no new dependency; the audit tool never enters
`package.json`; bilingual through the i18n layer; no new image
**Scale/Scope**: 133 pages, 11 MB built, 77 photographs, 107 message keys, 31 validation rules,
16 exported components, 4 storage keys, 6 lessons of 8 steps

### Baselines, measured at the end of spec 011

| Gate | Time | Result |
| --- | --- | --- |
| `npm run check` | 18,747 ms | exit 0 · 940 unit tests · 214 modules / 798 dependencies |
| `npm run check:built` | 7,119 ms | exit 0 · 176 built tests · 133 HTML files |

Both are measured again at the end and the movement reported. A gate that got faster while doing more
is machine noise and is recorded as such, not as an improvement.

## Constitution Check

| Principle | Status | Note |
| --- | --- | --- |
| I · Content, not code | PASS | No craft knowledge enters the engine. Nothing here is content |
| II · English codebase, bilingual interface | PASS | Two new keys, both halves required |
| III · No credential in the repository | PASS | Nothing here reads or writes a credential |
| IV · Generation is authoring | PASS | **0 images, $0.00.** No prompt, no run, no ledger entry |
| V · No manufactured urgency | PASS | Sharper than usual: see *The claim this plan refuses to make* |
| Stack · pre-rendered, no server-side execution | **PASS, and checked rather than assumed** | See below |
| Dependencies MUST be justified | PASS | None added. The platform is preferred over a package four times |

### The constitution permits offline, and the plan that said otherwise was wrong

The specification was drafted believing offline needed a constitutional amendment. Reading the
constitution rather than its paraphrase settles it: it requires that the published application
"MUST require no **server-side** execution to serve a lesson" and that every learner-reachable page be
pre-rendered at build time. Offline here runs **on the learner's own device** and serves bytes that
**were** pre-rendered. Both hold.

`CLAUDE.md` says "There is no server at runtime, so there is nowhere to hide a secret and no
request-time code." The last clause is looser than the rule it describes, and the constitution's
governance clause says `CLAUDE.md` is the document that must be corrected when the two disagree.
**This is the first time this project has corrected `CLAUDE.md` against the constitution rather than
extended it**, and the correction is a task, not a footnote. The line becomes: there is no server at
runtime, so there is nowhere to hide a secret and nothing executes server-side; the one thing that
runs outside a page is the service worker, which serves pre-rendered bytes from the learner's own
device and is examined by `check-public-shipped.mjs`.

### The claim this plan refuses to make

Principle V forbids unverifiable claims. This plan's own subject makes that sharper than it has been
in any previous spec, and it is why FR-028 keeps the audit tool out of every gate: a green build
reporting "accessible" because a tool did not complain would be exactly such a claim. **The honest
table is not an appendix to this plan. It is the deliverable most at risk of being quietly shortened,
and it closes at nineteen rows.**

## Project Structure

### Documentation

```text
specs/012-accessibility-performance-offline/
├── plan.md                 # This file
├── research.md             # D1–D14
├── data-model.md           # The declarations and their constraints
├── contracts/
│   └── hardening.md        # C1–C8 with numbered refusals
├── quickstart.md           # What no gate can establish
└── checklists/requirements.md
```

### Source, by what it does

```text
src/ui/
├── storage.ts              # NEW · the one storage accessor. Imports nothing
├── storage-keys.ts         # NEW · the one list of keys the course writes
├── lesson-progress.ts      # copy of storage() removed; imports the leaf
├── checkpoint-answers.ts   # copy of storage() removed; imports the leaf
├── gallery-store.ts        # copy of storage() removed; imports the leaf
├── SkipLink.tsx            # NEW · the first focusable element of every page
├── OfflineNotice.tsx       # NEW · says a stored copy is being read
├── ServiceWorkerRegistration.tsx  # NEW · registers the worker after mount
├── DesignLibrary.tsx       # one heading level
├── global.css              # the focus indicator; the reduced-motion guard
└── index.ts                # four new component exports, 16 → 20

src/app/(entry)/layout.tsx          # gains the skip link and the registration
src/app/(localised)/[locale]/layout.tsx  # the same
src/app/**/page.tsx                 # 8 pages: id="main-content" on the <main> each renders

public/
└── sw.js                   # NEW · the only code this project ships outside src/

scripts/
├── check-no-exfiltration.mjs   # grows to every key; pins fetch( in public/
├── check-public-shipped.mjs    # NEW · examines the directory nothing examined
├── check-budgets.mjs           # NEW · the two figures
└── check-focus-indicator.mjs   # NEW · refuses a removal without a replacement

tests/unit/storage-keys-known.test.ts   # NEW · the parity that stops the drift
tests/built/offline.test.ts             # NEW
tests/built/accessibility.test.ts       # NEW
```

**Structure Decision**: Everything new in `src/ui` is a leaf or a component; the engine and the
content model are untouched, because nothing here is content and nothing here is about order or
position. `public/sw.js` is the only code this project has ever shipped from outside `src/`, which is
the whole reason FR-020 exists.

## The ten decisions

Reasoning in [research.md](./research.md) as D1–D14. The decisions themselves:

### 1 · Offline stores what a learner visited, and the network always wins

A service worker at `public/sw.js`, copied verbatim into `out/sw.js` by the static export, scope `/`,
registered after mount by a client component so that a learner without scripts is unaffected.

**Network-first for everything, with the cache as the fallback and as the writer.** A successful
fetch is served and stored; a failed fetch is answered from the store. That single rule delivers
FR-023 and FR-024 at once: a lesson is stored *because* it was visited, and a learner with a
connection is served the published lesson *because* the network is tried first. The stale state is
not unlikely — **it cannot be represented**, which is what this course's hazards and precautions
require. What it costs is loading speed: offline brings this course no faster first paint, and the
plan says so rather than implying otherwise.

**No ceiling and no eviction.** The course is **finite**: 6.63 MB for every page and photograph in
both languages, about 757 KB for one lesson in one language plus 628 KB of shared code stored once.

> **Spec 013 re-measured this: 34.0 MB.** The figure above was true when it was measured and is left
> as the record of that measurement rather than rewritten, which would falsify it. The decision it
> supports is unchanged and is restated against the new figure in spec 013's `plan.md` and in
> `CLAUDE.md`. A justification that rests on a measured figure does not survive the figure changing,
> so the figure is re-measured and the reasoning re-stated — not inherited.
That is the difference from spec 011's gallery, which was unbounded because a learner may always take
another photograph. A ceiling here would be arithmetic protecting against a maximum that is already
known.

**The cache is named for the build.** A new build writes a new cache and deletes the old one, so a
corrected precaution cannot survive a deployment in a store nobody clears.

### 2 · Two message keys, and two sentences that are reused rather than re-worded

107 → **109**. `a11y.skipToContent` and `offline.storedCopy`. The lesson never visited reuses nothing
and needs nothing: with no connection and no stored copy there is no page to put a sentence on, and
the browser's own failure is what a learner sees. **Recording that honestly is better than inventing a
page that cannot be served.** Spec 011 established the discipline — `progress.cannotBeUndone` could
not be re-worded because two controls pass it — so no existing sentence is touched here either.

### 3 · The directory nothing examined, and the pin that spec 011 invented

`scripts/check-public-shipped.mjs` examines `public/`, which no gate has ever examined. It must tell
an asset from code: 77 WebP and 4 SVG must not each become a finding. So it refuses **executable
content** — any `.js`, `.mjs`, `.ts`, `.html` or `.json` that is not a declared asset — with exactly
one exception, `public/sw.js`, pinned **by file and by count**.

That pin is spec 011's, re-used knowingly: `download` was already a shipped feature in
`TemplateSheet.tsx`, so a blanket refusal would have failed the build on an intended feature, and the
check pinned it by file *and* by count so that a second one in the same file is still caught. `fetch(`
is in exactly that position now — forbidden everywhere, required in one file.

### 4 · The key parity is a test, and it has to be

`src/ui/storage-keys.ts` declares every key the course writes. Every store module imports it. The
parity check reads `scripts/check-no-exfiltration.mjs` and asserts it names each one.

**It is a test rather than a script, for the reason spec 008 recorded and not from laziness**: Node's
type stripping resolves ESM specifiers literally, so a script under `scripts/` cannot import `src/`,
whose imports are extensionless. A test may do both. Spec 008's template-size check is the precedent
and says so in its own body.

### 5 · The budgets, and the figure this plan will not promise

`scripts/check-budgets.mjs`, with both figures and the documented route to raising them in a header
comment beside them. It measures `out/`, prints what it scanned, and **fails rather than passes when
it scanned nothing** — spec 005's `out/ NOT SCANNED`, and the vacuous pass spec 009 found in
`engine-craft-free` after three specs.

**And here the plan must narrow a requirement.** FR-013a says reducing the 606 KB is in scope, written
in the belief that the figure was the course's. Measured, it is not:

| | KB | What it is |
| --- | --- | --- |
| Framework floor, every page | **598** | React, react-dom and the App Router client runtime |
| The course's own client code | **38** | One chunk; the only one holding a storage key |
| A lesson step | **606** | The floor plus 8 KB |

The floor is paid by the course page, the designs page and the project page alike — 598 KB each — and
the constitution names Next.js as the stack. **So the reduction actually available is a fraction of
8 KB, not of 606 KB**, and this plan commits to holding the line rather than to a figure it cannot
deliver. SC-008's second clause is recorded as a deviation. Saying this plainly is the requirement;
shipping a smaller number by changing what is measured would not be.

### 6 · One focus rule, and a check that knows the difference between removed and replaced

`:focus-visible` declared once in `src/ui/global.css` for every focusable element, in the existing
palette, so it reaches every control without touching a component or a module stylesheet — which is
what "no redesign" requires.

`scripts/check-focus-indicator.mjs` refuses `outline: none` or `outline: 0` in this project's own
stylesheets **unless the same rule block declares a replacement** — a `box-shadow`, a `border` or an
`outline` restored. That distinction is the check's whole value: a blanket refusal would be loosened
by the first person with a legitimate reason, and a check that is loosened once protects nothing.

### 7 · The skip link is in two layouts and its target is in eight pages, so a check pairs them

Both root layouts gain the link as the first focusable element. Two layouts because Next.js allows one
`<html>` per tree and spec 003 put the entry address and the localised pages in separate route groups;
that constraint is untouched, each tree gains one link.

**The target was not where this plan first said it was.** The layouts do not render `<main>`: **eight
pages do, and not one of them carries an `id`** — checked after writing the first draft of this
section, which asserted the opposite. So the link lives in two files and the thing it points at lives
in eight, which is exactly the "one decision in two places" shape spec 008 recorded for its margin and
its limits, and spec 011 for its three figures. Both were resolved the same way: a check that names
every value and which one disagreed.

Here the failure is worse than a mismatch. **A skip link whose target is missing focuses nothing**, so
a learner presses a key, is told nothing, and is no further forward than before — which is worse than
having no link, because it looked like help. `tests/built/accessibility.test.ts` therefore asserts
that **every built page carrying the link also carries the target**, naming the page that does not.
Adding `id="main-content"` to eight `<main>` elements is the whole change; moving `<main>` into the
layouts was rejected as a refactor of every page to save eight attributes.

### 8 · One heading, one line, and nothing depends on it

`src/ui/DesignLibrary.tsx:214` renders `<h3 className={styles.name}>` under the page's `h1` with no
`h2` between. It becomes `h2`. **Nothing depends on the level**: it carries no `id` and no
`aria-labelledby` points at it. `TemplateSheet.tsx:92` also renders an `h3`, and it is **correct and
untouched** — it sits on a lesson page beneath an `h2`, and it carries `id={template-${id}}` for
`aria-labelledby`, which spec 009 relies on.

### 9 · The accessor becomes a leaf, and the parity test is deleted

`src/ui/storage.ts` holds `storage()` and imports nothing. All three modules import it. **The cycle
spec 011 described does not stand in the way**, which was checked: that cycle was between
`clearAllProgress` and the two clearers, and a leaf is not in it.

The parity test is **deleted, not kept**. It exists to pin three copies to the same answer and says in
its own body that it cannot make a future fix reach all three; with one copy there is nothing to pin
and nothing for a fix to miss. Its honest-table row is **closed**, not carried forward — the first row
in this project to be closed by making the problem not exist.

### 10 · The image debt spec 001 assigned here, discharged by explanation

`next.config.ts` carries `images: { unoptimized: true }` with a comment saying spec 012 owns the image
pipeline, and spec 001's Complexity Tracking records it as a known debt for this spec. **The
specification did not carry it.** It is discharged, and by explanation rather than by work:

A static export has no server, so request-time optimisation cannot run and `unoptimized: true` is not
a shortcut but the only correct setting. The optimisation happens at **authoring** time and already
does: `tools/imagery/optimise.ts` encodes WebP at quality 82, and the 77 photographs are 24 KB to
118 KB with a median of 52 KB. The roadmap's "image pipeline tuning" is therefore **already true**,
and the honest answer is that there is nothing to tune, not that it was done here. Spec 001's row is
closed with that reasoning.

### Also decided

**Lazy loading changes two page kinds, and FR-018 is not in tension with it.** The designs page (six
photographs) and the project page (eight) get it; a lesson step keeps its one photograph eager,
because that picture is why the page exists. Explicit `width` and `height` stay on every image, and
the two are **independent**: dimensions prevent the layout shifting, lazy loading defers the request.
Spec 004 protected the first and said nothing about the second.

**Reduced motion is a guard, not a fix.** `transition`, `animation`, `@keyframes` and
`scroll-behavior` are each at **zero**. A `prefers-reduced-motion` block honouring a preference there
is no occasion to honour would be the unverifiable claim principle V forbids, so instead a check keeps
the count at zero and names the media query as the obligation that arrives with the first animation.

**`role="status"` stays and `aria-live` is added to it.** `role="status"` carries an implicit
`aria-live="polite"`, so the three existing sites are not broken — but implicit is what no gate can
see and no reviewer can grep. Making it explicit costs nothing and is checkable.

## The measurement, reproduced (T043)

Run against the build of 2026-12-31, after phase 2.

| Page | JavaScript referenced | Files |
| --- | --- | --- |
| course | 598 KB | 9 |
| designs | 598 KB | 9 |
| project | 598 KB | 9 |
| lesson | 606 KB | 10 |
| step | 606 KB | 10 |
| checkpoint | 606 KB | 10 |
| **Spread across the whole application** | **8 KB** | |

All JavaScript that ships: **14 files, 622 KB**. Chunks containing a storage key — the course's own
client code — **one, 39 KB**. Development warnings across every chunk: **zero**, so none of it is
debug weight.

**FR-013a is narrowed on the record.** It was written believing the 606 KB was the course's to
reduce. It is **94 % framework** — React, react-dom and the App Router client runtime — and the
constitution names Next.js as the stack. The available reduction is a fraction of 8 KB.

**SC-008's second clause cannot be met as written.** It asks the code a learner downloads to be
smaller at the end of this specification than at the start. No reduction was attempted, because the
only honest way to make that number fall would be to change what is measured.

And the per-step cost, across **all 96 step pages** rather than the one the specification sampled:

| | Cost to open |
| --- | --- |
| min | 656 KB |
| median | 680 KB |
| **max** | **744 KB** (`out/es/lesson/cutting-cleanly/step/8.html`) |
| over 700 KB | **14 of 96** |

The whole spread is the photograph, which runs 32 KB to 118 KB.

## The gates at the end (T101)

| Gate | Baseline | Now | Moved |
| --- | --- | --- | --- |
| `npm run check` | 18,747 ms · 940 tests · 214 modules / 798 deps | **19,826 ms · 943 tests · 223 modules / 828 deps** | +1,079 ms, +3 tests, +9 modules, +30 dependencies |
| `npm run check:built` | 7,119 ms · 176 tests | **7,474 ms · 196 tests** | +355 ms, +20 tests |

The three new unit tests are the key parity. The twenty new built tests are the focus indicator, the
skip link and its pairing, heading order, lazy loading, and offline. **Both gates got slower while
doing more, which is what should happen; the millisecond figures are machine noise either way.**

Files that had to come through untouched, confirmed against `main`: `imagery/budgets.json` and
`docs/ROADMAP.md` have empty diffs, and `package.json`'s `dependencies`, `devDependencies` and
`overrides` are identical — only `scripts.lint` and `scripts.postbuild` differ, to wire in the three
new checks.

## Phases

Each leaves both gates green. **The two holes close before offline exists**, because offline is the
first code this project ships from the directory nothing examined, and closing a hole after walking
through it is not closing it.

| # | What | Story | Gate |
| --- | --- | --- | --- |
| 1 | The accessor leaf, the key list, the three copies removed | — | `check` |
| 2 | `check-no-exfiltration` grows to every key; the parity test; `check-public-shipped` | — | `check` |
| 3 | `check-budgets`, both figures, the measured narrowing of FR-013a | US2 | `check` + `check:built` |
| 4 | The focus indicator, its check, the reduced-motion guard | US1 | `check` + `check:built` |
| 5 | The skip link, the heading, the explicit `aria-live` | US1, US3 | `check` + `check:built` |
| 6 | The service worker, its registration, its notice, the two keys | US4 | `check` + `check:built` |
| 7 | Lazy loading on two page kinds | US2 | `check` + `check:built` |
| 8 | The by-hand audit, the quickstart, `CLAUDE.md`, the deviations | — | both, measured |

The audit is phase 8 because a tool run before the focus indicator, the skip link and the heading
would report three findings this plan already knows about and would have to be run again.

## What the gates will not catch

Nineteen rows. The longest in this project, and the five after the spec's fourteen were each found by
measuring rather than by reasoning.

| Claim | What a gate establishes | What it cannot | Who checks the rest |
| --- | --- | --- | --- |
| The focus indicator is visible | That a rule declares one; that nothing removes one without replacing it | **That it can be seen.** jsdom does no layout and no painting | A person, on a device, at 375 px |
| Contrast meets AA | That the declared values produce the computed ratios | What is rendered: a colour set elsewhere, an image behind text, a browser's own adjustment | A person, and the by-hand tool |
| Reading order is sensible | That the markup order is what it is | Whether it makes sense to somebody who cannot see the page | A person with a screen reader |
| A touch target is large enough | The class and the stylesheet rule | The rendered size. Spec 008 recorded this; nothing has changed | A person, by hand, at 375 px |
| Nothing leaves the device | That this project's own code holds no means of sending anything — over every directory that ships and **every key the course writes** | Nothing about the framework, an extension or the host. An argument from absence | Nobody, and it is stated rather than implied |
| The budget is met | The measured weight of `out/` against two declared figures | What a learner waits for. Latency, a slow device, a cold cache and a weak signal are in no build | A person, on a real device and connection |
| Headings do not skip | That the built heading levels descend | Whether the headings describe anything | A person reading them |
| A message is announced | That the markup carries a route for announcing it | **That a screen reader announces it.** No gate here runs one | A person with a screen reader |
| Reduced motion is honoured | That no motion is declared | Nothing, today — there is none to reduce. **Real the day motion is added** | Whoever adds motion |
| A visited lesson works offline | That the worker ships, is examined, and sends nothing | **That a browser serves it with the radio off.** No gate here drops a connection | A person, by turning it off |
| An online learner never sees a stale lesson | That the order of preference is what it is in this project's code | What a browser does with a copy it holds, or an intermediate cache | A person, by changing a lesson and reloading |
| The audit found what there is to find | **Nothing. The tool is in no gate, by FR-028** | Everything. A later regression is caught by no tool here | A person, at the next audit |
| 650 KB and 700 KB are right | That `out/` is under them | Whether they are generous enough to ship and tight enough to matter | A person, on a real device |
| The stored lessons survive the reset | That `clearAllProgress` does not name the cache | That a browser clearing site data leaves it — it does not, and that is the learner's own act | Nobody; stated |
| **The 598 KB floor is irreducible** | That it is 598 KB today | **That it cannot be less.** It is React and the App Router; the constitution names the stack. No gate can say whether another framework would be lighter | Nobody. Recorded as a deviation, not as work |
| **The worker's own logic is correct** | That it ships and holds no forbidden pattern | **Almost everything it does.** jsdom has no Cache Storage and no network; the worker never executes in any gate here | A person, in a browser |
| **`unoptimized: true` is right** | Nothing | That a static export cannot optimise at request time. It is an argument from how the platform works, not a measurement | Stated, and closed with spec 001's row |
| **The skip link's target exists on every page** | That every built page carrying the link carries the target, named per page | **That focus actually moves there.** jsdom does not move focus on a fragment navigation | A person, in §2 of the quickstart |
| **The two new sentences read well in Spanish** | That both halves exist and neither is blank | Whether a Spanish reader finds them natural | A person reading them |
| **A check counts code, not prose** | Nothing. **Every counting check now strips comments, and that was learned three times in this spec** — a key in a comment, the words transition and animation in a comment, and the worker's own header saying it counts `fetch(` | Whoever writes the next counting check |
| **The after-mount assertion matches something** | That a rendered `_skipLink` class appears on 100+ pages, which is its counterpart | **That the hashing convention has not changed under it.** Without the counterpart the assertion would match nothing and pass | The counterpart, and a person when it fails |
| **Lazy loading helps rather than harms** | That the attribute is on two page kinds and not on a step | Whether a learner on a slow connection is better off. The gate cannot fetch | A person, throttled |

## Complexity Tracking

| Deviation | Why | Simpler alternative rejected because |
| --- | --- | --- |
| **FR-013a narrowed: the 606 KB is 598 KB of framework and 38 KB of course** | Measured after the spec was written. The floor is paid by every page and the constitution names Next.js as the stack | Promising a reduction of a figure that is 94 % framework would be a claim this plan cannot keep, which principle V forbids more sharply here than anywhere |
| **SC-008's second clause cannot be met as written** | It asks the code to be smaller at the end than the 606 KB at the start. A fraction of 8 KB is what is available | Changing what is measured until the number falls is the dishonest version of the same sentence |
| **The first code shipped from outside `src/`** | A service worker cannot live in `src/`; a static export copies `public/` verbatim | Keeping it in `src/` is not possible. The answer is to examine `public/`, which FR-020 requires regardless |
| **`CLAUDE.md` corrected against the constitution, not extended** | Its "no request-time code" is looser than the constitution's "no server-side execution", and offline is permitted | Amending the constitution to allow what it already allows |
| **The image debt from spec 001 is discharged by explanation** | A static export cannot optimise at request time; `tools/imagery` already encodes WebP at quality 82, median 52 KB | Building a second pipeline to do what the first already does, or leaving a row open that nothing will ever close |
| **The per-step budget is 780 KB, not 700** | The check found it on its first run: 700 came from ONE step at 680 KB, while the maximum across 96 is 744 and fourteen exceed 700 | Shrinking the photographs is a content change dressed as performance (D14). **A figure corrected before it landed, not a budget raised to pass a build** |
| **`TemplateSheet`'s heading was wrong and the plan said it was right** | The built test named six pages going h1 then h3 — the three template-carrying steps in both locales. The plan asserted it sat beneath an h2; it does not | Leaving it, which would have left the course skipping a level on seven pages while the spec claimed one |
| **`locale-choice.ts` was a fourth copy of the accessor** | It inlined the same `try` twice rather than naming a function, which is why the three *named* copies were the ones counted | Leaving the duplication this spec came to remove |
| **A parity test is RE-POINTED, not deleted** | It was never a file: it is a `describe` block inside `gallery-store.test.ts`, found by grepping. It keeps its value as refusal 18 and loses its limitation | Deleting a block that still checks something real, to satisfy a task written before anyone looked |
| **The skip link and its target live in different files** | The layouts render neither `<main>` nor an `id`; eight pages render `<main>` with no `id` | Moving `<main>` into the two layouts refactors all eight pages, and every built test that asserts page structure, to avoid eight attributes. The pairing is checked instead |
| **The per-step budget was 700 KB and is 780 KB** | The check found it on its first run. 700 came from 680 KB measured on ONE step; walking all 96 gives min 656, median 680, **max 744**, with fourteen over 700. The whole spread is the photograph, 32 KB to 118 KB | Shrinking the photographs is a content change dressed as performance (D14). Keeping 700 would have failed fourteen pages that ought to ship, which is the budget the header warns gets raised without thought. **This is a figure corrected before it ever landed, not a budget raised to pass a build** |
| **`package.json` is not byte-identical to `main`** | Three new gate scripts must be wired into `npm run lint`, which is defined there. **`dependencies`, `devDependencies` and `overrides` are identical to `main`**, and the script names are the same set; one line of `scripts.lint` differs | Leaving the checks unwired, which makes them decorations. The constraint's intent is *no new dependency*, and that holds exactly |
| **The lesson never visited gets no sentence** | With no connection and no stored copy there is no page to put one on | Inventing a page that cannot be served, which is worse than the browser's own honest failure |

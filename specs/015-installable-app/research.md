# Research: Installable application

**Feature**: 015 · Installable application · branch `015-installable-app`
**Date**: 2026-12-31

Every decision here was taken against the repository as it stands at `c271d35`, rebased onto
`main` at `3c2d4c8`. **D1 was settled by building it.** Where something was verified by running a
command, the command and what it printed are recorded, because this project has repeatedly found
that a check which was reasoned about rather than run was wrong.

---

## D1 · Can a static export emit one manifest per locale?

**This was the decision that could have sent the plan back.** FR-007b says in the specification
that if one manifest per locale cannot be produced without server-side execution, the plan says so
and returns to the maintainer rather than silently shipping a single manifest.

**Decision: yes, through a statically-exported route handler under the locale segment.** A file at
`src/app/(localised)/[locale]/manifest.webmanifest/route.ts` exporting `GET`,
`generateStaticParams` and `dynamic = 'force-static'` is emitted by `next build` with
`output: 'export'` as two ordinary files.

**Verified, not assumed.** A spike with exactly that shape was built in this repository and
removed. What the build produced:

```text
out/en/manifest.webmanifest   {"name":"spike-en","start_url":"/en"}
out/es/manifest.webmanifest   {"name":"spike-es","start_url":"/es"}
```

**And the spike found a second thing, which is why building it mattered.** The same spike also
placed the framework's own file-based convention at `src/app/manifest.ts`. That **failed the
build**:

```text
Error: export const dynamic = "force-static"/export const revalidate not configured on route
"/manifest.webmanifest" with "output: export".
Error: Failed to collect page data for /manifest.webmanifest
```

So the convention everybody reaches for first is not frictionless under a static export, and it
emits exactly one manifest at the origin root in any case. Reasoning would have produced the
opposite expectation.

**Alternatives considered and rejected**:

| Alternative | Why not |
| --- | --- |
| `src/app/manifest.ts`, the file convention | Emits **one** manifest, at `/manifest.webmanifest`, which cannot carry two names. And it fails the build under `output: export` without `force-static`, shown above |
| Two static files in `public/` | `public/` is positively allow-listed from the generated content asset manifest; see D2. A `.webmanifest` there is also `.json`-shaped content that the check classifies as markup |
| One manifest, English name | Refused by the clarification of FR-007. Not the plan's to re-open |

---

## D2 · Where the manifest and the icons live

**Decision: the manifests are route handlers under `src/app`; the icons are committed PNGs under
`public/icons/`, pinned in `check-public-shipped.mjs` by an explicit list of names.**

`scripts/check-public-shipped.mjs` identifies every file under `public/` **positively** from
`src/content/assets.ts` and pins exactly one exception, `public/sw.js`, by name and by count. An
undeclared file fails with `ships from public/ but src/content/assets.ts declares no such asset`.
FR-014 forbids declaring an icon as a course asset, and the route is closed from the other side
too: `src/content/assets.ts` is generated, and `imagery:check` compares it field by field with
`imagery/ledger.jsonl`, so a declared icon would need a ledger entry — and a ledger entry records
something that was paid for.

So the check gains a second pin, in the shape spec 011 invented for `download` and spec 012 reused
for `fetch(`: **an explicit list of exact served paths**, nothing pattern-based. FR-015 is kept
because a name not on the list still fails, still naming itself. An extension allow-list was
rejected for the reason the check's own header gives: `.png is fine` is true and useless, and
spec 009's build accepted exactly that kind of pass.

**Why the icons are not placed through the framework's icon convention**, which would put them
under `src/app` and never touch `public/`:

- The convention emits icons at paths the framework chooses and may fingerprint. A hand-written
  manifest in another route has to **name** those paths, and naming a path somebody else generates
  is the coupling this project avoids.
- The convention injects `<link>` elements into **every** page under its tree. That is 403 pages,
  including the 304 lesson steps that have 21 KB of headroom, to serve a need that only the
  manifest and iOS actually have.
- The metadata API can declare `icons` and `manifest` explicitly from each layout, which gives the
  same two `<link>` elements where they are wanted and none where they are not.

**What the check prints** when somebody drops a stray picture beside the icons, which is refusal 3
in the contract: `public/icons/stray.png ships from public/ but src/content/assets.ts declares no
such asset.`

---

## D3 · How the icon is produced, and which sizes

**Decision: one hand-drawn SVG under `tools/icon/`, rasterised by `tools/icon/build.ts` using
`sharp`, output committed to `public/icons/`. Nothing in any gate runs it.**

`sharp@^0.35.6` is already in `devDependencies`, declared explicitly because it is an optional
dependency of the framework and an optional dependency may be skipped. `tools/imagery/optimise.ts`
already uses it and says in its header that it is used there and nowhere else — that sentence
becomes false and is corrected in the same change, because a comment that is quietly wrong is how
spec 012's three prose-counted-as-code findings started. Rule R7 forbids `src` importing `tools`;
rule R8 forbids `tools` importing `src/app`, `src/ui` or `src/content`. `tools/icon/` imports
neither, so both hold.

The produced files are **committed**, exactly as `src/content/assets.ts` is committed, so that a
build never depends on the step having been run, and so that no gate needs `sharp` at all.

| File | Size | Why this one |
| --- | --- | --- |
| `public/icons/icon-192.png` | 192 × 192 | The smallest size Android requires before it will offer an install at all |
| `public/icons/icon-512.png` | 512 × 512 | The install prompt and the launch screen draw from this |
| `public/icons/icon-maskable-512.png` | 512 × 512 | Declared `purpose: "maskable"`. **A separate file, not a flag on the one above**: maskable artwork must be inset so a circular crop does not cut it, and the plain icon must *not* be inset or it looks shrunken in a context that does not crop |
| `public/icons/apple-touch-icon-180.png` | 180 × 180 | iOS reads this from a `<link>` and ignores the manifest's icons entirely |

Four files. No favicon is added: none exists today, the course has shipped fourteen specifications
without one, and adding one is a different question from installing.

**What is NOT established**: that the committed PNGs still match the SVG they came from. A
byte-comparison would depend on the encoder producing identical output on every machine, which is
a promise about `sharp` rather than about this repository. What the gate does establish is that
each file exists, is a PNG, and has **exactly the pixel dimensions the manifest declares for it**
(D5). Drift between the drawing and the files is row 9 of the plan's honest table.

---

## D4 · The two installed identities

**Decision: each manifest declares `id` as its own locale's address — `/en` and `/es` — and a
test asserts the two are different.**

The clarification of FR-007 amended FR-003: two manifests mean two installed applications, and a
browser recognises an installation by the manifest's `id` resolved against the origin. If the two
were equal, installing Spanish would replace English with no warning and no error anywhere.

`id` is deliberately **not** the same value as `start_url`, even though they coincide today: they
answer different questions — *which installation is this* and *where does it open* — and a future
change to where the course opens must not create a second icon on a learner's home screen. They
are declared separately so that the next person changing one does not silently change the other.

---

## D5 · Where the colour pairing and the icon dimensions are checked

**Decision: one unit test, `tests/unit/manifest-values.test.ts`, reading `src/app/global.css` and
the module the manifests are built from; and the icon dimensions in the same test, read from the
files with `sharp`.**

Spec 008 recorded why this is a test and not a script: Node's type stripping resolves specifiers
literally, so a script under `scripts/` cannot import anything in `src/`; a tool under `tools/`
may import `src/core` only, by rule R8; **a test may do both**. The same reasoning put spec 008's
template size check in a test.

The manifests' colours live in one module, `src/app/manifest-values.ts`, so there is one source of
truth a test can read. The test extracts `--paper` and `--ink` from `src/app/global.css` with a
regex and compares.

**The failure names both values and which disagreed, in one assertion.** Spec 008 recorded that
"mismatch" leaves an author guessing which of three numbers to change, and spec 011 repeated it
for the gallery's three figures. The message reads:

```text
the manifest declares background_color "#fdfbf8" and global.css declares --paper "#faf8f5";
they are one decision in two places and background_color is the one that drifted
```

---

## D6 · How FR-017 is checked, and what it cannot establish

**Decision: a built test, `tests/built/no-dead-ends.test.ts`, walks every `.html` in `out/` and
asserts each carries at least one anchor whose target is another page of this course.**

With standalone chosen there is no browser back button anywhere, so a page with no outgoing link
is a page a learner cannot leave. The framework's own `out/404.html` and `out/_not-found.html` are
excluded **by name**, exactly as `tests/built/accessibility.test.ts` excludes them, and for the
same stated reason: they sit outside both root layouts, and an exclusion by name is visible where
a filter by pattern is not.

**What it deliberately does not establish**: that the control is the one a learner wants. A page
could satisfy this with a single link to the language switcher and still strand somebody on a
step. That is row 14 of the specification's honest table and it stays a person's job.

---

## D7 · The title, and the new message keys

**Decision: the localised layout replaces its static `metadata` export with `generateMetadata`;
the entry layout keeps a static export resolved in the default locale. Four new keys.**

A static `metadata` object cannot see the route's parameters, and the localised layout needs the
locale to pick a catalogue. `generateMetadata` receives the same `params` the layout does. The
entry layout has `DEFAULT_LOCALE` in scope already and needs no change of shape.

| Key | Where it is read |
| --- | --- |
| `app.title` | Both layouts' document title |
| `app.name` | The manifest's `name`, shown in the install prompt |
| `app.shortName` | The manifest's `short_name`, the label under the icon |
| `app.description` | The manifest's `description` |

Four, against the **137** that exist since spec 014. `app.shortName` carries a constraint no type
can express: about twelve characters before a home screen truncates it. That is stated in the
catalogue comment and checked by a person, because a gate counting characters would be guessing at
a limit that differs per device — row 12 of the specification's honest table.

**FR-007a means the entry layout links no manifest.** Linking one is the reflex and it is wrong
here: the entry address declares no locale, and pointing it at either manifest would pick a
language for a learner on the one page that exists to ask.

---

## D8 · What the service worker does about any of this

**Decision: nothing. `public/sw.js` is not touched.**

FR-023 keeps network-first and FR-022a refuses storing the launch address at install. The worker
already stores any successful same-origin GET, so a manifest and an icon fetched during an ordinary
visit are stored like everything else, with no rule added. `check-public-shipped.mjs` pins the
worker's `fetch(` count at exactly one and that count does not move.

The cache name `crafts-course-v1` is left alone. Its comment says it is "named for the build",
which is not literally true — it is a constant — but network-first means a stale copy never
outlives a connected visit, so nothing this specification does makes that comment load-bearing.
Recorded here rather than corrected, because correcting a comment in a file this specification
otherwise does not touch would put `sw.js` in a diff for no behavioural reason.

---

## D9 · Whether any component is added

**Decision: none. `src/ui/index.ts` is untouched and `tests/unit/player-surface.test.ts` passes
with an empty diff.**

Twenty-four components since spec 014. FR-025 refuses a custom install control, a manifest renders
nothing, and icons are files rather than markup. The two `<link>` elements come from the metadata
API in the layouts, which is not a component.

**This is the expected outcome rather than a happy accident, and it is worth saying so**, because
spec 011 recorded that widening that test's filter would weaken the one check that makes adding a
component visible, and a specification that adds an interface feature without adding a component is
exactly the case somebody would later point at to argue the check is noise.

---

## D10 · What the built tests do with a `.webmanifest` in `out/`

**Decision: nothing, and this was verified by running them against a build that had two.**

`tests/built/built-pages.test.ts` pushes a path only when `entry.name.endsWith('.html')`, and
walks `out/{locale}/lesson` plus `out/{locale}.html` — read at lines 157 to 172 rather than
assumed. `tests/built/accessibility.test.ts` filters `all.filter((f) => f.endsWith('.html'))`.

With the D1 spike's two manifests present in `out/`:

```text
html pages: 403
Test Files  10 passed (10)
Tests  429 passed (429)
```

So SC-007 holds — the page count is unchanged at 403 — and both tests pass untouched. That is an
observation, not a prediction.

---

## D11 · Where `<link rel="manifest">` and the Apple icon are declared

**Decision: in each layout's metadata, explicitly, never through a file convention.**

The localised layout declares `manifest: '/{locale}/manifest.webmanifest'` and
`icons: { apple: '/icons/apple-touch-icon-180.png' }`. The entry layout declares the Apple icon
only, and **no manifest** (FR-007a, D7).

The Apple icon is declared on the localised pages as well as the entry page because iOS takes
whatever the page it is looking at declares, and a learner can reach any page first.

---

## D12 · Theme colour, background colour, scope and orientation

**Decision**, each with its reason rather than a copied default:

| Member | Value | Reason |
| --- | --- | --- |
| `theme_color` | `--paper`, `#fdfbf8` | The colour the system frame sits against. The page surface is paper; a frame in any other colour is a seam |
| `background_color` | `--paper`, `#fdfbf8` | What a device paints before the first frame renders. Matching the page means no flash of a colour this course never uses |
| `scope` | `/` | The whole origin. A scope at `/{locale}` would take a learner **out** of the installed application the moment they used the language switcher |
| `display` | `standalone` | Settled by clarification. Both platforms honour it, where `minimal-ui` buys a back control on one and nothing on the other |
| `orientation` | **not declared** | FR-004. A learner props a phone at whatever angle their hands allow, and taking that choice away buys nothing |
| `lang` / `dir` | the locale's own | Each manifest states its own language, which is the whole point of there being two |

`theme_color` and `background_color` being the same value is deliberate and is **not** a
simplification to be "fixed" later: this interface is light only and has one surface colour.

**Note that `scope: '/'` and `start_url: '/{locale}'` disagree on purpose.** The installed
application opens in the language it was installed in and may still roam the whole origin,
including the other language and the entry page. A scope narrowed to the start address would make
the language switcher open a browser window out of the installed app — the failure this choice
exists to avoid.

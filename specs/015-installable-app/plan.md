# Implementation Plan: Installable application

**Branch**: `015-installable-app` | **Date**: 2026-12-31 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/015-installable-app/spec.md`

## Summary

A learner cannot install this course on a phone; the gap was found by deploying it. This
specification serves **one web app manifest per locale**, ships **four hand-drawn icons**, declares
**standalone** display, gives every built page a way out now that there is no browser back button,
and turns the untranslated document title into a translated string. It adds **no component, no
stored record, no dependency and no generated picture**.

**There is no money stop in this specification. 0 images, $0.00. Nothing generates and nothing
spends, so no gate here can spend and nobody should add one that has nothing to gate.** The
roadmap row and the `imagery/budgets.json` entry for `"015"` do not exist yet; they land together
in phase 1, because `check-imagery-budgets.mjs` matches three-digit rows and names the file that
lacks one.

**The decision that could have stopped this plan is settled, by building it.** FR-007b required the
plan to return to the maintainer if one manifest per locale needed a server. It does not: a
statically-exported route handler under the locale segment emitted `out/en/manifest.webmanifest`
and `out/es/manifest.webmanifest` in this repository, and the 429 built tests passed against that
output with the page count still 403. Research [D1](./research.md) records the spike and what it
printed, including the thing reasoning would have got wrong — the framework's own root manifest
convention **fails** the build under a static export.

## Technical Context

**Language/Version**: TypeScript 7.1.2, strict, `noUncheckedIndexedAccess`; Node 22.22.2 floor

**Primary Dependencies**: Next.js 16.5.3 with `output: 'export'`; React 19.3.1. **No dependency is
added.** `sharp@^0.35.6` is already in `devDependencies` and is the only reason the icon can be
rasterised without one

**Storage**: None added. FR-027 forbids any stored record, key or field; specs 007, 010 and 011
keep their shapes

**Testing**: Vitest 5.1.2 with jsdom 31 for unit tests; a separate built-output suite over `out/`

**Target Platform**: A statically exported site on Firebase Hosting, read on Android and iOS
phones. No server at runtime

**Project Type**: Pre-rendered web application, five layers, `ui -> engine -> core <- content`

**Performance Goals**: Both published budgets held: the application's own code ≤ 650 KB (638 KB
today, 12 KB of headroom) and one lesson step ≤ 780 KB (759 KB today, 21 KB of headroom)

**Constraints**: No server-side execution; no network request to any host but its own; no new
dependency; no motion; light only; every user-facing string through the i18n layer with a required
half per locale

**Scale/Scope**: 403 built pages, unchanged. Four icon files, two manifests, four message keys,
zero components

## Constitution Check

*GATE: passed before Phase 0, re-checked after Phase 1. No violation, so Complexity Tracking is
empty.*

| Principle | How this specification stands with it |
| --- | --- |
| **I · Content-Engine Separation** | No content changes and no content-model change. An application icon is explicitly **not** a course asset (FR-014), which is what keeps the engine craft-free argument intact: the manifest names a course, never a craft |
| **II · English Codebase, Bilingual Interface** | Four new keys through `MESSAGE_KEYS` with a required half per locale. The manifest's name is a user-facing string and is treated as one. **This specification exists partly because a user-facing string was not** — the untranslated title on 403 pages |
| **III · Spec-Driven Delivery, One PR per Spec** | One spec, one branch, one pull request. Phases commit one at a time and never on a red gate |
| **IV · Tested Before Merge** | `npm run check` and `npm run check:built` green at every commit. The plan adds three checks and says of each what it does **not** establish |
| **V · Secrets Never Enter the Repository** | No credential is read, written or needed. FR-006 forbids any identifier in the manifest. Nothing here can spend |
| **VI · Honest and Safe Instruction** | **Push notifications refused** (FR-024) as manufactured urgency, in the same words principle VI uses for countdown timers. **FR-022 forbids claiming offline before the course has been opened once.** The precaution-before-instruction guarantee is untouched and `precaution-order` must pass with an empty diff |

**Pre-rendering**: the manifests are emitted as files by the build, verified in D1. Nothing
executes on a server.

## Project Structure

### Documentation (this feature)

```text
specs/015-installable-app/
├── spec.md
├── plan.md              # This file
├── research.md          # D1 to D12
├── data-model.md        # What is declared, and where each value comes from
├── quickstart.md        # The by-hand scenarios, which here are most of the feature
├── contracts/
│   └── installable.md   # C1 to C6, with the numbered refusals
└── checklists/requirements.md
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── manifest-values.ts                     # NEW. The one source of truth for the
│   │                                          # declared colours, identities and icon set
│   ├── global.css                             # UNCHANGED. Read by the pairing test
│   ├── (entry)/layout.tsx                     # title translated; Apple icon; NO manifest link
│   └── (localised)/[locale]/
│       ├── layout.tsx                         # generateMetadata replaces the static export
│       └── manifest.webmanifest/route.ts      # NEW. One manifest per locale
├── core/i18n/keys.ts                          # four new keys
├── content/messages/{en,es}.ts                # both halves of the four
└── ui/index.ts                                # UNCHANGED. No component is added

public/icons/                                  # NEW. Four committed PNGs
├── icon-192.png
├── icon-512.png
├── icon-maskable-512.png
└── apple-touch-icon-180.png

tools/icon/
├── source.svg                                 # NEW. The hand-drawn mark
└── build.ts                                   # NEW. Rasterises it. Run by hand, never in a gate

scripts/check-public-shipped.mjs               # a second pin: the four icons, by exact name

tests/
├── unit/manifest-values.test.ts               # NEW. Colour pairing, identities, icon dimensions
├── built/manifest.test.ts                     # NEW. Two manifests, their members, their links
└── built/no-dead-ends.test.ts                 # NEW. Every page has a way out
```

**Structure Decision**: the manifests are route handlers inside the localised route group, because
that is the only arrangement a static export emits twice (D1). The icons sit in `public/` because
the manifest has to **name** their paths and `public/` is the one directory served verbatim at
addresses nobody generates — at the cost of a second pin in the check that guards it (D2).

## Phases

One commit per phase. `npm run check` at the end of every phase; `npm run check:built` from
phase 2, where the output first changes.

| Phase | What lands | Why here |
| --- | --- | --- |
| **1** | The roadmap row, the budget entry, `manifest-values.ts`, the four message keys and both catalogue halves | Nothing renders yet. `check-imagery-budgets.mjs` names the file that lacks a row, so the two files move together |
| **2** | The icon: `tools/icon/source.svg`, `tools/icon/build.ts`, the four committed PNGs, the second pin in `check-public-shipped.mjs` | **The pin lands in the same commit as the files it pins.** Spec 012 closed the `public/` hole *before* shipping the worker through it, and closing it afterwards would not be closing it |
| **3** | The two manifests, as route handlers | The icons they name already exist. A manifest naming a missing icon is a thing browsers fail silently on |
| **4** | Both layouts: translated titles, the manifest link on the localised one only, the Apple icon on both | The strings exist from phase 1 and the manifest from phase 3 |
| **5** | The three new tests, and FR-017's gap closed if the walk finds one | A test written before the thing it tests cannot be shown to fail for the right reason |
| **6** | The measurements, the numbered refusals, `CLAUDE.md`, the honest table closed, `docs/PENDING-REVIEW.md` | Everything is in place to measure and to break |
| **7** | The by-hand quickstart | A person with a phone. **This is the maintainer's** |

**Phase 5 carries the one thing that might grow the work.** `no-dead-ends.test.ts` walks 403 pages
for the first time. If a page has no outgoing link, FR-017 is unmet and that page gains one — and
what it gains is an interface decision inside spec 014's territory, so it is reported rather than
invented. The expectation is that every page already passes, because spec 014's navigation reaches
seven pages and a step page carries its own back link; **the expectation is not the finding**.

## What the gates will not catch

Twenty-three rows in the specification; these are the ones the mechanisms add. Together with the
specification's, this is the honest record.

| # | Claim | Who can establish it, and what the gate really does |
| --- | --- | --- |
| 1 | **A browser actually offers the install** | A person. Every gate here can be green while Chrome declines for a reason none of them models |
| 2 | **The blossom and the cutter both read at 48 px once combined** | A person, before it ships (FR-012a). This was the icon option flagged as risky and chosen knowing that |
| 3 | `no-dead-ends` proves a page is escapable | It proves an **anchor exists**. A page satisfying it with one link to the language switcher still strands a learner |
| 4 | The icon dimension test proves the icons are right | It proves each file's **pixels match the declared `sizes`**. A 512 × 512 square of the wrong drawing passes |
| 5 | **The committed PNGs still match `tools/icon/source.svg`** | **Nothing.** A byte comparison would be a promise about `sharp`'s determinism across machines, not about this repository. Redraw the source and forget to re-run the tool and every gate stays green |
| 6 | The colour pairing test covers the whole visual system | It covers **two** values, `--paper` and `--ink`. `--clay` and `--sage` are not in the manifest and are not compared |
| 7 | **`short_name` fits under an icon** | A person, per platform. Roughly twelve characters is a convention, not a limit, and it differs per device; a gate counting characters would be guessing |
| 8 | **iOS honours what was declared** | A person. Safari reads a different subset and has changed it between versions |
| 9 | **Two icons from one origin do not confuse a learner who installed both languages** | A person. A gate establishes the two `id` values differ and nothing about what a home screen then looks like |
| 10 | **Installing only after choosing a language reads as sensible** | A person. FR-007a is correct and may still feel like a missing button |
| 11 | **Launching offline from the home screen works** | A person, in aeroplane mode. Spec 012 recorded that the browser's offline toggle is not the same thing, and no gate in this project executes the service worker at all |
| 12 | **The first offline launch failing is acceptable** | A person. FR-022a makes it honest, not pleasant |
| 13 | **The Spanish half of each new string means what the English half promises** | A person who reads both |
| 14 | The second pin keeps `public/` honest | It does, **by name**. A file pinned by name is never examined for content — unlike `sw.js`, whose `fetch(` count is also pinned. An icon file could contain anything and pass |
| 15 | **Whether an installed course is something a learner keeps** | **Nobody here.** No learners, no analytics, no telemetry. A belief with its reasoning, and it must never become a claim the build appears to make |
| 16 | A hardcoded document title would be caught | **Nothing catches one**, and refusal 17 proved it. `check-no-hardcoded-text.mjs` passes, because it examines visible text in markup and a `<title>` is neither. The gate did go red, on an unused variable the break left behind — an accident of the new code’s shape. On `main` the same string passed everything for fourteen specifications. **Found during implementation.** |
| 17 | The stored-course figure is checked | **By nobody and by no gate.** It is measured by hand, once per specification, and the figure quoted since spec 012 measured occupancy on a 4 KB-cluster filesystem rather than bytes. Nothing would have reported that; it was found by the two numbers disagreeing. **Found during implementation.** |
| 18 | `npm run icon:build` produces what is committed | Nothing runs it in a gate, by design — no gate may need `sharp`. Row 5 says the files are not compared with their source; this says the tool is never run either. The icon is a **committed artefact with a recipe beside it**, in the way `src/content/assets.ts` is, and `imagery:check` at least parses that one. |
| 19 | The two manifests are served with the right content type | **No gate, and the hosting decides.** The route handler sets `application/manifest+json`, and a static export serves a file from disk: whether Firebase Hosting sends that header for `.webmanifest` is a property of the host, not of these bytes. Quickstart §1 is where a browser either accepts it or does not. **Found while writing the route.** |

## Tests that must pass untouched, with an empty `git diff --stat`

| Test | Why this specification cannot legitimately need to change it |
| --- | --- |
| `tests/unit/player-surface.test.ts` | No component is added (D9). Twenty-four stays twenty-four |
| `tests/built/built-pages.test.ts` | It pushes a path only when the name ends `.html` — read at lines 157 to 172, then **verified by running it against a build with two manifests in `out/`** |
| `tests/built/accessibility.test.ts` | It filters `.html` too, and passed against that same build |
| `tests/built/offline.test.ts` | `public/sw.js` is not touched (D8) |
| `tests/built/precaution-order.test.ts` | Nothing reorders a step's blocks. A restyle is not in this specification at all |
| `tests/built/site-navigation.test.ts` | Spec 014's navigation is untouched, including its four destinations and its place after the skip link |
| `tests/unit/progress-store.test.ts`, `checkpoint-answers`, `gallery-store` | FR-027: no stored record, key or field |
| `tests/unit/storage-single-reader.test.ts`, `storage-keys-known` | Nothing here reads `localStorage` or names a key |
| `tests/unit/momentum-figures.test.ts` | Spec 014's arithmetic is untouched |
| `tests/unit/optional-fields-documented.test.ts` | No optional field is added. **The ninth consecutive specification** for which that is true |
| `tests/integration/real-content.test.ts` | No content, no catalogue and no validation rule changes |

## Tests that legitimately change, each with its reason

| Test | Change |
| --- | --- |
| *(none expected)* | Every new assertion lands in a new file. **If an existing test does change, that is a finding and is reported with the reason, not absorbed** |

Three files are added: `tests/unit/manifest-values.test.ts`, `tests/built/manifest.test.ts`,
`tests/built/no-dead-ends.test.ts`.

## Deviations from this plan

*Filled during implementation. Empty is a legitimate outcome and so is a long list; what is not
legitimate is a deviation that happened and is not here.*

| # | What the plan said | What was done | Why |
| --- | --- | --- | --- |
| 1 | The contract carries **fifteen** numbered refusals | It carries **seventeen** | Counted with `grep -c` while writing the task brief: the header said fifteen and the table listed seventeen. The header was wrong, not the table. |
| 2 | FR-028: the untranslated title stands on **every built page in both languages**, 403 of them | It stood on **21**; the other 382 carry their own already-translated title from page-level metadata | Measured by reading every built page’s `<title>` after the fix. The defect was real and a twentieth the size stated. FR-028 is left as written: falsifying a record is not a correction. |
| 3 | Refusal 12 adds the push assertion only **if nothing fails** | Nothing failed, so the assertion was added | `Notification.requestPermission()` and `pushManager.subscribe()` in `src/ui/` passed the entire gate. Five patterns now sit in `check-no-exfiltration.mjs` beside spec 011’s six. The plan anticipated this branch; it is recorded because it is the branch that was taken. |
| 4 | Refusal 9 confirms FR-014 is closed from both sides | It did, **and exposed a defect in a check written the same day** | `check-public-shipped.mjs` reported `4 application icons are pinned and 3 were found. Missing: ` with an empty list, because the counter sat after the declared-asset branch had already `continue`d. It counts by membership now and names the contradiction separately. |
| 5 | Refusal 14: `git diff --stat main -- package.json package-lock.json` | Run against `git merge-base HEAD origin/main`, not `main` | Local `main` is behind at `dc1ecdc`, lacking spec 014 — **this row said "fifteen commits behind" and the real count is 1**, a single squash merge, corrected by spec 016 and left wrong in the merged pull request, which is history; `origin/main` carries spec 014 at `3c2d4c8`. Against the stale branch, four untouched test files appear as `new file`. `package-lock.json` is empty either way; `package.json` carries the one predicted `icon:build` line. |
| 6 | Measure the stored course against **35.5 MB** | **31.13 MB**, and the 35.5 is a different measurement | Summing file lengths gives 31.13 MB; rounding 1,896 files each to a 4 KB cluster gives 35.71 MB. Cache Storage holds bytes. The old figures stay where they were measured; `docs/PENDING-REVIEW.md` T117 is corrected because it asks a person to judge that number. |
| 7 | The four message keys bring the count to **141** | 141 | Not a deviation; recorded because the brief asked for the real figure rather than the estimate, and for once they agree. |

## Complexity Tracking

No constitutional violation, so this table is empty by right rather than by omission.

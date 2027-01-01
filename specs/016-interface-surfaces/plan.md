# Implementation Plan: Interface surfaces

**Branch**: `016-interface-surfaces` · **Date**: 2026-12-31 · **Spec**: [spec.md](./spec.md)
**Input**: 63 requirements, 17 success criteria, 3 user stories, 16 edge cases, six clarifications,
a 26-row honest table, 16/16 on the quality checklist with zero markers, at `a539bf4`.

## Summary

Spec 014 built the information architecture the approved mockups imply and did not build their
surfaces. This builds the surfaces: rounded cards, tinted panels, filter chips, horizontal bars and
two circular rings, across all nine areas of the application, plus a page per unit, the hub's four
icons, and the correction of a figure that is wrong in two live files.

**It is almost entirely CSS.** Two components are added, one route, and four icons that already
exist as approved artwork. The honest table is long because appearance is the one thing no gate in
this repository can see.

**NO GATE HERE CAN SPEND.** 0 images, $0.00. Nothing in this specification generates, so no check
needs a credential and none can cost anything. The roadmap row and the `"016"` entry in
`imagery/budgets.json` **already landed** in the specification commit and
`check-imagery-budgets.mjs` compared 16 budgets with 16 rows. Do not add a step that has nothing
to gate.

## Technical Context

**Language**: TypeScript 7.1.2 strict, `noUncheckedIndexedAccess` · **Runtime**: Node 22.23.1
**Framework**: Next.js 16.5.3, `output: 'export'` · **Styling**: CSS modules, hand-written, no framework
**Testing**: Vitest 5.1.2 + jsdom 31 · **Lint/format**: Biome 2.6.12 · **Layers**: dependency-cruiser R1–R8
**New dependencies**: **none** · **New npm scripts**: **none** · **Images**: 0, $0.00

**Reference implementation**: `specs/014-interface-and-momentum/mockups/style.css`, 7.5 KB of
hand-written CSS that produced the five approved pictures, and `_tabs.html`, which holds the hub's
four icons as real SVG. This is the first specification in this project with a reference
implementation, and most of `research.md` was settled by reading it.

**Starting measurements, on this branch**: code **638 KB of 650**; heaviest step **759 KB of 780**;
**403** built pages; **141** message keys; **24** components; stored course **31.1 MB**.

## Constitution Check

| Principle | How this specification satisfies it |
| --- | --- |
| **I. Content–engine separation** | No content changes and no engine changes. `src/app` resolves, `src/ui` renders. The unit page reads the course the same way the course page does |
| **II. English codebase, bilingual interface** | Every new string is a key with a required half per locale. Counts pluralise with the i18n layer's own functions and never join a word in a template |
| **III. One spec, one branch, one pull request** | Branch `016-interface-surfaces`, pull request #19, already open |
| **IV. Tested before merge** | `npm run check` and `npm run check:built` green at every phase commit. **What is untestable is written down rather than given a test that appears to check it** |
| **V. Secrets never in the repository** | Nothing here touches a credential or the environment |
| **VI. Honest and safe instruction** | No countdown, no scarcity, no streak. A figure a learner has not earned renders as nothing. The precaution keeps its place and its own tint. **D4 records that FR-019 reverses a spec 004 safety decision, rather than slipping it in as styling** |

**No violation. Complexity Tracking is empty.**

## Project Structure

### Documentation (this feature)

```text
specs/016-interface-surfaces/
├── spec.md              # 63 requirements, 26-row honest table
├── plan.md              # this file
├── research.md          # D1–D12, four of them findings
├── data-model.md        # no new stored data; the surfaces and their tokens
├── contracts/
│   └── surfaces.md      # C1–C7 with eighteen numbered refusals
├── quickstart.md        # the by-hand walk, which is most of this specification
└── checklists/requirements.md
```

### Source code touched

```text
src/app/
├── global.css                                   # tokens already complete; document-level rules
├── (localised)/[locale]/unit/[unitId]/page.tsx  # NEW — the only new route
├── (localised)/[locale]/page.tsx                # six unit cards replace nineteen links
└── unit-page.ts                                 # NEW — resolves a unit's strings in src/app

src/ui/
├── ProgressRing.tsx + .module.css               # NEW component 25
├── CourseUnits.tsx + .module.css                # NEW component 26
├── SiteNavigation.tsx + navigation.module.css   # the four icons replace the empty marks
├── DesignLibrary.tsx + .module.css              # two <select> become chips, after mount
├── CheckpointView, PersonalGallery, MomentumPanel, ResumeCard, player.module.css   # styling
└── index.ts                                     # 24 → 26

src/core/i18n/keys.ts, src/content/messages/{en,es}.ts   # the new keys
tests/unit/, tests/built/                                # new assertions; site-navigation changes
```

## Phases

Seven. **One commit per phase, both gates green at every commit.**

| # | What | Story | Why here |
| --- | --- | --- | --- |
| **1** | The message keys, both catalogue halves, and `global.css` document-level rules | — | Nothing renders a string that does not exist yet |
| **2** | **The unit route**, `unit-page.ts`, `generateStaticParams`, the back link; `site-navigation` gains the twelve pages | US1 | **Before the card that links to it.** A card leading to a page that does not exist is the defect FR-045 exists to prevent, and spec 014 shipped the workshop in the same phase as the navigation for this reason |
| **3** | `ProgressRing`, `CourseUnits`, the course page's six cards, the ring on both screens | US1 | The cards now have somewhere to lead |
| **4** | The step page: segmented bar, tip panel, paired controls, back chip. **CSS only** | US2 | FR-023. Its own phase so the budget can be measured against exactly this change |
| **5** | Designs chips, checkpoint cards, workshop cards, gallery tiles, the `ES · EN` pill, the four hub icons | US3 | The remaining screens |
| **6** | Measurements, the eighteen refusals, `CLAUDE.md`, the records | — | — |
| **7** | The by-hand quickstart | — | **The maintainer's.** Most of this specification is here |

## What the gates will not catch

**Twenty-three rows.** Longer than any plan in this project: 012 had twenty-two, 013 seventeen,
014 nineteen, 015 fifteen growing to nineteen. It is not padded — **jsdom does no layout, no
painting and no canvas**, so a specification about appearance is mostly unverifiable here.

| # | What is not established | Who or what would have to |
| --- | --- | --- |
| 1 | That the built interface looks like the approved pictures | **A person with the five JPEGs open beside the five screens.** There is no image comparison in this repository and none is proposed |
| 2 | That a card, a chip or a panel is *well* laid out | Nobody. A gate sees a class name, never a rendered box |
| 3 | That a 44 × 44 px touch target is really 44 × 44 px | **A person with a ruler at 375 px.** Spec 012 recorded that the gates check the class and the stylesheet rule only. **Chips are the smallest controls this project has ever shipped** |
| 4 | That a chip row that overflows scrolls, and that a learner can tell there is more | **A person on a phone.** This is the defect most likely to ship unnoticed, because it looks correct on every desktop |
| 5 | That the ring's arc matches the figure beside it | A gate can check the arithmetic; **that the drawn arc looks like 32 % is a person** |
| 6 | That nothing renders before the record is read | A built assertion covers the markup. **That the page does not visibly jump when the device answers is a person** |
| 7 | That the two pale tints are distinguishable by somebody who sees colour differently | Nobody here. FR-004's non-colour signals are what this rests on, and whether they are enough is row 8's question |
| 8 | **That a learner cannot mistake the tip for the precaution** | **A person, and this is the sharpest row in the table.** D4 records that spec 004 made the tip plain *on purpose* so this could not happen, and FR-019 reverses it. Three lessons declare a blade or wire |
| 9 | Contrast on any surface | **Nobody. No gate in this project measures contrast and none is proposed.** D3 computes every ratio this specification uses and writes them down, because that is the only place they will ever be computed |
| 10 | That a two-column grid is right at 320 px | A person. Every mockup was drawn at 375 |
| 11 | That the four hub icons read as four different things at the size they are drawn | **A person on a phone.** Spec 015 asked the same of the application icon |
| 12 | That an icon means what its label says | Nobody. A house for *my workshop* is a convention, not a fact |
| 13 | That a unit page is a better place for nineteen lessons than one long page | **Nobody. It was the maintainer's call, against the recommendation**, and it is recorded as an amendment |
| 14 | That the Spanish and English halves of a new string mean the same thing | A person reading both. A gate sees two non-empty strings |
| 15 | That a pluralised count reads naturally in each language | A person |
| 16 | That the interface is usable with a keyboard alone | A person tabbing. `accessibility.test.ts` pairs the skip link with its target and says nothing about what a focus ring looks like |
| 17 | That a screen reader announces the ring once and not twice | A person with a screen reader |
| 18 | That the offline course still looks right | A person, in aeroplane mode on a real phone |
| 19 | That the installed application still looks right | A person, from the home screen |
| 20 | That nothing regressed on a screen this specification did not mean to touch | A person walking all nine areas. **The gap table was compiled at one width, in one language, on one day** |
| 21 | That 638 KB and 759 KB did not move | **A gate**, and it is reported rather than asserted |
| 22 | That the page count is 415 | **A gate** |
| 23 | **That a learner finds the new interface clearer than the old one** | **Nobody, and nobody here can.** There are no learners, no analytics and no telemetry. This is a belief with its reasoning, and it must never become a claim the build appears to make |
| 24 | **That a chip in the occasion row leads somewhere** | **A gate now, and nothing before this specification.** Added because refusal 4 did not fail. Found by running a check, not by reasoning |
| 25 | **That the unit page offers a way back inside the page rather than only in the furniture** | **A gate now, rescoped.** The first version was satisfied by the navigation bar. Found by running refusal 6 |
| 26 | That FR-023 is enforced rather than merely intended | **Nothing.** Refusal 10 put a client component on the step page for 1 KB and both budgets passed. The discipline is the requirement; the gate would not notice |

## Must pass UNTOUCHED

Fourteen, each with an **empty `git diff --stat`** against `git merge-base HEAD origin/main` —
**not against local `main`**, a mistake this very specification corrects in two live files.

| Test | Why it must not move |
| --- | --- |
| `built-pages` | Walks `out/{locale}/lesson` and `out/{locale}.html` only. **An unchanged formula is what proves no existing address moved** |
| `precaution-order` | The precaution still precedes the instruction, at byte offsets, in both locales |
| `offline` | `public/sw.js` is not touched |
| `progress-store`, `checkpoint-answers`, `gallery-store` | No stored record changes. FR-044 |
| `storage-single-reader`, `storage-keys-known` | No new key and no second reader of `localStorage` |
| `momentum-figures` | The arithmetic is untouched; only its presentation changes |
| `manifest-values`, `manifest` | `--paper` does not move |
| `optional-fields-documented` | **The tenth consecutive specification** adding no optional field |
| `real-content` | No content changes: no error and no warning |
| `player-surface` | **This one WILL fail, with exactly two names.** It is in this table to say so in advance: the check doing its job is not a regression, and the two names are `ProgressRing` and `CourseUnits`. If a third appears, that is a finding |

**Legitimately changes**: `site-navigation`, which lists the pages that must carry the navigation
and gains the twelve unit pages. **The plan predicts exactly one changed test.** If another
changes, that is a finding, reported in the deviations table with its reason and never absorbed.

## Deviations from this plan

| # | What the plan said | What was done | Why |
| --- | --- | --- | --- |
| 1 | **Two components**, `ProgressRing` and `CourseUnits` | **One**, `ProgressMeter` | `ProgressSummary` and `UnitProgress` already read the learner's half per unit, so a unit card lacked only its bar — the ring's proportion drawn flat. A second component would have been a second reading of one record. 24 → **25** |
| 2 | `player-surface` fails with **two** names | It failed with **one**, `ProgressMeter` | Follows from deviation 1. The check also watches the **barrel**, not the directory: the component existed and passed until it was exported |
| 3 | **One** existing test changes, `site-navigation` | **Six** changed | See the table below. None was absorbed |
| 4 | The step page is **CSS only** | Two `className` attributes | `.forward` as a class, not `.controls > :nth-last-child(2)`, which would make the dominant control whichever element sits second from the end. A class attribute is neither executable nor a component, and the measurement proves it: **the step page gained 0 KB in phase 4** |
| 5 | The back chip moves above the heading, as the mockup draws it | It kept its place in the control row and took the chip shape | A second link to the same page would be two ways to one place on the thinnest-budget page in the course |
| 6 | `research.md` D3 decides a third tint | It **already existed and was already used** | Recorded as a finding in D3 before implementation; the work was none |

### The six existing tests that changed, and why each had to

| Test | Change | Why it was unavoidable |
| --- | --- | --- |
| `site-navigation` | An **added** assertion, plus the icon one | Predicted. The required list and the four-destination count are untouched |
| `player-surface` | One name | The check working, not a regression |
| `built-pages` | **One line** | It samples the course page's heading as *a word in this page's own language*, and the key was renamed when the page stopped listing lessons. **Its page-count assertion does not appear in the diff** |
| `locale-pages` | One line | The same rename |
| `lesson-pages` | Rewritten | It asserted the course page links every lesson — spec 004's FR-025. The amendment moves them one step on, so the promise is now kept in two halves, in this file and in `unit-pages`, and a second assertion requires that **no** lesson is linked directly, or the first could pass while the unit pages were scenery |
| `design-filters` | The two drivers | It changed a `<select>`; there is no select. The assertions are unchanged, and pressing a chip **by its label** is a small gain the old form could not have |

`language-switcher` and `touch-targets` each gained one prop at a call site — a compile fix, not
a changed assertion — and are listed rather than passed over.

### What the refusals found

Eighteen run. **Fourteen fired as the contract promised. Four did not, and those were the
findings.**

| # | Result |
| --- | --- |
| 1 | Fired, naming `es.html` and `en.html` |
| 2 | Fired, naming **all fourteen** ring pages — a different assertion from refusal 1, which is what *absent is not empty* means |
| 3 | Fired, naming `Técnica` and `Craft` in the built markup. **The chips kept the guarantee the dropdowns had** |
| **4** | **DID NOT FAIL.** An *all* chip leading nowhere passed at 457 tests. A new assertion in `design-library.test.ts` now names any chip in the occasion row that is not a link |
| **5** | **DID NOT FAIL.** An occasion turned into a `<button>` — six pages built and nothing linking to them — passed at 455. A new assertion names every built occasion page nothing links to; proven against that build, it named all six |
| **6** | **DID NOT FAIL.** The back link deleted outright passed at 457, because the assertion was finding `href="/es"` **in the navigation bar**. Rescoped to `<main>`, it then named all twelve pages |
| 7 | **Passed, correctly.** `built-pages` counts FILES, so pointing every lesson link at a nonexistent address does not move its formula. Three other assertions caught it, including `checkpoint-pages` |
| 8 | Fired across nine assertions; the one that **names** the missing page is the count |
| 9 | Fired, naming all twelve unit pages |
| **10** | **DID NOT FAIL, and this answers T103.** A client `StepProgress` cost **1 KB** — code 640 → 641, the step unmoved at 763 — and both budgets passed. **FR-023 is a policy, not something the gates enforce at this size** |
| 11 | Not run separately: it is refusal 10's mechanism, and 10's figures answer it |
| 12 | Fired, naming the file and saying the first animation is where `prefers-reduced-motion` must be earned |
| 13 | **Expected not to fail, and did not.** `outline: none` **with** a replacement is accepted — the half that proves the check is not blunt |
| 14 | Fired, naming `src/app/global.css:205` and the selector |
| 15 | Fired, naming both colour values and which drifted |
| 16 | Fired **both ways**, naming `ui/ProgressMeter.tsx` and `crafts-course.lastUnitOpened` |
| 17 | `package.json` and the lock are **EMPTY** against the merge base |
| 18 | Fired, naming `ProgressMeter` |

**A refusal run against a stale `out/` proves nothing and looks exactly like a pass.** Refusals
6 and 8 were first run after a build whose exit code was not checked; twelve unit pages with
back links were still sitting in `out/`, and the gate reported 457 passing. Both were re-run
with `BUILD_EXIT` printed. This is the same trap `check-no-generation.mjs` guards against by
printing `out/ NOT SCANNED` rather than passing silently.

### Measured, not predicted

| | Before | After |
| --- | --- | --- |
| Message keys | 141 | **145** |
| Built pages | 403 | **415** |
| Code | 638 KB of 650 | **640 KB of 650** |
| Heaviest step | 759 KB of 780 | **763 KB of 780** |
| Components | 24 | **25** |
| Stored course, in bytes | 31.13 MB | **32.12 MB** |
| Unit tests | 1,702 | **1,710** |
| Built tests | 443 | **459** |

The estimate was 10 to 14 new keys and the real figure is **five new, one renamed, one
removed**. Four of the strings this specification needed already existed, and
`progress.lessonsDone` already read *“{done} of {total} lessons finished”* — which is exactly
what FR-007 asks a ring to say.


## Complexity Tracking

*Empty. No constitutional principle is bent by this design.*

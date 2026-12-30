# Implementation Plan: Printable templates

**Branch**: `008-printable-templates` · **Spec**: [spec.md](spec.md) · **Date**: 2026-12-30
**Image budget**: none. The four drawings are made by hand and nothing here can spend.

## Summary

Forty requirements, and one line holds them up: **one user unit is one millimetre.** A template
declares `widthMm`, its file declares `width="<n>mm"` with a matching `viewBox`, and from that the
drawing is provably its declared size, the 100 mm square is literally `100` wide, and a declaration
that disagrees with its drawing is a string comparison away from being caught.

The second decision is about honesty rather than geometry. The course cannot see a learner's printer,
so **it never says a sheet is to scale.** The sheet carries a square; the learner measures it. If the
build could settle that, the square would not need to exist.

## Technical Context

| | |
| --- | --- |
| Language | TypeScript 7.1.2, strict, `noUncheckedIndexedAccess` |
| Runtime | Node 22.22.2 floor; the site is fully pre-rendered |
| Drawing | SVG, line art, drawn by hand. No generation, no ledger entry |
| Paper | A4 210 × 297 mm, US Letter 215.9 × 279.4 mm, 12.7 mm margin → **184 × 254 mm usable** |
| New dependencies | **none**, and none is needed (FR-038) |
| Baselines, this branch before any change | `check` 14117 ms · `check:built` 7318 ms |

## Constitution Check

| Principle | How this spec meets it |
| --- | --- |
| I · Content-engine separation | `Template` is a shape in `core`; which templates exist is content. The engine pushes a block and knows no decoration. The one closed union — outline or size guide — closes because a kind is a behaviour the UI must implement, not vocabulary; research D1 states the test spec 002 set and why this passes it |
| II · English codebase, bilingual interface | Eleven keys, both locales. The sheet itself carries no word, only the symbol `mm`, because one file serves both languages (D3) |
| III · Spec-driven, one PR per spec | One branch, one pull request, phases below |
| IV · Tested before merge | Both gates green at every phase; contract C4's nine refusals each get a test |
| V · Secrets never enter the repository | Nothing here touches a credential. FR-012 keeps templates out of the spending ledger |
| VI · Honest and safe instruction | **The spec's centre.** The course states how to check rather than that a sheet is to scale; nothing is withheld until a learner confirms (FR-020); the ink-and-food statement is derived from declared edibility so a new edible decoration cannot acquire a template without it |

No violation. Nothing here needs an amendment.

## Phases

Each leaves both gates green. The order follows two things earlier specs learned the hard way: a
phase that declares what nothing uses yet trips `W-UNUSED-DEFINITION` (spec 006), and a check that
can resolve nothing cannot join `lint` before the thing it checks exists (spec 007).

| # | Story | What lands | Why here |
| --- | --- | --- | --- |
| 1 | — | Baselines. `AssetOrigin` gains `drawn`; origin becomes declared rather than inferred from the ledger; the fifty-four existing entries are declared as the `generated` they already are | Self-contained, touches no new content, and everything after it needs an origin a drawing can honestly have |
| 2 | US1 | `Template` in `core`, the four rules, the four declarations in `src/content`, **the four drawings**, `tests/unit/template-files.test.ts`, and the materials page listing | The definitions and their first use land together, or `W-UNUSED-DEFINITION` fires as it did in spec 006 |
| 3 | US2 | The print stylesheet, the square's page text, the before-and-after wording, printing at true scale | The sheet exists; now it can be printed and checked |
| 4 | US1 | The `template` block: the engine kind, `stepBlocks`, the renderer, and the three order checks that change | Needs phase 2's entity and phase 3's sheet |
| 5 | US3 | The ink-and-food statement, derived from declared edibility | Smallest; touches only the pages that show a sheet |
| 6 | US4 | The download link, pointing at the same file the page prints | Last of the behaviour |
| 7 | US5 + polish | Black-and-white review on a real printer, the manual scenarios, timings, `CLAUDE.md`, the honest table | Everything a person must look at, in one place |

**The surface list** in `tests/unit/player-surface.test.ts` goes from eleven to twelve when
`TemplateSheet` lands in phase 2, and is updated in that phase. Spec 007 settled the convention: the
test exists so somebody looks when the shared surface grows, and looking in the phase that caused it
beats one look at the end.

**Who draws the four**, and what happens if a drawing is not good enough: the implementer draws them
as line art, in millimetre coordinates, and the file test refuses anything whose numbers do not line
up. A drawing that passes every check and still looks wrong is a phase-7 finding, not a phase-2
blocker — it is replaced in place, because nothing in the model depends on what the lines look like.
Three outlines, `fondant-disc`, `porcelain-disc` and `fondant-cut-flower`, and one size guide,
`fondant-shape-set`, carrying a ball, a teardrop, a log, a disc and a cone.

## What the gates will not catch

Longer than any spec here has needed, because nothing in a gate can measure a hundred millimetres of
paper. Research D10 carries the full table; these are the rows that matter most.

| | Why no gate can | Who |
| --- | --- | --- |
| That a printed square is 100 mm | **The point of the feature.** If the build could tell, the learner would not have to | The learner, every time |
| That a drawing is drawn to the size it claims *inside* a correct box | A flower drawn at half scale in a right-sized `viewBox` passes every check here | The person who draws it |
| That two physical sheets measure the same | No gate prints | The maintainer, quickstart §2 |
| That five silhouettes are tellable apart on a draft mono print | jsdom does no printing | The maintainer, quickstart §8 |
| That the Spanish carries the same care as the English | It is prose | The maintainer |
| That a learner will not cut around a size guide anyway | The sentence can be made unwritable; the hand cannot | Nobody. Recorded |
| That the sheet sits after the precaution **in the built bytes** | **Was not covered, and is now.** Breaking `stepBlocks` showed `tests/built/precaution-order.test.ts` does NOT fail when the template moves above the precaution: it asserts precaution-before-instruction, which moving the template does not disturb. Six unit tests caught it; no built test did. `tests/built/template-print.test.ts` now carries that half, and fails on the same break | A gate, since this phase |
| That a sentence was not assembled from two translated strings | **Confirmed by running it.** `scripts/check-no-hardcoded-text.mjs` was given `{labels.beforePrinting} {labels.doNotMeasureOnSheet}` in one paragraph and printed "No hardcoded user-facing text", exit 0. Spec 003's plan recorded that it cannot see this half; spec 007 confirmed it; this is the third confirmation | The maintainer, reading the JSX |

## Artifacts

| File | What |
| --- | --- |
| [research.md](research.md) | D1 to D10, the decisions and what each costs |
| [data-model.md](data-model.md) | the template union, the new origin, the file contract, the layers |
| [contracts/template-sheet.md](contracts/template-sheet.md) | C1 to C7, including the nine refusals |
| [quickstart.md](quickstart.md) | eight scenarios, and what only paper can show |

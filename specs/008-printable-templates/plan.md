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

## Deviations from this plan, and what caused each

Recorded in the style of specs 005 to 007. Seven, and four of them were found by breaking something
or by opening a real browser rather than by reasoning.

| # | The plan said | What happened |
| --- | --- | --- |
| 1 | `templates` becomes a required field of `ContentBundle` | **It already was**, through `Catalogue.templates`, declared by spec 002 with an empty list whose derived `DeclaredTemplateId` was therefore `never`. So this spec extended spec 002's `Template` rather than inventing a parallel one, and the type gained `kind`, `decoration`, `widthMm`, `heightMm` and `figures` while keeping `id`, `name` and `asset` |
| 2 | Drawings live at `public/template/` | `assetFiles` scans only `public/assets/<kind>/`, so a template anywhere else would be invisible to the manifest meant to declare it. Corrected in tasks.md before implementation |
| 3 | `TemplateSheet` takes `Messages` | It had to become a client component, because printing is something only a browser can start, and `Messages` holds functions that cannot cross that boundary — the rule spec 004 settled. Every string now arrives resolved as a `labels` object |
| 4 | `SQUARE_MM` and `SQUARE_INCHES` live in `src/ui` | **The surface test caught it**: exporting them took the shared surface from twelve names to fourteen. They are not components but facts about the template contract, so they moved to `src/core/content/template.ts` beside the contract they describe |
| 5 | `tests/built/precaution-order.test.ts` is this phase's safety check and fails when the block moves above the precaution | **It passes.** It asserts precaution-before-instruction, a relation moving the template does not disturb, and it never could have failed. Six unit tests caught the break; no built test did. FR-024's built half was written in `tests/built/template-print.test.ts`, and the existing test stayed untouched |
| 6 | The print rule hides everything that is not the sheet | **It hid the sheet too.** `body > *:not(.print-root)` named a class nothing carried, so it hid `main`, and every sheet lives inside `main`. Printing would have produced a blank page with every gate green. Found by opening the page in a browser and asking what `.print-root` matched. The rule now uses `:has()` to spare ancestors, and a built test reproduces the failure |
| 7 | The drawing is capped at `max-width: 100%` on screen | At 375 pixels it rendered 343 by 514 instead of keeping its 0.912 ratio: an inline style beats a stylesheet, so the inline `height: 136mm` survived while the width was capped. `height: auto !important`, scoped to `screen`. Also found in the browser |

Two further things the walk through the content exposed rather than the plan predicting them. No
*step* named a template, so the engine's new block kind was unreachable and the built check would
have had nothing to examine; three steps now name their sheet. And the cold porcelain lesson has no
step that uses one, because it makes the paste and ends with wrapping it — so its sheet is listed on
the materials page and shown in no step, which is recorded in the content rather than fixed.

## What was verified by hand, and what it showed

The quickstart's browser scenarios, run against the dev server on 2026-12-30.

| | Result |
| --- | --- |
| §1, materials page and step | The flower outline is listed on the materials page with its kind sentence, both safety sentences, all four scale sentences, the print control and the download link. In the step it sits between the image and the instruction |
| True scale on screen | 468.656 px for 124 mm, which is 3.78 px/mm — exactly 96 dpi. The drawing renders at the millimetres it declares |
| §3, the downloaded file | Carries the 100 × 100 square, the label `100 mm`, `width="124mm" height="136mm" viewBox="0 0 124 136"`, and only `#000` and `none` |
| §4, the size guide | Reads *Apoya cada pieza sobre su contorno hasta que coincida*, names all five silhouettes, and says nothing about cutting |
| §5, ink and food | The three fondant sheets carry both sentences; the cold porcelain sheet carries neither |
| Mobile, 375 px | No horizontal scroll; print control 179 × 46, download link 158 × 44, both above the 44-pixel floor. The squashed drawing was found here and fixed |
| §2, printing at true scale | **Run by the maintainer on 2026-12-30, on both papers, and correct.** This is the one that settles SC-002 and SC-003, and nothing in any gate could have: no part of the build can measure a hundred millimetres of paper, which is the whole reason the square exists |
| §8, monochrome in draft | **Run by the maintainer on 2026-12-30, and correct.** Every line visible and the five silhouettes tellable apart, which settles SC-008 — recorded in the spec from the start as a person's judgement, because legibility on paper is not a property a test can read |
| §7, reading both halves | Every pair carries the same force, and FR-015's trap survives in both — the Spanish *nunca contra nada que esté impreso en la misma hoja* is if anything firmer. **It also found a real defect no gate could**: `SQUARE_INCHES` was a string, so Spanish readers were shown `3.94` where Spanish writes `3,94`. It is now a number, which the i18n layer formats per locale, with a test each way |

All eight scenarios are now run. The two that needed paper were the maintainer's, were reported as
working normally, and are recorded above as their observation rather than as a measurement this
branch took — which is the distinction the honest table exists to keep.

## The eleven success criteria, and what establishes each

T078. Every one is addressed; two rest on the maintainer and say so.

| | Established by |
| --- | --- |
| SC-001 a learner reaches a printed, verified template without leaving the lesson | The sheet is on the materials page and in the step, with the print control, the download link and all four scale sentences beside it. Walked in a browser, §1 |
| SC-002 A4 and US Letter measure the same | **The maintainer, on paper, on both.** `@page` names no paper size, which is what makes it true, and a built test asserts it never will — but only paper settles it |
| SC-003 the square measures 100 mm | **The maintainer, with a ruler.** The file carries `<rect width="100" height="100">` inside a `viewBox` whose units are millimetres, asserted on the bytes of all four files. A test can prove the declaration; it cannot measure the print |
| SC-004 the course never claims a sheet is to scale before the learner has checked | There is no such sentence to find: the four scale sentences warn, instruct and remedy, and `template.checkSquare` is one translatable unit. Read in both languages, §7 |
| SC-005 a template too large is refused, naming the limit | `R-TEMPLATE-TOO-LARGE`, broken on purpose at 200 mm: it named 200, 184, A4, US Letter and *never scaled to fit* |
| SC-006 a template bound to nothing, or carrying a ledger entry, is refused | `R-DANGLING-REF` and `R-TEMPLATE-NOT-DRAWN`, plus the imagery check's two new refusals, each broken and restored |
| SC-007 every edible template warns, and no inedible one does | Derived from the decoration's `edible` flag in `src/app`, never authored. Asserted by name over all four sheets, because deriving the test's expectation from the same flag made it unable to fail |
| SC-008 legible in black and white | **The maintainer, on a monochrome printer in draft.** The files declare only `#000` and `none`, asserted on the bytes; that ink is black is not the same claim as that the lines can be told apart |
| SC-009 every template states its kind, and a size guide invites no cutting | The sentence comes from `kind` out of the catalogue and no field can hold it. Asserted for both kinds in both locales, and confirmed in the browser, §4 |
| SC-010 the sheet appears on the materials page and in the step, after the precaution | Four unit tests and two built ones, the second asserting coverage before order. Confirmed in the browser on the one step that carries both |
| SC-011 both gates green, dependencies unchanged | check 15,174 ms against 14,117; check:built 6,252 ms against 7,318; 690 unit tests and 99 built; 168 modules, no violations; `next`, `react`, `react-dom` |

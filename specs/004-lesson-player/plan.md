# Implementation Plan: Lesson player

**Branch**: `004-lesson-player` · **Date**: 2026-12-26 · **Spec**: [spec.md](spec.md)

**Input**: Feature specification at `specs/004-lesson-player/spec.md`

## Summary

A learner works through a lesson one step per page, each step a pre-rendered address of its own in
both languages. Before the first step they see what to gather. Their place is kept on their device.

The part that matters is where a precaution goes. The UI is never handed a step: it is handed an
ordered list of blocks from the engine, with the precaution before the instruction, and there is no
component that renders an instruction alone. The order is checked in the engine, in the rendered
output, and finally in the built HTML by byte offset, which settles "by every route" without
enumerating routes.

This is also the first feature in which `src/engine` has work, so spec 002's rule that the engine
names no craft stops holding vacuously.

## Technical Context

| Aspect | Value |
| --- | --- |
| Language | TypeScript 7.1.2, strict, `noUncheckedIndexedAccess` |
| New dependencies | **None.** Plain CSS and CSS Modules are built in; Screen Wake Lock is the platform |
| Routing | `/{locale}/lesson/{lessonId}/step/{position}`, enumerated by `generateStaticParams` |
| Styling | First styling in the repository: one global stylesheet, CSS Modules per component |
| Testing | Vitest, plus `tests/built` over `out/` for the ordering and page-count assertions |
| Learner state | The device, one key per lesson, no account |
| Performance goal | Both gates stay inside spec 001's 120 s |

No unknowns remain. All seven questions the specification deferred are settled in
[research.md](research.md).

## Constitution Check

| Principle | Status | How |
| --- | --- | --- |
| I · Content-Engine Separation | **Pass, and no longer vacuously** | The engine gets every pure question about position and order and names no craft; the test that says so now scans real code and fails if the engine is emptied |
| II · English Codebase, Bilingual Interface | Pass | Every player string is a message key; every content string is read in the page's locale; each step page exists in both |
| III · Spec-Driven Delivery, One PR per Spec | Pass | One branch, one pull request, reviewed before spec 005 begins |
| IV · Tested Before Merge | Pass | Ordering in three places, page count against a formula, progress, materials, and the honest limits of the touch-target check |
| V · Secrets Never Enter the Repository | Pass | Nothing here touches credentials |
| VI · Honest and Safe Instruction | **Pass, and this is the specification that places it** | A precaution is before its instruction by construction, in full, never behind an action; hazards are words, not only an icon; a tip cannot occupy a precaution's place; what a lesson produces states whether it may be eaten |

### What the Constitution Check found

Principle VI says the precaution must come *before* the step. Specs 002 and 003 satisfied it as data:
a hazardous step cannot omit its precaution, and cannot carry it in one language only. Neither put it
on a screen. Placement is the whole of the obligation and this is the first feature that can get it
wrong, which is why the ordering decision was moved out of the component and into a pure function
with its own tests.

Principle I has been true and untested. The engine was a seven-line stub, so the craft-free check
scanned an empty directory and passed. From this feature the rule is load-bearing, and the check
gains a guard so that emptying the engine fails rather than passes.

### Deviations

| Deviation | Why | Expires |
| --- | --- | --- |
| SC-004's touch size is not measured by any gate (confirmed in implementation, T067) | jsdom does no layout, so a test claiming to measure it would assert nothing. The gates check the class and the stylesheet rule; the quickstart carries a manual check at 375 pixels | When a real browser runs in CI, if one ever does. Not planned |

## Project Structure

### Documentation (this feature)

```text
specs/004-lesson-player/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── checklists/
│   └── requirements.md
└── contracts/
    ├── player.md
    └── addresses.md
```

### Source code

```text
src/
├── core/content/step.ts        # image gains required alternative text
├── core/validation/rules/      # R-EMPTY-TEXT and R-EMPTY-ASSET reach the new field
├── engine/                     # no longer a stub: outlines, positions, blocks, completion
├── content/                    # one step gains an image, pointing at the placeholder
├── ui/
│   ├── StepView               # loops over blocks; renders no block kind specially placed
│   ├── MaterialsView
│   ├── StepNavigation
│   ├── KeepAwakeToggle
│   ├── lesson-progress.ts     # beside locale-choice.ts, same pattern
│   └── player.css             # the minimum touch size, declared once
└── app/(localised)/[locale]/
    ├── page.tsx               # now lists every lesson by name
    └── lesson/[lessonId]/
        ├── page.tsx           # materials
        └── step/[position]/
            └── page.tsx

public/
└── placeholder-step.svg        # a committed test fixture, not generated imagery

tests/
├── built/built-pages.test.ts   # page count formula, and precaution-before-instruction by offset
└── unit/, integration/
```

## What this does to earlier specs' work

| What | Extent |
| --- | --- |
| `src/core/content/step.ts` | `image?: string` becomes `image?: StepImage` with required localised `alt` |
| `R-EMPTY-TEXT`, `R-EMPTY-ASSET` | Each reaches one more field, in rules that already do this work for a neighbour |
| `src/content/course.ts`, `tests/fixtures/sample-course.ts` | One step each gains an image. No existing field changes |
| `tests/unit/engine-craft-free.test.ts` | Gains a guard so an empty engine fails |
| `src/app/(localised)/[locale]/page.tsx` | Lists lessons instead of counting them |
| `tests/built/built-pages.test.ts` | Gains the page-count formula and the ordering assertion |

Untouched: the i18n layer, the resolver and its single-catalogue guarantee, the catalogues, the
validator's entry point and guard, the diagnostic format, the taxonomies, the other rules, the
authoring types, the switcher, and the layer rules R1 to R6.

## Complexity Tracking

| Item | Simpler alternative rejected | Why |
| --- | --- | --- |
| Blocks from the engine instead of a step handed to a component | Render the step and test the order | Research D2. The convention this exists to avoid: a component that receives `precaution` and `instruction` separately is a component that can arrange them, and principle VI is the one rule where "we checked afterwards" is not good enough |
| `StepImage` with required `alt` | A parallel `imageAlt?` field | The two would drift, and an image without alternative text would stay representable |
| Addresses without the unit | `/{locale}/{unitId}/{lessonId}/{position}` | A lesson identifier is already unique; embedding the unit breaks every bookmark the day spec 006 reorganises the curriculum |
| One storage key per lesson | One record of all lessons | A single record invites a read-modify-write race between two open lessons |
| Plain CSS and CSS Modules | Tailwind, or any CSS-in-JS | A dependency, and in the second case a runtime shipped to a static site, for four pages |
| Screen Wake Lock | A looping silent video | The old trick works and is a hack: it spends battery, cannot be feature-detected honestly, and needs explaining forever |

## Measurements

| When | `npm run check` | `npm run check:built` |
| --- | --- | --- |
| Baseline, before this feature (T001) | 6503 ms | 3811 ms |
| After this feature (T074) | 8852 ms | 3928 ms |
| After this feature | — | — |

Filled in during implementation. Spec 001's SC-003 allows 120 s; spec 003 left the two gates at about
10.3 s together.

## Post-design Constitution Check

Unchanged, with one deviation recorded above and nowhere else: the touch-target minimum is checked
rather than measured, and the plan says so in three places rather than implying CI proves it. No
dependency, no credential, no runtime, and the engine still names no craft — now for the first time
with something in it to check.

## What implementation changed about this plan

Three things, each recorded where it belongs and repeated here so a reviewer sees them together.

1. **FR-020's mechanism.** The plan assumed a live region. Each step is its own page, so navigation
   is a document change and a live region would have announced nothing. The position is carried in
   the document title by `generateMetadata`, which is what a screen reader reads on arrival.
2. **FR-014 offers rather than redirects.** A materials page that sent a returning learner straight
   to their remembered step would make FR-013 impossible, since returning to the materials is the
   action FR-013 exists to protect. `openingView` now decides which control the materials page
   offers, not where the browser goes.
3. **Client components take plain values.** A `Messages` object holds functions and cannot cross
   into a client component; the build says so. `ResumeLink` and `KeepAwakeToggle` take resolved
   strings and a list of addresses built by `src/app`, which is also where research D1 put
   address-building. `LanguageSwitcher` had taken plain strings since spec 003 for this reason.

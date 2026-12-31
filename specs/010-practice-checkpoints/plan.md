# Implementation Plan: Practice checkpoints

**Branch**: `010-practice-checkpoints` | **Date**: 2026-12-30 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification at `specs/010-practice-checkpoints/spec.md`

## Summary

Every lesson gains a checkpoint at an address of its own: one to three short questions, each naming
the step it checks, each option carrying the reason it is what it is, and exactly one option named as
the answer. What a learner answers correctly is remembered on their own device in a record of its
own; a wrong answer is remembered nowhere. Without scripts the whole check is readable and nothing
on the page is a control that cannot work. Twelve new photographs, six matched pairs, $0.12 — a
budget that needs no edit because it was already right.

## Technical Context

**Language/Version**: TypeScript 7 strict with `noUncheckedIndexedAccess`, Node 22.23.1
**Primary Dependencies**: Next.js 16.5.3 with `output: 'export'`, React 19.3.1. **No new dependency.**
**Storage**: the browser's own `localStorage`, under a key named for its own shape. Nothing server-side.
**Testing**: Vitest with jsdom 31; built-output tests over `out/`
**Target Platform**: a fully pre-rendered static site, no server at runtime
**Project Type**: web, single application
**Performance Goals**: the gates. Baselines measured on this branch at 5a07ea2: `npm run check`
**16,468 ms**, exit 0, 758 unit tests, 182 modules and 654 dependencies cruised with no violations;
`npm run check:built` **6,494 ms**, exit 0, 117 built tests.
**Constraints**: every user-facing string through the i18n layer with a required half per locale; no
sentence assembled from two translated strings; `src/ui` may not import `src/content`; spec 007's
progress record keeps its key, its shape and its content; image generation is authoring and never a
product feature; nothing scores, ranks or compares a learner.
**Scale/Scope**: 6 lessons, 48 steps, 6 checkpoints, 6 to 18 questions, 12 new photographs. The
course goes from 64 assets to 76 and from 73 message keys to about 84.

## Constitution Check

| Principle | How this feature satisfies it |
| --- | --- |
| **I. Content-engine separation** | A question is content. The engine orders a question's parts and resolves which option is the answer; it never knows what fondant is. The record's type and its merge are pure functions in the engine; the storage that holds it is in `src/ui`, where the browser is. |
| **II. English codebase, bilingual interface** | Prompts, option labels, reasons and picture alternative texts are `LocalisedText` with a required half per locale. About eleven new message keys, both catalogues, each a whole sentence. `storage.cannotSave` is **reused** for a browser that cannot save, and every safety caution is reused word for word. |
| **III. One spec, one branch, one pull request** | Seven phases, one branch, one pull request, reviewed before spec 011 begins. |
| **IV. Tested before merge** | Both gates green at every phase boundary. Five new validation rules, each broken on purpose and the failure recorded. The no-chooser assertion proven load-bearing the way spec 009's was. |
| **V. Secrets never enter the repository** | The credential is read by `tools/imagery` through Node's own `--env-file` and is never seen, printed, logged or committed. `check-no-secrets.mjs` runs after every build. |
| **VI. Honest and safe instruction** | No score, no count, no percentage, no mark, no streak, no time, no pass, no fail, no comparison between learners, and no limit on changing an answer. A wrong answer is stored nowhere, so the record is structurally incapable of describing how somebody failed. Every safety caution is the one the course already states. |

**Result**: pass, before and after design. One thing is recorded under Complexity Tracking rather
than waved through.

## Project Structure

### Documentation (this feature)

```text
specs/010-practice-checkpoints/
├── spec.md
├── plan.md                      # this file
├── research.md                  # D1 to D11
├── data-model.md                # the entities and their constraint table
├── contracts/
│   └── checkpoints.md           # C1 to C7, with the refusals
├── quickstart.md                # the scenarios a person runs by hand
├── faults.md                    # phase 6: which fault each comparison shows, chosen by the maintainer
├── prompts.md                   # phase 6: the twelve prompts, written after the choice
└── checklists/requirements.md
```

### Source Code (repository root)

```text
src/core/content/checkpoint.ts          # NEW: Checkpoint, the question union, the option
src/core/content/lesson.ts              # CHANGED: checkpoint, required
src/core/content/index.ts               # CHANGED: exports the new types
src/core/validation/rules/checkpoints.ts # NEW: five rules, then six
src/core/validation/rules/assets.ts     # CHANGED: a loop for comparison pictures (the third time)
src/core/validation/rules/structure.ts  # CHANGED: a loop for the new texts (the third time)
src/core/validation/rules/index.ts      # CHANGED: registers the new rules
src/core/i18n/keys.ts                   # CHANGED: about eleven keys

src/engine/checkpoints.ts               # NEW: the record type, its merge, and ordered questions
src/engine/index.ts                     # CHANGED: exports them

src/content/course/*.ts                 # CHANGED: six checkpoints
src/content/messages/en.ts, es.ts       # CHANGED: the new keys
src/content/assets.ts                   # REGENERATED: 64 assets to 76

src/ui/CheckpointView.tsx               # NEW: the only new component
src/ui/checkpoint.module.css            # NEW
src/ui/checkpoint-answers.ts            # NEW: the record's storage
src/ui/lesson-progress.ts               # CHANGED: one import and one line in clearAllProgress
src/ui/index.ts                         # CHANGED: exports CheckpointView

src/app/(localised)/[locale]/lesson/[lessonId]/checkpoint/page.tsx  # NEW
src/app/checkpoints.ts                  # NEW: resolves questions into plain values
src/app/addresses.ts                    # CHANGED: checkpointAddress

tests/fixtures/sample-course.ts         # CHANGED: the fixture gains checkpoints
tests/types/unrepresentable.ts          # CHANGED: what cannot be written down
tests/unit/checkpoint-answers.test.ts   # NEW
tests/unit/checkpoint-questions.test.ts # NEW
tests/unit/checkpoint-view.test.tsx     # NEW
tests/unit/checkpoint-rules.test.ts     # NEW
tests/unit/checkpoint-pictures.test.ts  # NEW
tests/unit/player-surface.test.ts       # CHANGED: seventeen names to eighteen
tests/built/checkpoint-pages.test.ts    # NEW
```

**Untouched, and checked at each phase boundary**: the i18n resolver and its no-fallback test, the
engine's blocks, outline and position modules, the player's navigation, spec 007's progress record
and `tests/unit/progress-store.test.ts`, the validator's entry point, rules R1 to R8, the imagery
pipeline's spending controls, spec 008's printable sheets, and the `overrides` block from PR #11.

## Phases

Each phase leaves both gates green and is one commit. **The money has exactly one stopping point,
at the end of phase 5.**

### Phase 1 — The model, and what cannot be written down

`src/core/content/checkpoint.ts`; `Lesson.checkpoint`, **required**; the fixture gains checkpoints;
`tests/types/unrepresentable.ts` gains its assertions.

**The six real checkpoints are written in this phase, with their text questions only.** A required
field with no content behind it is a red branch, and spec 006 learned that a phase declaring what
nothing uses trips a usage rule. The comparison question each checkpoint needs arrives in phase 6,
with the pictures, and the rule that requires it arrives with it — spec 007 learned that a check
which cannot resolve anything yet cannot join lint before the thing it checks exists.

**No new field is optional**, so `specs/002-content-model/data-model.md` needs no row and
`tests/unit/optional-fields-documented.test.ts` must pass untouched with an empty diff. If it fails,
something was declared optional and the data model was contradicted.

### Phase 2 — The rules, and the two that have been short twice

Five rules in a new `src/core/validation/rules/checkpoints.ts`, and a new loop in each of
`assetsExist` and `nonEmptyText`. Each rule is broken on purpose, the failure observed, the gate
confirmed to be the one named, and what it printed recorded.

### Phase 3 — The record, and the one line outside this feature

`src/engine/checkpoints.ts` for the record's type and its union merge, which are pure and need no
browser; `src/ui/checkpoint-answers.ts` for the storage; **one import and one line in
`clearAllProgress`**. `tests/unit/progress-store.test.ts` is run before the phase and after it and
must pass untouched with an empty diff.

### Phase 4 — The engine, the address and the interface

`checkpointQuestions`, `src/app/checkpoints.ts`, `checkpointAddress`, the route, the links from the
lesson and from the last step, the message keys, `CheckpointView`, and the surface list from
seventeen names to eighteen. The built test asserts what the bytes must and must not contain, and is
proven load-bearing by rendering the chooser the ordinary way.

### Phase 5 — The choice, the cost, and the stop

The shortlist of candidate faults is already in the specification, one row per lesson. This phase
puts it in front of the maintainer with the cost — **twelve pictures, $0.12** — and **ends the
turn**. Nothing is generated, no prompt is written and no run is prepared until the answer arrives.
The cost does not depend on which fault is chosen: it is twelve pictures whatever they show.

### Phase 6 — The twelve pictures and the comparisons

`faults.md` records the choice; `prompts.md` is written from it; the pictures are generated;
`imagery:check -- --write` regenerates the manifest to 76 assets; one comparison question joins each
checkpoint; `R-CHECKPOINT-NO-COMPARISON` joins the rules now that it has something to resolve.

**If a picture is not good enough**: delete the file, regenerate in place, and say plainly that the
regeneration is a further charge against a budget declared for twelve. Spec 005's FR-023 makes a
ledger entry whose image is gone a report rather than a failure, which is what keeps deleting a wrong
picture cheap.

### Phase 7 — Polish

A **Practice checkpoints** section in `CLAUDE.md`; every deviation recorded here; both gates measured
against the baselines; the quickstart scenarios run by hand, including with scripts disabled; and the
two judgements only a person can make.

## What the gates will not catch

The honest table FR-040 and FR-041 require. Each row says who checks the remainder and how.

| Claim | What the build establishes | What it cannot | Who checks it |
| --- | --- | --- | --- |
| A comparison's two pictures show the fault they claim | Both resolve to declared assets with a stated origin, both have alternative text in both locales, and the pair shares an aspect ratio | That either picture shows the fault, or that the two are a matched pair rather than two unrelated photographs | The maintainer, by eye, against `faults.md` |
| A question is a fair check of its step | That the step position exists in that lesson | That the question tests what the step taught, or that a learner who answers it understood anything | The maintainer |
| A reason explains rather than asserts | That it exists and is non-blank in both locales | Whether *because the paste was too dry* is a reason or a restatement | The maintainer, reading them |
| The Spanish carries the same force as the English | That both halves exist and neither is blank | That they say the same thing with the same care | The maintainer, reading both |
| Nothing is a judgement (FR-019) | That the stored record holds no count and no chosen option; that no new message key's value contains a digit | That a future wording does not imply a verdict. *You got most of these* contains no digit and no count | The maintainer, at review |
| `storage()` behaves the same in both modules | A parity test: both return nothing rather than throwing when `localStorage` throws on the property itself | That a future fix to one is applied to the other | The parity test is the whole of it, and it is named in Complexity Tracking as the cost of the duplication |
| The roadmap's Total row | Nothing. `check-imagery-budgets.mjs` matches three-digit rows only, so a stale total is invisible to it | Whether 140 and $1.40 still add up | Nothing in this specification changes the budget, so the row is untouched. Arithmetic in research D10 |
| A learner reads the answer before answering | Nothing, and nothing should | Whether somebody tested themselves honestly | Nobody. FR-034 accepts it: hiding the answer would be theatre, since the reasons are in the page the browser was sent either way |

Spec 009 found two of its nine rows by running a check rather than by reasoning about it. If another
turns up here in the same way, it is recorded the same way.

## Complexity Tracking

Three things are worth naming rather than leaving for review to find.

| Decision | Why it is more than the minimum | Why the minimum was rejected |
| --- | --- | --- |
| `src/ui/checkpoint-answers.ts` keeps its own copy of `storage()` | Four lines duplicated from `src/ui/lesson-progress.ts`, and a second place where one browser quirk is known | Sharing it means either exporting a private helper, which widens spec 007's surface for this feature's convenience, or moving it to a third module, which is a second change to a file this specification must not rewrite. Both are worse than four lines once `clearAllProgress` imports the clearer: that import makes `lesson-progress → checkpoint-answers` the only direction available, and importing back would be a cycle the dependency gate refuses. A parity test pins the duplicate (research D2) |
| A ninth file of validation rules, for five rules then six | The rules directory grows from eight files to nine | Folding them into `references.ts` would put refusals about three different things in one file, and somebody asking why a checkpoint was refused would read a file about dangling references. The rules are all about one new entity |
| `CheckpointView` holds the questions, the chooser, the disclosure, the feedback and the remembered mark | It does more than any single component in `src/ui` except `DesignLibrary` | Splitting the chooser out would put FR-033's rule — that no chooser reaches the built bytes — in two places, and one would eventually render the ordinary way. Lifting the reading into `src/app` is impossible: spec 009 proved by building it that a derivation there runs before any learner exists |


## Deviations found during implementation

Twelve. Four were found by breaking a check, three by running the quickstart, and one by the type
gate itself.

| # | What the plan said | What happened | Where it is recorded |
| --- | --- | --- | --- |
| 1 | The five unrepresentable states are asserted with `@ts-expect-error` | Two of the five directives were **misplaced**: TypeScript reports a tuple-length error on the `options:` line, not on the `export const`, so both came back as `TS2578: Unused '@ts-expect-error' directive`. The mechanism spec 002 described fired for *placement* for the first time | `tests/types/unrepresentable.ts` |
| 2 | `R-CHECKPOINT-TOO-LONG` refuses more than three | The first attempt to break it added one question to a two-question checkpoint, making **three**, and nothing fired — correctly. Taken for a failure of the rule, the obvious fix would have been a limit of two. Both halves are now pinned: four refused, three accepted | `tests/unit/checkpoint-rules.test.ts` |
| 3 | T052 breaks the count guard while the order assertions still pass | Five of seven did. The sixth, *keeps the questions in declared order*, failed too, because comparing a full list of identifiers is itself partly a count. The clean separation the task described is not exact | commit message, phase 4 |
| 4 | T073's failure names `<input` | It names **`<button`**: the chooser is a button, not a radio input. The assertion covers `<input`, `<button` and `disabled`, so it would have caught either | `tests/built/checkpoint-pages.test.ts` |
| 5 | The built test finds the checkpoint's region by its class | Next.js **hashes CSS-module names**; the built page carries `Koo-BG_checkpoint`. The first version found nothing — and the guard failed by name rather than letting the absence assertions examine an empty string | `checkpointRegion` in the same file |
| 6 | Nothing outside this feature's files changes but one line in `clearAllProgress` | Spec 004's **page-count formula** also had to change, because every lesson gained a page. It stayed a formula: `2 × (1 + 2 × lessons + steps)` | `tests/built/built-pages.test.ts` |
| 7 | The fixture gains a checkpoint | It also had to gain a **second manifest entry** for its comparison, and putting that entry first silently renumbered the manifest — `R-TEMPLATE-NOT-DRAWN`'s test addresses assets by index. The entry now goes last and says why | `tests/fixtures/sample-course.ts` |
| 8 | FR-021a reuses the sentence the course already has for a browser that cannot save | **The sentence could never appear on a checkpoint page.** `StorageNotice` reads `progressWriteFailed()`, a module variable set only by spec 007's own writes, and every page here is a whole load; nothing on a checkpoint calls them. Found by the quickstart with every gate green. `CheckpointView` now reads `canStore()` and renders the same sentence itself | `src/ui/CheckpointView.tsx`, `tests/unit/checkpoint-view.test.tsx` |
| 9 | FR-022 forbids re-wording a safety caution | **No question names a hazardous step**, so the content half of FR-022 examines nothing. Written as a count that fails the day one does | `tests/unit/checkpoint-questions.test.ts` |
| 10 | The twelve faults are chosen from the shortlist | **Every candidate overlaps a text question already written**, because both came from the same source. In two lessons the overlap is total. The maintainer was told before choosing and chose the recommendations as they stood | `faults.md` |
| 11 | The comparison picture loop in `assetsExist` is the rule's third growth | True, and for two phases it **examined nothing**, which the comment says plainly so that a green gate in between is not mistaken for evidence. The same for one of `emptyText`'s four new sites | `assets.ts`, `structure.ts` |
| 12 | `checkpointQuestions` maps each question's options | Narrowing inside the mapping does not work: the options are taken from the question before the question is narrowed, so each one is the union and has no picture to read. Split into two loops on `kind` | `src/engine/checkpoints.ts` |


## What the gates cost, measured

| Gate | Before (branch start) | After | Change |
| --- | --- | --- | --- |
| `npm run check` | 16,468 ms, 758 tests, 182 modules, 654 dependencies | **18,261 ms, 872 tests, 198 modules, 728 dependencies** | +1,793 ms, +114 tests |
| `npm run check:built` | 6,494 ms, 117 tests | **7,257 ms, 154 tests** | +763 ms, +37 tests |

Both exit 0. Sixteen new modules and seventy-four new dependency edges, all within the layer rules:
`depcruise` reports no violation over 198 modules.

`package.json` is untouched on this branch. `dependencies` is still exactly
`{"next":"16.5.3","react":"19.3.1","react-dom":"19.3.1"}` and the `overrides` block from PR #11 is
unchanged.

## What the walkthrough showed

Run by hand against `npm run dev`, in a real browser. §8 and §9 are the maintainer's and are not
recorded here.

- **§1** — `/en/lesson/fondant-conditioning/checkpoint` renders **three questions**, eight option
  controls, **three disclosures** and **two pictures**, the comparison's halves served from
  `/assets/photograph/checkpoint-fondant-dry.webp` and `…-ready.webp`. Every lesson has one.
- **§2** — A wrong choice gave its own reason *and* the answer's: *This course would choose a
  different one. The surface smooths over long before the inside gives way… The one it would choose:
  Press a thumb in… It is a test you can feel…* Four changes of mind left **one** feedback region and
  **no digit anywhere in it**.
- **§3** — The built bytes carry every prompt, label, reason and a `<details>` per question, and the
  checkpoint's region carries no `<input`, no `<button` and nothing `disabled`. Asserted over
  `out/` in both locales, and proven load-bearing by rendering the chooser the ordinary way.
- **§4** — No address moved. Forty-eight step pages per locale, unchanged, and no path puts
  `checkpoint` inside a `step` segment.
- **§5** — After answering one question wrongly and then correctly, the stored record was
  `{"lessons":{"fondant-conditioning":["ready-to-roll"]}}` — **the wrong answer is nowhere**, and
  there is no date, no count, no score and no chosen option. `crafts-course.progress.v2` was never
  created. On reload, exactly **one** mark, on the question that was answered correctly. **The
  two-tab case**: with the other tab holding `how-much-cornstarch` and this one answering
  `which-is-ready`, the record became
  `{"lessons":{"fondant-conditioning":["how-much-cornstarch","which-is-ready"]}}` — neither lost.
- **§6** — *Clear all progress* → *Yes, clear it* through the real controls left
  `crafts-course.locale` alone and removed **both** `crafts-course.checkpoints.v1` and
  `crafts-course.progress.v2`; only the locale key remained.
- **§7** — **This is the scenario that found a defect.** With storage blocked, nothing said so: the
  page renders `StorageNotice`, which reads a flag only spec 007's own writes set, and nothing on a
  checkpoint page sets it. Every gate was green. `CheckpointView` now reads `canStore()` and renders
  `storage.cannotSave` itself, and `tests/unit/checkpoint-view.test.tsx` fails when that line is
  reverted.


## The eighteen success criteria, and where each was settled

| # | Settled by | Evidence |
| --- | --- | --- |
| SC-001 | The type, and `R-CHECKPOINT-TOO-LONG` | `Lesson.checkpoint` is required and `questions` is a non-empty tuple; four questions refused, three accepted |
| SC-002 | `R-QUESTION-STEP-UNKNOWN`, `R-ANSWER-NOT-AN-OPTION` | Both broken against the real content; messages recorded in the phase 2 commit |
| SC-003 | The type, and `R-EMPTY-TEXT` | `reason` is required on every option; a blank Spanish half fires per locale, naming the field |
| SC-004 | `tests/unit/checkpoint-view.test.tsx`, and §2 by hand | A wrong choice shows its own reason **and** the answer's, confirmed in the browser |
| SC-005 | `tests/unit/checkpoint-questions.test.ts`, §2 by hand | No new key's value contains a digit; four changes of mind left one feedback region with no digit in it. **What it cannot see** is a wording that implies a verdict without arithmetic — T106, the maintainer's |
| SC-006 | `tests/built/checkpoint-pages.test.ts` | A `<details>` per question, every prompt, label and reason in the built bytes of both locales |
| SC-007 | `tests/unit/checkpoint-gating.test.ts`, built page counts | Nothing is gated; forty-eight step pages per locale, unchanged |
| SC-008 | The route, and the built test's path assertions | Pre-rendered per locale per lesson; no `checkpoint` inside a `step` segment |
| SC-009 | `tests/unit/progress-store.test.ts`, untouched | 49 tests pass with an empty diff after every phase |
| SC-009a | `tests/unit/checkpoint-view.test.tsx`, §5 by hand | One mark after a reload, on the question answered correctly, and none on the one answered wrongly |
| SC-009b | `tests/unit/checkpoint-answers.test.ts`, §5 by hand | The stored bytes were `{"lessons":{"fondant-conditioning":["ready-to-roll"]}}` |
| SC-009c | `tests/unit/checkpoint-answers.test.ts`, §5 by hand | Two tabs' answers merged to `["how-much-cornstarch","which-is-ready"]` |
| SC-009d | `tests/unit/checkpoint-answers.test.ts`, §6 by hand | Both keys gone through the real controls, locale untouched |
| SC-010 | `tests/types/unrepresentable.ts` | Five `@ts-expect-error` assertions; two of them caught a misplacement on the way in |
| SC-011 | `src/core/validation/rules/checkpoints.ts` | Five rules, each broken on purpose, each naming the lesson, the question and the value |
| SC-012 | The ledger and `imagery:check` | Twelve `delivered` entries, $0.12 incurred against $0.12 quoted, no budget file edited |
| SC-013 | **A person.** Approved by the maintainer on 2026-12-31 | No gate can do it; the aspect-ratio assertion says so in its own words |
| SC-014 | Measured above | Both gates exit 0; `package.json` untouched |

Two remain the maintainer's and are not claimed here: **SC-005's wording half** and **SC-013's
framing half**, which are T106 and T105 of the task list. T105 was answered on 2026-12-31; T106 is
the review of this pull request.

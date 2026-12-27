# Tasks: Lesson player

**Input**: Design documents from `specs/004-lesson-player/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md),
[data-model.md](data-model.md), [contracts/](contracts/)

**Tests**: Required. Constitution principle IV makes them a merge condition, and user story 2 is a
safety guarantee rather than a screen: a guarantee with no test that can fail is a claim.

**Organization**: Grouped by user story. The two built-output concerns are deliberately in separate
files so that no two phases edit one file.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task serves
- Every task names its file path

---

## Phase 1: Setup

- [X] T001 Run `npm run check` and `npm run check:built` on branch `004-lesson-player` before any
      change and record both baselines in the Measurements table of `specs/004-lesson-player/plan.md`
- [X] T002 [P] Add `public/placeholder-step.svg`, a plain shape with no text, as the asset the image
      slot points at. It is a committed test fixture and not generated imagery: this spec's image
      budget is zero and nothing here calls a generation API
- [X] T003 [P] Confirm no dependency is needed for styling or for the wake lock, and note in
      `docs/DEVELOPMENT.md` that CSS Modules and the Screen Wake Lock API are built in. If any task
      below appears to need a package, stop and report it rather than installing it

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: The model change, the engine, and the first styling in the repository.

**⚠️ CRITICAL**: No user story can begin until this phase is complete and both gates are green.

### The model change

- [X] T004 Define `StepImage` in `src/core/content/step.ts` with required `asset` (identifier of the
      asset, as `Step.image` carried before) and required `alt` (`LocalisedText`, what the image
      shows in both languages), and change `Step.image` from `string` to `StepImage`, keeping it
      optional: a step may have no image
- [X] T005 Extend `R-EMPTY-TEXT` in `src/core/validation/rules/structure.ts` to check a step image's
      `alt` per locale, naming the locale, exactly as it already does every other localised field
- [X] T006 Extend `R-EMPTY-ASSET` in `src/core/validation/rules/structure.ts` to check a step image's
      `asset`, as it already does a template's
- [X] T007 [P] Add an assertion to `tests/types/unrepresentable.ts` that a step image without `alt`
      does not compile, with the `@ts-expect-error` directive on the property rather than the
      declaration: TypeScript reports a missing property at the object literal and a mistyped one at
      the property, which spec 003 learned the hard way
- [X] T008 Add an image to one step of `src/content/course.ts`, pointing at
      `public/placeholder-step.svg`, with `alt` in both locales, so the slot is exercised rather than
      only typed
- [X] T009 [P] Add an image to one step of `tests/fixtures/sample-course.ts` on the same terms

### The engine

- [X] T010 Implement `lessonOutlines(course)` in `src/engine/outline.ts` returning every lesson in
      course order with its `lessonId`, `unitId` and `stepCount`, per data-model.md
- [X] T011 [P] Implement `findLesson(course, lessonId)` in `src/engine/outline.ts` returning the
      lesson or nothing
- [X] T012 Implement `stepPosition(lesson, position)` in `src/engine/position.ts` returning
      `position`, `total`, `previous` and `next`, where `previous` and `next` are **absent rather
      than clamped** at the ends, so the UI can omit a control instead of rendering a dead one
      (FR-003)
- [X] T013 Implement `stepBlocks(step)` in `src/engine/blocks.ts` returning the ordered blocks
      `hazards`, `precaution`, `image`, `instruction`, `tip`, omitting those the step does not carry.
      This function is where constitution principle VI enters the interface: the order lives here and
      nowhere else (research D2)
- [X] T014 [P] Implement `isComplete(position, total)` in `src/engine/position.ts`, the one
      definition of reaching the end, which FR-015 and FR-016 both read
- [X] T015 Implement `openingView(progress, total)` in `src/engine/position.ts` returning the
      materials when there is no progress or the end was reached, and the remembered step otherwise,
      per the table in data-model.md (FR-014, FR-015, FR-016)
- [X] T016 Export the engine surface from `src/engine/index.ts` per contract C1, importing nothing
      but `core` and nothing that renders
- [X] T017 [P] Write `tests/unit/step-blocks.test.ts` asserting a precaution precedes an instruction,
      hazards precede the precaution, a tip follows the instruction and is never of kind
      `precaution`, and that a step carrying none of them yields only an instruction
- [X] T018 [P] Write `tests/unit/step-position.test.ts` asserting no `previous` on the first step, no
      `next` on the last, a single-step lesson having neither, and `total` matching the lesson
- [X] T019 [P] Write `tests/unit/opening-view.test.ts` covering all three rows of data-model.md's
      table, including that a finished lesson opens at the materials rather than the last step

### Making the craft-free test able to fail

- [X] T020 Add a guard to `tests/unit/engine-craft-free.test.ts` asserting that `src/engine` exports
      the functions contract C1 names and that there is a meaningful amount of source to scan. The
      test has passed for three specs by scanning an empty directory; without this it would go back
      to passing vacuously the day somebody empties the engine
- [X] T021 Prove the guard: empty `src/engine`, confirm `npm run test -- engine-craft-free` **fails**,
      then restore it

### The first styling in this repository

- [X] T022 Create `src/app/global.css` with a reset and the custom properties, including the minimum
      touch size declared once so the number in FR-004 exists in exactly one place, and import it
      from both root layouts
- [X] T023 Create `src/ui/player.module.css` with the shared class every interactive control carries,
      setting `min-width` and `min-height` to the declared minimum (FR-004)
- [X] T024 Run `npm run check` and confirm all four gates pass before any user story begins

**Checkpoint**: The model carries alternative text, the engine answers every question about order and
position, and the craft-free rule is load-bearing.

---

## Phase 3: User Story 1 - A learner follows a lesson step by step with busy hands (Priority: P1) 🎯 MVP

**Goal**: One step per page, reachable, navigable, announced.

**Independent Test**: Work through the sample lesson from first step to last with one finger on a
375-pixel screen, without zooming.

- [X] T025 [US1] Create `src/app/(localised)/[locale]/lesson/[lessonId]/step/[position]/page.tsx`
      rendering one step, with `generateStaticParams` enumerating every `(lessonId, position)` pair
      from the content and `dynamicParams` false, per contracts/addresses.md
- [X] T026 [US1] Create `src/ui/StepView.tsx`, which receives the ordered blocks and **loops** over
      them, rendering each by kind. It must not receive a step, and must export no component that
      renders an instruction alone (contract C2)
- [X] T027 [P] [US1] Render the image block in `src/ui/StepView.tsx` with its `alt` read in the
      page's locale, and render nothing at all when the step has no image, so no gap is left where
      one would be (FR-021)
- [X] T028 [US1] Create `src/ui/StepNavigation.tsx` showing which step this is out of how many, with
      next and previous controls, each carrying the shared touch class, and **no control rendered**
      where `stepPosition` gave no `previous` or `next` (FR-002, FR-003)
- [X] T029 [US1] Announce the step and its position on change in `src/ui/StepView.tsx` through a live
      region, so a screen reader is told where the learner now is (FR-020)
- [X] T030 [US1] Show what the lesson produces, including whether it may be eaten, on the last step
      in `src/ui/StepView.tsx`, reading `edibilityKey` from `src/core/content/labels.ts` (FR-011)
- [X] T031 [US1] List every lesson by name, linked, in
      `src/app/(localised)/[locale]/page.tsx`, replacing the unit and lesson counts. A player nothing
      links to is a player a learner never finds (FR-025)
- [X] T032 [P] [US1] Add the message keys this story needs to `src/core/i18n/keys.ts` and both
      catalogues, each a whole sentence: step position, next, previous, and the heading for what the
      lesson produces
- [X] T033 [P] [US1] Write `tests/unit/step-view.test.tsx` asserting the rendered order matches the
      block order, that a step with no image renders no image element, and that the live region
      carries the new position
- [X] T034 [P] [US1] Write `tests/unit/step-navigation.test.tsx` asserting no previous control on the
      first step, no next control on the last, and the position text on both
- [X] T035 [US1] Write `tests/integration/lesson-pages.test.tsx` asserting a step page renders in both
      locales with content text in the page's locale and interface text from that catalogue
- [X] T036 [US1] Assert in `tests/integration/lesson-pages.test.tsx` that the course page links every
      lesson by its name in the page's locale

**Checkpoint**: A learner can reach a lesson and work through it.

---

## Phase 4: User Story 2 - A learner never reaches a hazardous step without its precaution (Priority: P1)

**Goal**: The precaution is before the instruction, in full, by every route, and the test for it can
fail.

**Independent Test**: Reach every hazardous step by every route the player offers and confirm the
precaution is above the instruction each time.

- [X] T037 [US2] Assert in `tests/unit/step-view.test.tsx` that no precaution is inside a `details`
      element, carries `aria-hidden`, or is hidden by any attribute: a precaution behind an action is
      a precaution met after the cut (FR-005)
- [X] T038 [P] [US2] Assert in `tests/unit/step-view.test.tsx` that a step's hazards are rendered as
      words and not only as an icon or a colour (FR-008)
- [X] T039 [P] [US2] Assert in `tests/unit/step-view.test.tsx` that a tip is a different element and
      role from a precaution, and never appears before the instruction (FR-007)
- [X] T040 [US2] Assert in `tests/unit/step-view.test.tsx` that a step declaring no hazard but
      carrying a precaution renders it the same way and in the same place: an author may be more
      cautious (FR-005, scenario 4)
- [X] T041 [US2] Assert in `tests/unit/step-view.test.tsx` that the precaution precedes the
      instruction in the accessibility tree, not only in the DOM, so what a screen reader reads is
      what a reader sees (FR-005, SC-009)
- [X] T042 [US2] Write `tests/built/precaution-order.test.ts` asserting that in the built HTML of
      **every** step page in **both** locales, the precaution's text appears at a lower byte offset
      than the instruction's. Every step is pre-rendered, so this settles FR-006's "by every route"
      without enumerating routes (research D2)
- [X] T043 [US2] Assert in `tests/built/precaution-order.test.ts` that the test found the hazardous
      step pages it claims to check, so it cannot pass by finding nothing
- [X] T044 [US2] Prove the engine ordering test can fail: reverse the precaution and instruction
      blocks in `src/engine/blocks.ts`, confirm `npm run test -- step-blocks` fails, then restore.
      An ordering test that cannot fail is the exact failure mode this decision exists to avoid
- [X] T045 [US2] Prove the built-output check can fail: with the blocks still reversed, run
      `npm run check:built` and confirm `tests/built/precaution-order.test.ts` fails naming the page,
      then restore
- [X] T046 [US2] Prove there is no way around it: confirm `src/ui/index.ts` exports no component that
      takes an instruction without its preceding blocks, and record in
      `specs/004-lesson-player/contracts/player.md` what is enforced by construction and what by test

**Checkpoint**: A precaution cannot be placed after its instruction, and the tests that say so have
been seen to fail.

---

## Phase 5: User Story 3 - A learner gathers what they need before they start (Priority: P2)

**Goal**: Everything the lesson needs, before the first step.

**Independent Test**: Open the sample lesson and confirm every material, quantity, substitution and
tool in the content appears before the first step.

- [X] T047 [US3] Create `src/app/(localised)/[locale]/lesson/[lessonId]/page.tsx`, the materials
      page, with `generateStaticParams` over every lesson and `dynamicParams` false
- [X] T048 [US3] Create `src/ui/MaterialsView.tsx` showing materials with their quantities, tools,
      templates, estimated time and difficulty, before any step (FR-009)
- [X] T049 [P] [US3] Show a material's substitutes **as substitutes for that material** in
      `src/ui/MaterialsView.tsx`, never as a separate requirement (FR-010)
- [X] T050 [P] [US3] Show a material that is not edible as not edible in `src/ui/MaterialsView.tsx`,
      reading `edibilityKey` rather than composing a label from fragments (FR-011)
- [X] T051 [US3] Omit an empty tools or templates list entirely in `src/ui/MaterialsView.tsx` rather
      than rendering an empty one (FR-012)
- [X] T052 [US3] Link from the materials page to the first step, and from every step back to the
      materials and onward to the step the learner came from, in
      `src/app/(localised)/[locale]/lesson/[lessonId]/page.tsx` and the step page (FR-013)
- [X] T053 [P] [US3] Add the message keys this story needs to `src/core/i18n/keys.ts` and both
      catalogues: the materials, tools, templates and substitutes headings, estimated time, and the
      difficulty names
- [X] T054 [P] [US3] Write `tests/unit/materials-view.test.tsx` asserting every material, quantity,
      substitution, tool and template in the fixture appears, that a substitute is presented as a
      substitute for its material, that an inedible material says so, and that an empty list is
      absent rather than empty

**Checkpoint**: A learner knows what to gather before their hands are busy.

---

## Phase 6: User Story 4 - A learner who is interrupted comes back to where they were (Priority: P2)

**Goal**: The place is kept, and the screen can be asked to stay awake honestly.

**Independent Test**: Reach a middle step, close the browser, reopen the lesson, confirm the step.
Turn the keep-awake option on and confirm the screen does not sleep.

- [X] T055 [US4] Create `src/ui/lesson-progress.ts` following `src/ui/locale-choice.ts` exactly: one
      key per lesson, every read and write wrapped, a refused read treated as simply no progress
      (FR-014, research D5)
- [X] T056 [US4] Record the position as a learner moves, and record that the end was reached, in
      `src/ui/lesson-progress.ts` (FR-026)
- [X] T057 [US4] Open a lesson at what `openingView` decides, in
      `src/app/(localised)/[locale]/lesson/[lessonId]/page.tsx`, so a lesson never opened starts at
      the materials, one stopped part-way at that step, and a finished one at the materials again
      (FR-014, FR-015, FR-016)
- [X] T058 [US4] Create `src/ui/KeepAwakeToggle.tsx` requesting the platform's screen wake lock,
      feature-detected, off unless the learner turns it on, released when the lesson is left, and
      re-acquired when the page becomes visible again because browsers drop the lock on a hidden tab
      (FR-017, FR-018)
- [X] T059 [US4] Tell the learner when the device will not honour the option, in
      `src/ui/KeepAwakeToggle.tsx`, rather than showing a control that claims to be on. This is the
      half of FR-017 that gets skipped
- [X] T060 [P] [US4] Add the message keys for the keep-awake control and its unavailable state to
      `src/core/i18n/keys.ts` and both catalogues
- [X] T061 [P] [US4] Write `tests/unit/lesson-progress.test.ts` asserting two lessons remember their
      places independently, that a refused storage read yields no progress rather than throwing, and
      that reaching the end is recorded
- [X] T062 [P] [US4] Write `tests/unit/keep-awake.test.tsx` asserting the option is off until turned
      on, that the lock is released on unmount, and that a browser without the API is reported as
      unavailable rather than silently ignored

**Checkpoint**: All four stories work.

---

## Phase 7: Polish & Cross-Cutting Concerns

- [X] T063 Add the page-count assertion to `tests/built/built-pages.test.ts`: the number of pages
      must equal `2 × (1 + lessons + steps)` computed from the content, per contracts/addresses.md
      (SC-010)
- [X] T064 [P] Assert in `tests/built/built-pages.test.ts` that every step page and every materials
      page exists in both locales, so the count cannot be satisfied by the wrong pages
- [X] T065 Assert in `tests/unit/touch-targets.test.tsx` that every interactive element the player
      renders carries the shared class from `src/ui/player.module.css`
- [X] T066 [P] Assert in `tests/unit/touch-targets.test.tsx` that the shared class sets `min-width`
      and `min-height` to at least the declared minimum, by reading the stylesheet
- [X] T067 Record in `specs/004-lesson-player/plan.md` and
      `specs/004-lesson-player/contracts/player.md` that T065 and T066 together are **not** a
      measurement: jsdom does no layout, so no gate proves the rendered size, and the quickstart
      carries a manual check at 375 pixels instead
- [X] T068 [P] Prove the alternative-text guarantee: remove `alt` from the step image in
      `src/content/course.ts`, confirm `npm run typecheck` fails, then restore it
- [X] T069 [P] Prove blankness is caught: blank one locale of that `alt`, confirm `npm run test`
      fails with `R-EMPTY-TEXT` naming the field and the locale, then restore it
- [X] T070 Update `docs/DEVELOPMENT.md` with the player's layer split, the address shape, and what
      each gate refuses, including what the touch-target check does not prove
- [X] T071 [P] Update `CLAUDE.md` with the facts that are easy to get wrong: the UI is handed blocks
      and never a step, the engine owns order, addresses carry no unit, and an image cannot exist
      without alternative text
- [X] T072 [P] Mark spec 004 complete in `docs/ROADMAP.md`
- [X] T073 Run every scenario in `specs/004-lesson-player/quickstart.md`, including the manual
      browser checks for touch targets, keep-awake and the screen reader, and record the results
- [X] T074 Measure `npm run check` and `npm run check:built` and record both against the T001
      baselines in `specs/004-lesson-player/plan.md`
- [X] T075 Open the pull request for branch `004-lesson-player` against `main`, describing what the
      feature guarantees, what it changed in earlier specs' work, and what the gates do not prove.
      Do not merge

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: no dependencies
- **Foundational (Phase 2)**: blocks every story. The model change precedes the content that uses it,
  and the engine precedes every component that reads from it
- **US1 (Phase 3)**: needs Phase 2. Delivers a reachable, navigable lesson
- **US2 (Phase 4)**: needs US1, because it asserts over the rendered step view and the built step
  pages
- **US3 (Phase 5)**: needs Phase 2; T052 needs US1's step page to link back to
- **US4 (Phase 6)**: needs US1 and US3, because it decides which of the two a lesson opens at
- **Polish (Phase 7)**: needs every story, and T063 and T064 need a build

### Within Phase 2

T004 precedes T005 to T009: nothing can validate or author a field that does not exist. T010 to T016
precede T017 to T019. T020 and T021 need the engine to have something in it, which is the whole
point of T021.

### Parallel Opportunities

- T002 and T003 in setup
- T007 and T009 in the model change; T011 and T014 in the engine; T017, T018 and T019 across three
  test files
- T027, T032, T033 and T034 within US1
- T038 and T039 within US2
- T049, T050, T053 and T054 within US3
- T060, T061 and T062 within US4
- T064, T066, T068, T069, T071 and T072 within Polish

The negative checks (T021, T044, T045, T068, T069) are **sequential**: each breaks the repository on
purpose and restores it, so two at once would confuse which gate caught what.

---

## Implementation Strategy

### MVP

Phases 1, 2 and 3. A learner can reach a lesson from the course page and work through it one step at
a time, in either language. The precaution is already in the right place, because the engine puts it
there — but the tests that prove it cannot be placed wrongly arrive with US2, and until they do the
guarantee is an implementation detail rather than a guarantee.

### Why US2 comes second rather than first

Its assertions are over the rendered view and the built pages, so they need something to render and
something built. The ordering itself lands in Phase 2 with `stepBlocks`, which is deliberate: the
guarantee is in place from the first step page, and Phase 4 is where it becomes impossible to lose.

### Why the two built-output files are separate

`tests/built/precaution-order.test.ts` belongs to US2 and `tests/built/built-pages.test.ts` already
exists from spec 003 and gains the page count in Polish. One file edited by two phases is a merge
conflict waiting in a single branch and, worse, a reason to postpone one of them.

---

## Notes

- `[P]` tasks touch different files and have no incomplete dependency
- Commit after each phase, not after each task
- Every negative check restores the repository before the next task begins
- No dependency is added. If a task appears to need one, stop and report it
- Image budget: zero. `public/placeholder-step.svg` is a committed test fixture, not generated
  imagery, and nothing in this feature calls a generation API

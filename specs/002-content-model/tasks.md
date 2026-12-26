# Tasks: Core content model and engine contracts

**Input**: Design documents from `specs/002-content-model/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md),
[data-model.md](data-model.md), [contracts/](contracts/)

**Tests**: Required. Constitution principle IV, and SC-001 is measured against one negative check per
rule in [contracts/validation-rules.md](contracts/validation-rules.md).

**Organization**: Grouped by user story. Field constraints are quoted from
[data-model.md](data-model.md) so nothing is left to implementation-time discretion.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: US1 to US4, mapping to the user stories in [spec.md](spec.md)

## Path Conventions

Single project. `src/core`, `src/engine`, `src/content`, `src/app` and `tests/` at the repository
root, as spec 001 established. No layer but `src/app` may import `src/content`.

## No new dependency

Research D3 settled this: nothing here needs a package. If a task below appears to need one, stop and
raise it rather than installing it. T060 checks that none arrived.

---

## Phase 1: Setup

**Purpose**: Make room for the vocabulary.

- [X] T001 Create `src/core/content/`, `src/core/validation/`, `src/core/validation/rules/`,
  `src/content/catalogue/` and `tests/fixtures/`, each with a one-line README comment naming what
  belongs there
- [X] T002 Extend `src/core/index.ts` to re-export the content vocabulary and the validation entry
  point, replacing the `export {}` stub from spec 001

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: The vocabulary and the fixture. Nothing in any user story can begin until this is done.

**⚠️ CRITICAL**: The valid fixture (T013) sits here rather than in User Story 4 because the negative
checks of User Stories 1 and 2 have nothing to break without it. User Story 4 verifies the claims
made about it.

- [X] T003 [P] Closed taxonomies in `src/core/content/taxonomies.ts`: `Difficulty` is exactly
  `beginner`, `intermediate`, `advanced` **in that order**, exported with an explicit order so the
  engine compares without rebuilding it; `Hazard` is exactly `heat`, `blade`, `wire`;
  `UnitOfMeasure` is exactly `g`, `ml`, `cm`, `unit`
- [X] T004 [P] Opaque identifier types in `src/core/content/ids.ts`: `CraftId` and `OccasionId` are
  branded strings, never unions of known values (research D1). `core` must name no craft
- [X] T005 [P] Diagnostic type in `src/core/validation/diagnostic.ts`: a rule identifier, an
  author-facing path, a sentence, and a severity of `error` or `warning`. Nothing else distinguishes
  the two
- [X] T006 Catalogue entity types in `src/core/content/catalogue.ts`: `Craft` and `Occasion` each
  have required `id` and non-empty `name`; `Material` adds **required `edible` with no default**;
  `Tool` has `id` and `name` only, carrying no edibility; `Template` adds a required `asset`
  identifier. Also the `Catalogue` type holding crafts, occasions, materials, tools and templates
- [X] T007 `Step` in `src/core/content/step.ts` as a discriminated union on `hazards`: either
  `hazards` is empty, or `hazards` is non-empty **and `precaution` is required**. A step with a
  hazard and no precaution must not typecheck (research D2). `position` is 1-based; `instruction` is
  required; `image`, `durationMinutes` and `tip` are optional with the meanings data-model.md fixes
- [X] T008 `LessonMaterial` in `src/core/content/lesson.ts`: required `material` id; optional
  `quantity` as a positive `amount` with a `unit`, whose absence means "as needed"; required
  `substitutes`, which may be empty
- [X] T009 `Lesson` in `src/core/content/lesson.ts`: required `id`, `title`, `objective`, `craft`,
  `difficulty`, **required `estimatedMinutes`**, at least one `LessonMaterial`, `tools` and
  `templates` that may be empty, at least one `Step`, and at least one decoration in `produces`
- [X] T010 [P] `Decoration` in `src/core/content/decoration.ts`: required `id`, `name`, `craft`, at
  least one material, at least one occasion, and **required `edible` with no default**
- [X] T011 [P] `Unit` and `Course` in `src/core/content/course.ts`: a unit has `id`, `title`,
  `summary`, its own `difficulty` and at least one lesson; a course has `id`, `title`, `description`
  and at least one unit
- [X] T012 Diagnostic rendering in `src/core/validation/render.ts`, in the three-line format research
  D5 fixes: rule identifier, then `at` with a path built from identifiers rather than array indices,
  then `why` with one sentence naming the items involved
- [X] T013 The valid fixture in `tests/fixtures/sample-course.ts`, typed against `src/core` and
  importing nothing else: one course, one unit, two or three lessons, an edible decoration and an
  inedible one, a step declaring a hazard with its precaution, and a lesson offering a substitution.
  It must use all eleven entity types. Text may be untranslated placeholder until spec 003
- [X] T014 Validator entry point in `src/core/validation/validate.ts`: takes a course and a
  catalogue, returns every diagnostic rather than the first, ordered by position in the course, and
  is pure — no file access, no clock, no network (contract C5)

**Checkpoint**: The vocabulary compiles, the fixture typechecks, and there is something to validate.

---

## Phase 3: User Story 1 - A malformed lesson cannot be published (Priority: P1) 🎯 MVP

**Goal**: Structural defects in content fail the build, naming the item and the rule.

**Independent Test**: Introduce each defect from the catalogue into the fixture one at a time;
confirm each fails with its rule; restore and confirm the build passes.

### Tests for User Story 1

> Write these first. Each must fail before its rule exists.

- [X] T015 [US1] Mutation harness in `tests/unit/content-validation.test.ts`: takes the valid
  fixture, applies exactly one defect, runs the validator, and asserts both the rule that fires and
  the items the contract requires the message to name
- [X] T016 [P] [US1] `R-DUP-ID`: two lessons sharing an id. Message names the id and both lessons
- [X] T017 [P] [US1] `R-DANGLING-REF`: a lesson requiring an undefined material. Message names the
  lesson, the kind of item and the missing id
- [X] T018 [P] [US1] `R-EMPTY-COURSE`: a course with no units
- [X] T019 [P] [US1] `R-EMPTY-UNIT`: a unit with no lessons
- [X] T020 [P] [US1] `R-EMPTY-LESSON`: a lesson with no steps
- [X] T021 [P] [US1] `R-STEP-ORDER`: steps numbered 1, 2, 4. Message names the lesson and the
  missing position
- [X] T022 [P] [US1] `R-EMPTY-TEXT`: a step whose instruction is whitespace. Message names the
  lesson and the step position
- [X] T023 [P] [US1] `R-NO-MATERIAL`: a decoration made of nothing
- [X] T024 [P] [US1] `R-NO-OCCASION`: a decoration suiting no occasion
- [X] T025 [P] [US1] `R-NONPOSITIVE-QUANTITY`: a quantity of 0 g
- [X] T026 [P] [US1] `R-NONPOSITIVE-TIME`: a lesson estimated at 0 minutes
- [X] T027 [P] [US1] `R-EMPTY-ASSET`: a template whose asset reference is empty
- [X] T028 [P] [US1] `W-UNUSED-DEFINITION`: a tool no lesson requires. Asserts a warning is
  reported and that validation does **not** fail
- [X] T029 [P] [US1] Assert the valid fixture produces no diagnostics at all, so a rule that fires
  on correct content is caught as readily as one that fails to fire on broken content

### Implementation for User Story 1

- [X] T030 [US1] `R-DUP-ID` and `R-DANGLING-REF` in `src/core/validation/rules/references.ts`:
  uniqueness within each kind, and every reference resolving against the catalogue
- [X] T031 [US1] `R-EMPTY-COURSE`, `R-EMPTY-UNIT`, `R-EMPTY-LESSON`, `R-NO-MATERIAL`,
  `R-NO-OCCASION`, `R-EMPTY-TEXT` and `R-EMPTY-ASSET` in
  `src/core/validation/rules/structure.ts`. Whitespace-only text counts as empty
- [X] T032 [P] [US1] `R-STEP-ORDER` in `src/core/validation/rules/ordering.ts`: positions start at 1,
  are contiguous and do not repeat
- [X] T033 [P] [US1] `R-NONPOSITIVE-QUANTITY` and `R-NONPOSITIVE-TIME` in
  `src/core/validation/rules/numbers.ts`
- [X] T034 [P] [US1] `W-UNUSED-DEFINITION` in `src/core/validation/rules/usage.ts`, at warning severity
- [X] T035 [US1] Compose the course in `src/app/content.ts` and run the validator at module scope,
  throwing the rendered diagnostics when any is an error, so `npm run build` fails during static
  generation (research D4). `src/app` is the only layer allowed to import `src/content`
- [X] T036 [US1] Test in `tests/integration/real-content.test.ts` running the same validator over the
  real content, so `npm run test` fails on bad content too and reads better than a build log
- [X] T037 [US1] Prove the build actually fails: point a lesson at an undefined material, run
  `npm run build`, confirm it fails with the diagnostic and not a stack trace, then restore. Do not
  commit the defect

**Checkpoint**: Malformed content fails both gates, and every structural rule has a test that proves
it can fail.

---

## Phase 4: User Story 2 - A decoration always says what it is made of (Priority: P1)

**Goal**: The safety rules of constitution principle VI are enforced by the model, not by attention.

**Independent Test**: Attempt each unsafe thing. Two must fail to typecheck; four must fail
validation.

### Tests for User Story 2

- [X] T038 [P] [US2] `R-EDIBLE-FROM-INEDIBLE`: a decoration marked edible using cold porcelain.
  Message names the decoration and the inedible material
- [X] T039 [P] [US2] `R-SUBSTITUTE-EDIBILITY`: cold porcelain offered in place of fondant. Message
  names the lesson, both materials and which is inedible
- [X] T040 [P] [US2] `R-SUBSTITUTE-SELF`: a material offered as a substitute for itself
- [X] T041 [P] [US2] `R-HAZARD-NO-PRECAUTION`: content assembled past the typed path with a hazard
  and no precaution. This is the validator backstop, so the test must construct it deliberately
- [X] T042 [P] [US2] The permitted-caution case: a decoration marked `edible: false` made only of
  edible materials passes. An author may always be more cautious than the materials require
- [X] T043 [US2] Type-level checks in `tests/types/unrepresentable.ts`, included in the typecheck:
  a step with `hazards: ['heat']` and no precaution, and a material with no `edible` field, each
  marked `@ts-expect-error`. If either ever becomes representable, the unused directive fails
  `npm run typecheck` — which is the point: these must fail at the type level, not the validator

### Implementation for User Story 2

- [X] T044 [US2] `R-EDIBLE-FROM-INEDIBLE` in `src/core/validation/rules/edibility.ts`: a decoration
  marked edible may use no material declared inedible; a decoration marked inedible is always
  accepted
- [X] T045 [US2] `R-SUBSTITUTE-EDIBILITY` and `R-SUBSTITUTE-SELF` in the same file: a substitute must
  match the edibility of the material it replaces and must not be that material
- [X] T046 [US2] `R-HAZARD-NO-PRECAUTION` in `src/core/validation/rules/hazards.ts` as the backstop
  the data model describes, stated once where an author can read it
- [X] T047 [US2] Confirm the four rules are wired into the entry point and that their diagnostics
  render with the decoration and material names, not ids alone, since this is the output a reviewer
  reads when a safety rule fires

**Checkpoint**: No unsafe decoration, substitution or unwarned hazard can reach a build.

---

## Phase 5: User Story 3 - A new craft is added without touching the engine (Priority: P2)

**Goal**: Crafts are data. The engine never learns one exists.

**Independent Test**: Add a third craft as content only; the gates pass and nothing outside
`src/content` changed.

- [X] T048 [US3] Declare the crafts, occasions, materials, tools and templates in
  `src/content/catalogue/`, as const, and derive the literal unions of declared craft and occasion
  ids from them (research D1)
- [X] T049 [US3] Authoring helpers in `src/content/index.ts` typed against those derived unions, so a
  lesson or decoration naming an undeclared craft or occasion fails to typecheck inside `src/content`
- [X] T050 [P] [US3] Type-level check in `tests/types/unrepresentable.ts`: a lesson naming an
  undeclared craft, marked `@ts-expect-error`
- [X] T051 [P] [US3] Test in `tests/unit/engine-craft-free.test.ts` searching `src/engine` and
  `src/core` for the name of every declared craft, material, occasion and decoration, failing if one
  appears. SC-005 then runs in CI instead of waiting for a reviewer
- [X] T052 [US3] Add a third craft with one material and one decoration in `src/content` only, run
  `npm run check`, confirm it passes and that `git status` shows changes under `src/content` alone,
  then revert. Do not commit the third craft

**Checkpoint**: Adding a craft is a content change, demonstrably.

---

## Phase 6: User Story 4 - The engine can be tested without the real course (Priority: P2)

**Goal**: The fixture is complete and tests do not lean on real content.

**Independent Test**: The inventory test fails if an entity is added to the model and not to the
fixture.

- [X] T053 [US4] Test in `tests/unit/content-fixture.test.ts` inventorying
  `tests/fixtures/sample-course.ts` and asserting all eleven entity types appear, so the fixture
  cannot silently fall behind the model
- [X] T054 [US4] Add dependency-cruiser rule R6 in `.dependency-cruiser.cjs`: `tests/fixtures` may
  import `src/core` and nothing else, with a comment explaining that a fixture reaching into
  `src/content` would stop being independent of the course

**Checkpoint**: Spec 004 can build a lesson player against the fixture.

---

## Phase 7: Polish & Cross-Cutting Concerns

- [X] T055 [P] Document content authoring in `docs/DEVELOPMENT.md`: how to add a lesson, the rule
  catalogue and what each diagnostic means, and that no dependency was added
- [X] T056 [P] Update `CLAUDE.md` with the facts an agent needs: crafts are content and never a union
  in `core`, edibility is declared on the material, hazards require precautions at the type level
- [X] T057 Measure `npm run check` against SC-008: validation may add at most 5 seconds, and the whole
  run must stay inside the 2-minute budget of spec 001
- [X] T058 Run [quickstart.md](quickstart.md) end to end, all eight sections, and record the results
- [X] T059 Re-run the Constitution Check in [plan.md](plan.md) against the built result and record it,
  as spec 001 did
- [X] T060 Confirm `package.json` gained no dependency, and that `docs/DEVELOPMENT.md` still justifies
  every one it has

---

## Dependencies & Execution Order

### Phase dependencies

- **Setup (Phase 1)**: no dependencies
- **Foundational (Phase 2)**: needs Setup. **Blocks every user story**
- **US1 (Phase 3)** and **US2 (Phase 4)**: both P1, both need Foundational. US2's rules plug into the
  entry point US1 builds, so US1 before US2 is the simpler order for one person
- **US3 (Phase 5)**: needs Foundational. Independent of US1 and US2
- **US4 (Phase 6)**: needs the fixture from Foundational. Independent of the rest
- **Polish (Phase 7)**: needs everything

### Within each story

Tests before the rules they test. Each negative test must fail before its rule exists, or it is
testing nothing.

### Parallel opportunities

- T003, T004, T005 are three independent files
- T010 and T011 once T006 lands
- T016 to T029: fourteen independent test cases, one file each or one block each
- T032, T033, T034 are three independent rule files
- T038 to T042 are five independent test cases
- T050 and T051 are independent
- T055 and T056 are different documents

### Suggested MVP

Phases 1, 2 and 3. At that point malformed content cannot be published, which is the whole point of
the specification. Phase 4 should follow immediately regardless: it is also P1, and it is the phase
that carries principle VI.

---

## Notes

- Commit after each phase, not after each task.
- T037 and T052 deliberately break things. Neither defect is ever committed.
- All source, comments, documentation and commit messages in English. Content text may be
  untranslated placeholder until spec 003.
- Image budget: zero. Generate no imagery.

---

## Phase 8: Convergence

Found by `/speckit-converge` after the implementation was complete and the gates were green. Each
item is a gap between what an artefact states and what the repository actually does, not new scope.

- [X] T061 Assert the diagnostic format itself in `tests/unit/diagnostic-format.test.ts`: that
  `renderDiagnostic` produces the three lines research D5 fixes, `content: <RULE>`, `  at  <path>`
  and `  why <sentence>`, and that a path is built from identifiers. Per FR-004 and SC-002
  (partial): the rule tests assert that a message *contains* the right names, so a regression in
  `src/core/validation/render.ts` would keep every one of them passing
- [X] T062 Extend `R-EMPTY-TEXT` in `src/core/validation/rules/structure.ts` to the text fields
  data-model.md calls non-empty and the rule does not reach: a unit's title and summary, and the
  name of every craft, occasion, material, tool, template and decoration. Add a case per group to
  `tests/unit/content-validation.test.ts`. Per data-model.md and FR-004 (partial): a unit with a
  blank title and a material with a blank name both pass today
- [X] T063 Move the build guard out of `src/app/content.ts` into `src/core/validation/`, as a
  function that throws the rendered report when any diagnostic is an error, and test in
  `tests/unit/content-guard.test.ts` that it throws on an error and stays silent on a warning.
  Keep `src/app/content.ts` calling it. Per FR-003 (partial): the guard was verified by hand in
  T037 and nothing tests it, because inline code in the composition root cannot be reached by a
  test without a malformed real course
- [X] T064 Test `DIFFICULTY_ORDER` and `compareDifficulty` in `tests/unit/taxonomies.test.ts`:
  that the order runs from beginner to advanced, that comparison is negative, zero and positive in
  the three cases, and that the exported order lists every member of the union. Per FR-014
  (missing): they are the only executable code in the vocabulary and nothing uses or tests them, so
  a wrong order would stay silent until the engine compares lessons in spec 004
- [X] T065 Decide and record how FR-021 is enforced. Either add a test that every optional field in
  `src/core/content/` appears in data-model.md with its stated meaning when absent, currently
  `image`, `durationMinutes`, `tip`, `precaution` and `quantity`, or amend the requirement to say
  it is a review obligation rather than a checkable one. Per FR-021 (missing): nothing enforces it
  today and the specification reads as though something does
- [X] T066 Add dangling-reference cases for a tool and for a template in
  `tests/unit/content-validation.test.ts`. Per FR-018 (partial): both are implemented by the same
  generic check as materials, and neither is exercised
- [X] T067 Reconcile contract C1 in `specs/002-content-model/contracts/vocabulary.md` with what was
  built: it promises opaque reference types for craft and occasion identifiers, and the code ships
  documented plain aliases, deliberately and for reasons recorded in the phase 2 commit. Per
  contracts/vocabulary.md C1 (contradicts): the contract was never updated when the decision was
  taken

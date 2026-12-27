---

description: "Task list for spec 006, First real unit of content"
---

# Tasks: First real unit of content

**Input**: Design documents from `specs/006-course-content/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md),
[data-model.md](data-model.md), [contracts/claims.md](contracts/claims.md),
[quickstart.md](quickstart.md)

**Tests**: included. This project tests before merge (constitution IV), and the negative checks are
how a guarantee is shown to hold rather than asserted.

**Organization**: by user story, in the order the plan's seven phases require. Two guards —
the derived warning and the claims register — are built **before** the content they govern.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: can run in parallel; different files, no dependency on an unfinished task
- **[Story]**: US1 to US5 from [spec.md](spec.md)

## Path conventions

Single project. `src/core`, `src/engine`, `src/ui`, `src/content`, `src/app`, `tests/`, `scripts/`,
`tools/` at the repository root. `src/app` is the only importer of `src/content`.

---

## Phase 1: Setup

**Purpose**: baselines, the two corrections research names, and the places new files will live.

- [X] T001 Record the gate baselines in `specs/006-course-content/plan.md`: `npm run check`
      11,415 ms and `npm run check:built` 3,949 ms, both measured on this branch before any change
- [X] T002 [P] Correct the doc comment in `src/content/catalogue/items.ts` whose continuation lines
      lost their leading asterisks, so the whole block is a comment again (research, final section)
- [X] T003 [P] Correct the comment on `StepImage.asset` in `src/core/content/step.ts`: it says
      "whether the file exists is spec 008's check, not ours", which spec 005 made false —
      `R-UNKNOWN-ASSET` fails the build and the built-output test confirms the file is served
- [X] T004 Create `src/content/course/` for the per-lesson modules, and
      `specs/006-course-content/prompts.md` with its header row only, so no image is generated
      before its prompt is written (contract C5)
- [X] T005 Confirm `imagery/budgets.json` declares `006` as 68 images and $0.68, and that
      `npm run lint` agrees it matches the table in `docs/ROADMAP.md`

**Checkpoint**: the branch is clean, the baselines are recorded, and nothing is referenced yet.

---

## Phase 2: Foundational — the vocabulary

**Purpose**: the materials, tools and decorations every lesson will name. **Blocks every user
story**: a lesson cannot reference what has not been declared.

**⚠️ The first `edible: false` material in shipped content.** Everything in `src/content` is edible
today, so this path has never run outside tests.

- [X] T006 Add four materials to `src/content/catalogue/items.ts`, exactly as
      [data-model.md](data-model.md) specifies: `cold-porcelain-paste` (`edible: false`),
      `white-glue` (`edible: false`), `mineral-oil` (`edible: false`), `lemon-juice`
      (`edible: true`). Keep `fondant-paste` and `cornstarch` as they are, and keep the
      crafts and occasions already declared rather than re-declaring them (FR-034)
- [X] T007 [P] Add the tools this unit needs to `src/content/catalogue/items.ts`, each with both
      halves of its name: at least a smoother, a ball tool, a veining tool, a palette knife and a
      small brush, alongside the existing rolling pin and craft knife
- [X] T008 Replace `src/content/catalogue/decorations.ts` with the ten decorations in
      [data-model.md](data-model.md), keeping `fondant-disc` and adding nine. Lessons 3 to 6 each
      get a pair, one per craft, with opposite `edible` values
- [X] T009 [P] Write `tests/unit/content-edibility.test.ts` asserting that the shipped catalogue now
      declares at least one inedible material, that `cornstarch` and `lemon-juice` remain edible
      while `cold-porcelain-paste` is not, and that every cold-porcelain decoration is inedible —
      the point being that edibility is never inferred along a recipe (research D2)
- [X] T010 **Corrected during implementation.** The task asked for a type-level assertion that an
      inedible substitute does not compile. The type cannot see edibility — it narrows identifiers,
      and edibility lives on the material object — and `R-SUBSTITUTE-EDIBILITY` already carried the
      rule and was already tested on the fixture. What was genuinely new is asserted instead in
      `tests/unit/content-edibility.test.ts`: the rule firing against *shipped* content, which was
      impossible until this spec declared a material that is not food
- [X] T011 Run `npm run check`. T010's replacement is a validator test rather than a type directive,
      so there is no `@ts-expect-error` to prove load-bearing; the test fails if the rule stops
      firing, which is the same guarantee by a different route

**Checkpoint**: ~~the vocabulary exists. No lesson uses it yet.~~

**Corrected during implementation.** This phase cannot stand alone. Declaring a material or a tool
that no lesson requires makes spec 002's `W-UNUSED-DEFINITION` fire — ten times, for three materials
and seven tools — and `tests/integration/real-content.test.ts` asserts the shipped content carries no
warnings. The rule is right: vocabulary with no consumer is exactly the drift it exists to report.
T006 to T011 therefore land **with** phases 5 and 6, in the commit that gives each declaration a
lesson that uses it. The work is done; only its commit boundary moved.

---

## Phase 3: User Story 3 — a reader is never misled about what is food (Priority: P1)

**Goal**: an inedible decoration carries all three warnings, always, with nothing for an author to
remember.

**Independent Test**: render any inedible decoration in each language and see three sentences in
order; render its edible pair and see one.

**⚠️ Before the content**, so the content is written against a live guarantee.

### Tests for User Story 3

- [X] T012 [P] [US3] Write `tests/unit/edibility-warnings.test.tsx` asserting that for a decoration
      with `edible: false` the interface renders `safety.notEdible`, then `safety.chokingHazard`,
      then `safety.keepFromFood`, in that order, in both locales
      (FR-016, FR-017, FR-019, FR-021); and that a decoration with
      `edible: true` renders `safety.edible` and none of the other three
- [X] T013 [P] [US3] Assert in the same file that no learner-facing string in the shipped content
      describes cold porcelain as safe, harmless or non-toxic, by scanning both halves of every
      text that mentions the material (FR-018)

### Implementation for User Story 3

- [X] T014 [US3] Add `safety.chokingHazard` to `MESSAGE_KEYS` in `src/core/i18n/keys.ts`
- [X] T015 [US3] Add `safety.chokingHazard` to `src/content/messages/es.ts` and
      `src/content/messages/en.ts`, one sentence each, naming small dried pieces and the risk.
      Authored in each language, never assembled from fragments and never substituted (FR-022). One
      key per fact, per the argument already in `src/core/content/labels.ts`
- [X] T016 [US3] Render the three warnings for an inedible decoration in `src/ui/MaterialsView.tsx`
      and `src/ui/StepView.tsx`, derived from `edible === false`, **adding no component**
      (research D3)
- [X] T017 [US3] **Confirm `tests/unit/player-surface.test.ts` still passes untouched.** It asserts
      the exact list of components `src/ui` exports. If it fails, a component was added and research
      D3 was violated: say so plainly rather than editing the test
- [X] T018 [US3] Prove the derivation is load-bearing: remove the warning from `MaterialsView.tsx`,
      confirm `tests/unit/edibility-warnings.test.tsx` fails naming the missing warning, restore
- [X] T019 [US3] Run `npm run check`

**Checkpoint**: nothing inedible can reach a learner without its three warnings.

---

## Phase 4: User Story 2 — every claim can be checked before it ships (Priority: P1)

**Goal**: the register exists and is enforced before a single claim is written into it.

**Independent Test**: break each of the nine checks in [contracts/claims.md](contracts/claims.md) §C2
and see nine failures.

- [X] T020 [US2] Create `specs/006-course-content/claims.md` with the table header from contract C1:
      `id`, `claim`, `where`, `tier`, `source`, `checked`, `resolution`, and nothing else yet
- [X] T021 [US2] Write `scripts/check-claims.mjs` implementing checks 1 to 8 of contract C2 (FR-007,
      FR-009): parse
      failure, duplicate `id`, a `where` naming a lesson that does not exist, a step position out of
      range, an undeclared decoration, a `measured` or `corroborated` row with no source or date, an
      `unsupported` row with an empty `resolution`, and more than fifty rows
- [X] T022 [US2] Add check 9 to `scripts/check-claims.mjs`: scan learner-facing prose — step
      instructions, tips and lesson objectives — for digits, and fail when one appears at a location
      no register row points at. A digit in an instruction is nearly always a claim as FR-008 defines
      one
- [X] T023 [US2] Add check 10 to `scripts/check-claims.mjs`: a row whose `safety` column is `yes`
      may not have tier `unsupported` (**FR-011**). This is the only check here that enforces a
      requirement rather than a shape, and the register gained the `safety` column for it
- [X] T024 [US2] Make `scripts/check-claims.mjs` report what it scanned — how many rows, which
      lessons and decorations it resolved against — so a run that examined nothing cannot read like
      a run that passed, the lesson spec 005 learned when `out/` was absent
- [X] T025 [US2] Wire `node scripts/check-claims.mjs` into the `lint` script in `package.json`
- [X] T026 [P] [US2] Write `tests/unit/check-claims.test.ts` driving the script in a temporary
      directory against fabricated registers and content, so its behaviour is asserted rather than
      this repository happening to be tidy
- [X] T027 [US2] Prove check 1 for real: malform a row in `claims.md`, confirm `npm run lint` fails
      naming the row, restore
- [X] T028 [US2] Prove check 2: duplicate an `id`, confirm the failure names it, restore
- [X] T029 [US2] Prove check 3: point a `where` at a lesson that does not exist, confirm the failure
      names the lesson, restore
- [X] T030 [US2] Prove check 4: point a `where` at a step position past the end of its lesson,
      confirm the failure names the position and the range, restore
- [X] T031 [US2] Prove check 5: point a `where` at an undeclared decoration, confirm the failure,
      restore
- [X] T032 [US2] Prove check 6: strip the source from a `measured` row, confirm the failure, restore
- [X] T033 [US2] Prove check 7: empty the `resolution` of an `unsupported` row, confirm the failure,
      restore. This is the one that keeps FR-010 from being a drafting rule nobody keeps
- [X] T034 [US2] Prove check 8: pad the register past fifty rows, confirm the failure names the
      count and the limit, restore
- [X] T035 [US2] Prove check 9: write a digit into a step instruction that no register row points
      at, confirm the failure names the location, restore
- [X] T036 [US2] Prove check 10: mark an `unsupported` row as safety-critical, confirm the failure
      names the row and says a safety-critical claim may not be unsupported, restore (FR-011)
- [X] T037 [US2] Record in `plan.md` and in `quickstart.md` §6 what the check establishes and what
      it cannot — that it never compares a row with a sentence, never fetches a source, and cannot
      see a claim nobody recorded, and that check 9 narrows the last of those for digits only
- [X] T038 [US2] Run `npm run check`

**Checkpoint**: the register is enforced. Every claim written from here is written against a gate.

---

## Phase 5: User Stories 1 and 4 — the two material-specific lessons (Priority: P1/P2)

**Goal**: lessons 1 and 2, authored end to end with their claims and their images, and the style
settled before sixty more images are bought.

**Independent Test**: work lesson 1 in each language on a phone and produce a fondant disc.

### Lesson 1 — Fondant: conditioning and keeping it

- [X] T039 [US1] Author lesson 1 in Spanish in `src/content/course/lesson-fondant-basics.ts`: about
      eight steps, `craft: 'fondant'`, producing `fondant-disc`, declaring its craft, difficulty,
      estimated minutes, materials, tools and objective (FR-003), and saying in that objective that
      it requires fondant so FR-004 holds
- [X] T040 [US1] Write the English half of lesson 1 as its own text, not word for word, with the
      craft's own vocabulary in each language (FR-024)
- [X] T041 [US1] Record every verifiable claim in lesson 1 in `claims.md` with its tier, source and
      check date. Fondant has manufacturer data — composition, water activity, shelf life — so most
      of these should reach `measured` or `corroborated`. Where a source measured sealed commercial
      product, say so or do not make the claim (FR-012); where two reliable sources disagree, state
      the more cautious and record both (FR-013)
- [X] T042 [US1] Resolve any `unsupported` claim in lesson 1 by dropping it or rewriting it as an
      observable test the learner can perform, and record which in the `resolution` column (FR-010)

### Imagery batch one — *this spends money*

- [X] T043 [US4] Write the eight prompts for lesson 1 into `specs/006-course-content/prompts.md`,
      each with the fixed style preamble and its own subject line. A prompt is a description of a
      picture, never the instruction reworded (contract C6)
- [X] T044 [US4] Write the alternative text for lesson 1's eight images, in both languages,
      describing what is in the picture rather than what to do about it. Not derived from the prompt
- [X] T045 [US4] Generate **lesson 1's eight step images and nothing else**, with
      `npm run imagery:generate -- --spec 006 ...`, confirming the quoted cost before each run.
      About $0.08
- [X] T046 **The money's one stopping point. Reached, and it has the eight images.** Getting there took
      five faults in `tools/imagery/http-provider.ts`, which spec 005 shipped without any run ever
      having exercised it, and eleven wasted requests at $0.01 each. Batch one cost $0.08 of its own
      and $0.15 in total against the declared $0.68. No task after this one runs until the
      maintainer has accepted or rejected the style. Original text: [US4] **STOP.** Put the eight images in front of the maintainer, say what they cost, and
      wait for them to accept or reject the style. **Generate nothing further until they answer.** A
      style that is wrong is wrong for all sixty-eight, and this is the cheap place to find out
- [X] T047 [US4] Confirm all eight are in `imagery/ledger.jsonl` charged to spec `006`, each with
      its request identifier (FR-029), and that `npm run imagery:check` reports `006` with eight images and
      $0.08 against its declared budget

### Lesson 2 — Cold porcelain: making it and keeping it

- [X] T048 [US1] Author lesson 2 in Spanish in `src/content/course/lesson-porcelain-basics.ts`:
      `craft: 'cold-porcelain'`, producing `cold-porcelain-disc`, listing the ingredients rather
      than the paste, declaring in its objective that it requires them (FR-004)
- [X] T049 [US1] Declare `hazards: ['heat']` with its precaution on any step that cooks the paste,
      in both languages. Overheating PVA is the reason, and the precaution must say so without
      describing the material as safe (FR-018, FR-020)
- [X] T050 [US1] Write the English half of lesson 2 as its own text
- [X] T051 [US1] Record lesson 2's claims in `claims.md`. **Expect most of them to be
      `unsupported`**: cold porcelain's sources are craft blogs and forums, not measurements, and
      their safety claims are not from testing. This is the expected outcome, not a failure of
      research
- [X] T052 [US1] Resolve lesson 2's unsupported claims as observable tests — *ready when it no
      longer sticks to your hands*, *dry when it no longer feels cool to the touch* — rather than
      durations nobody measured, and record each resolution (FR-010, research D5)
- [X] T053 [US1] Confirm lesson 2 never offers cold porcelain's harmlessness as reassurance, in
      either language, and that `tests/unit/edibility-warnings.test.tsx` passes with real content

### Negative checks for the content model

- [X] T054 [US1] Prove `R-UNKNOWN-ASSET`: point a lesson 1 step at an asset that was not generated,
      confirm `npm run build` fails naming the asset, the step and what is declared, restore
- [X] T055 [US1] Prove `R-EMPTY-TEXT`: blank the Spanish half of a lesson 2 instruction, confirm the
      build fails naming the locale and the field, restore. Both halves are required and neither
      may be blank (FR-023)
- [X] T056 [US1] Prove the type: remove the precaution from lesson 2's heat step and confirm
      `npm run typecheck` refuses it; then give it a precaution in one language only and confirm it
      refuses that too. Restore
- [X] T057 [US1] Run `npm run check` and `npm run check:built`

**Checkpoint**: two lessons ship, the style is settled, and sixty cents remain unspent.

---

## Phase 6: User Stories 1 and 4 — the four either-material lessons (Priority: P1/P2)

**Goal**: lessons 3 to 6, each producing a pair of decorations with opposite edibility, and the rest
of the imagery.

**⚠️ Do not begin T065 until T046 has an answer.**

- [X] T058 [US1] Author lesson 3, colour, in `src/content/course/lesson-colour.ts`: produces
      `fondant-colour-strip` and `porcelain-colour-strip`, and teaches how colour behaves
      differently in the two pastes
- [X] T059 [US1] Author lesson 4, tools and cutting cleanly, in
      `src/content/course/lesson-tools-and-cutting.ts`: produces `fondant-cut-flower` and
      `porcelain-cut-flower`, with `hazards: ['blade']` and its precaution on every cutting step
- [X] T060 [US1] Author lesson 5, the five basic shapes, in
      `src/content/course/lesson-basic-shapes.ts`: ball, teardrop, log, disc and cone; produces
      `fondant-shape-set` and `porcelain-shape-set`
- [X] T061 [US1] Author lesson 6, one simple figure start to finish, in
      `src/content/course/lesson-first-figure.ts`: produces `fondant-figure` and `porcelain-figure`,
      assembled from lesson 5's shapes
- [X] T062 [US1] Write the English half of lessons 3 to 6 as its own text, and record every claim
      from all four lessons in `claims.md` with its tier, source and resolution
- [X] T063 [US1] State every material substitution explicitly in the lessons that offer one, naming
      what is replaced, what replaces it and what changes as a result (**FR-005**). The type already
      refuses a substitution that changes edibility; a learner reads words, not types
- [X] T064 [US1] Assemble the unit in `src/content/course.ts` from the six per-lesson modules, in
      teaching order, keeping `src/app` the only importer of `src/content`. Six lessons, each
      independently complete, covering paste preparation and conservation, colouring, tools and the
      basic shapes, for both materials (FR-001, FR-002)

### Imagery batch two — *this spends money, and only after T046*

- [X] T065 [US4] Write the remaining prompts into `specs/006-course-content/prompts.md`: forty step
      images for lessons 2 to 6, six lesson covers, and the eight the lesson player's sample lesson
      needed and never generated
- [X] T066 [US4] Write the alternative text for all of them, both languages
- [X] T067 [US4] Generate batch two, about $0.60, confirming the quoted cost before each run
- [X] T068 [US4] Confirm the pipeline refuses a run that would exceed the declared budget: ask for
      more images than remain of the sixty-eight and confirm it refuses naming the overrun, without
      spending (FR-030). This refusal is what stands between a mistake and a runaway bill
- [X] T069 [US4] Confirm every one of the sixty-eight is in the ledger charged to `006` with its
      request identifier, and that `npm run imagery:check` shows `006` at 68 images and $0.68
      against its declared budget, with nothing reported
- [X] T070 [US4] Look at all sixty-eight in sequence and confirm one visual treatment (FR-028) and that
      each shows its step. **No gate does this** (FR-031, contract C8); it is read by eye and the result
      is recorded in `quickstart.md`
- [X] T071 [P] [US4] Write `tests/unit/unit-imagery.test.ts` asserting that every step in the
      shipped unit has an image carrying both halves of its alternative text, and that every lesson
      has a cover (**FR-026**, **FR-027**). The model allows a step without an image; this unit does
      not
- [X] T072 [US1] Run `npm run check` and `npm run check:built`

**Checkpoint**: the unit is complete and illustrated.

---

## Phase 7: User Story 5 — the placeholder is gone (Priority: P3)

**Goal**: nothing shipped is a stand-in.

**Independent Test**: search the shipped content for the placeholder identifiers and find none.

- [X] T073 [US5] Remove the placeholder unit, lesson and decoration from `src/content/course.ts` and
      confirm no shipped content refers to `placeholder-step` (FR-032)
- [X] T074 [US5] Prove the first wrong order of research D9: remove
      `public/assets/line-art/placeholder-step.svg` **while** a step still refers to it, confirm the
      build fails with `R-UNKNOWN-ASSET`, restore
- [X] T075 [US5] Prove the second wrong order: remove the asset after content stops referring to it
      but **without** regenerating the manifest, confirm `npm run imagery:check` fails with
      `asset "placeholder-step" is declared at ..., where there is no file`, restore
- [X] T076 [US5] Remove the asset in the right order and regenerate the manifest with
      `npm run imagery:check -- --write`, so `src/content/assets.ts` declares the unit's sixty-eight
      and nothing else (FR-033)
- [X] T077 [US5] **Confirm `tests/fixtures/sample-course.ts` still passes untouched.** It declares
      its own manifest and needs no file on disk. If it fails, something real broke: say so rather
      than editing the fixture to make it green
- [X] T078 [US5] Run `npm run check` and `npm run check:built`

**Checkpoint**: one unit, no stand-ins.

---

## Phase 8: Polish & cross-cutting concerns

- [X] T079 Confirm no text in the unit promises income, implies scarcity, or carries a countdown,
      review count or testimonial, in either language (**FR-006**, constitution VI)
- [X] T080 Assert the claims register never reaches a learner: confirm no row's claim text appears
      anywhere in `out/` (**FR-014**). The register lives in `specs/` and is imported by nothing,
      so this should pass by construction — which is worth confirming rather than assuming
- [X] T081 Confirm `claims.md` holds fifty rows or fewer (FR-015, SC-008). If it does not, reduce
      the unit rather than splitting the register or raising the limit
- [X] T082 [P] Build the side-by-side table of every safety string, English and Spanish on the same
      row, for the pull request body. The author wrote both halves, so this is a review surface and
      not a check (FR-025, research D7)
- [X] T083 [P] Document the unit in `docs/DEVELOPMENT.md`: where lessons live, how to add one, what
      the claims register is for, and what the gates do not cover
- [X] T084 [P] Update `CLAUDE.md` with the facts about this unit that are easy to get wrong: the
      derived warning rather than a `Hazard` member, edibility never inferred along a recipe, the
      pairs of decorations, and the register's limits
- [X] T085 [P] Mark spec 006 complete in `docs/ROADMAP.md` and record what the imagery actually cost
      against what was declared
- [X] T086 Run the quickstart scenarios in `specs/006-course-content/quickstart.md` §1 to §7 and §9,
      and record the results there, including that §8 was run and what it cost
- [X] T087 Measure `npm run check` and `npm run check:built` against the T001 baselines of
      11,415 ms and 3,949 ms, and record both in `plan.md`
- [X] T088 Review the unit on a phone at 375 pixels in both locales: reading order, touch targets,
      no horizontal scroll, and the three warnings legible beside an inedible decoration
- [X] T089 Open the pull request against `main`, laid out for the review order in research D10: the
      claims register first, then the safety strings side by side, then the images, then the prose.
      State what the gates prove, what they cannot, and what the imagery cost. Do not merge

---

## Dependencies & Execution Order

### Phase dependencies

- **Setup (Phase 1)**: no dependencies
- **Foundational (Phase 2)**: blocks every story; no lesson can name what is not declared
- **US3 (Phase 3)**: needs Phase 2 for the inedible decorations. **Deliberately before the content**
- **US2 (Phase 4)**: needs Phase 2 for the decorations its `where` column resolves against.
  **Deliberately before the content**, so every claim is written against a live gate
- **US1 and US4 (Phases 5 and 6)**: need Phases 2, 3 and 4. Phase 6 needs Phase 5, and **T065
  onwards needs T046 answered**
- **US5 (Phase 7)**: needs Phase 6, because the placeholder cannot leave until real images exist
- **Polish (Phase 8)**: needs everything

### The one place this stops for a person

**T046.** Eight images exist and sixty are not yet bought. The maintainer accepts or rejects the
style before another cent is spent. No task after T046 may run until it has an answer.

### Parallel opportunities

- T002 and T003 are different files
- T007 is independent of T006 within the same file, so sequence them rather than parallelising
- T009, T012, T013 and T026 are separate test files
- T083 to T085 are three different documents; T082 writes a table for the pull request body

---

## Implementation strategy

### MVP

Phases 1 to 5: the vocabulary, both guards, two lessons and eight images. That is a unit a learner
can use and a reviewer can check, for eight cents.

### Incremental delivery

1. Phase 2 → the model's first inedible material.
2. Phase 3 → nothing inedible can reach a learner unwarned.
3. Phase 4 → no claim can be written without a trail.
4. Phase 5 → two lessons, and the style settled cheaply.
5. Phase 6 → the rest of the unit.
6. Phase 7 → the placeholder leaves.

### Notes

- Commit per phase, not per task.
- Do not open a phase on a red gate, and do not commit on one; amend if a gate goes red after a
  commit.
- Spanish first, English as its own text, every time.
- An unsupported claim is not a failure. It is the expected outcome for cold porcelain, and the
  honest response is an observable test rather than a borrowed number.

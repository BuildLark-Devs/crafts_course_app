# Tasks: Practice checkpoints

**Branch**: `010-practice-checkpoints` | **Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)
**Design**: [research.md](./research.md) · [data-model.md](./data-model.md) ·
[contracts/checkpoints.md](./contracts/checkpoints.md) · [quickstart.md](./quickstart.md)

## Format: `[ID] [P?] [Story] Description`

`[P]` marks a task that touches files no other incomplete task touches. `[US1]` to `[US5]` map to the
specification's user stories. Setup, foundational and polish tasks carry no story label.

## Path Conventions

Paths are repository-relative. `src/core` imports nothing, `src/engine` imports `core`, `src/ui`
imports `core` and `engine` but never `content`, and `src/app` is the only importer of `src/content`.

## The money, and the one place it stops

This feature needs **twelve images at $0.01 each: $0.12.** `imagery/budgets.json` and the table in
`docs/ROADMAP.md` **already declare exactly that**, and the total of 140 images and $1.40 already
includes it, so **no budget file is edited by this feature at all**. Phase 5 puts the choice of fault
and the cost in front of the maintainer and **stops**. Nothing is generated and no prompt is written
until the maintainer answers. The credential is read by the authoring tool through Node's own
`--env-file`; it is never seen, printed, logged or committed.

---

## Phase 1: The model, and the content that satisfies it

**Goal**: a checkpoint can be declared, cannot be declared wrongly, and every lesson has one.

**Why the content is in this phase**: a required field with nothing behind it is a red branch, and this
project does not leave a failing commit. The checkpoints written here hold **text questions only** —
the comparison each needs arrives in phase 6 with its pictures, and `R-CHECKPOINT-NO-COMPARISON`
arrives with it, because until then no checkpoint has one and the rule would fail every build.

- [X] T001 Create `src/core/content/checkpoint.ts` declaring `CheckpointOption` with, verbatim from [data-model.md](./data-model.md): `id: EntityId` — "Unique within its question, enforced by `R-DUPLICATE-OPTION`. Unique only there: two questions may both have an option called `too-dry`"; `label: LocalisedText` — "A required half per locale, neither blank"; `reason: LocalisedText` — "**Required on every option, not only the wrong ones.** A learner who guessed right still needs to know why"
- [X] T002 Declare `ComparisonOption` in `src/core/content/checkpoint.ts` extending `CheckpointOption` with `image: StepImage`, required — "The type `Lesson.cover` and `Decoration.image` already use: a required `asset` that must resolve in the manifest, enforced by `R-UNKNOWN-ASSET`, and a required `alt` per locale with neither half blank, enforced by `R-EMPTY-TEXT`. **No third type of the same shape is created**"
- [X] T003 Declare the question union in `src/core/content/checkpoint.ts`: the shared `id` ("Unique within its checkpoint, enforced by `R-DUPLICATE-QUESTION`. It is what the stored record holds, so renaming one forgets that a learner answered it"), `step: number` ("A step position its own lesson has, enforced by `R-QUESTION-STEP-UNKNOWN`. Positive integer"), `prompt: LocalisedText`, `answer: EntityId` ("The identifier of one of its own options... **Exactly one correct answer exists by construction**: there is no correctness flag to set on none or on all"), then `TextQuestion` with `kind: 'text'` and `options: readonly [CheckpointOption, CheckpointOption, ...CheckpointOption[]]`, and `ComparisonQuestion` with `kind: 'comparison'` and `options: readonly [ComparisonOption, ComparisonOption]`
- [X] T004 Declare `Checkpoint` in `src/core/content/checkpoint.ts` with `questions: readonly [CheckpointQuestion, ...CheckpointQuestion[]]` — "**At least one question, enforced by the type and not by a rule.** At most three, enforced by `R-CHECKPOINT-TOO-LONG`" — and nothing else: no title, no score, no pass mark, no retry count, no time, "so there is nowhere an author could put one"
- [X] T005 Export the new types from `src/core/content/index.ts` and `src/core/index.ts`
- [X] T006 Add `checkpoint: Checkpoint` to `src/core/content/lesson.ts`, **required**, with the comment recording that **no field this feature adds is optional**, so `specs/002-content-model/data-model.md` needs no row
- [X] T007 Give the fixture a checkpoint in `tests/fixtures/sample-course.ts`, keeping rule R6: the fixture imports `core` only
- [X] T008 [P] Write the checkpoint for `src/content/course/fondant-conditioning.ts`: one to three text questions, each naming a step that lesson has, each option with a reason in both languages
- [X] T009 [P] Write the checkpoint for `src/content/course/cold-porcelain-making.ts`
- [X] T010 [P] Write the checkpoint for `src/content/course/colour-basics.ts`
- [X] T011 [P] Write the checkpoint for `src/content/course/cutting-cleanly.ts`
- [X] T012 [P] Write the checkpoint for `src/content/course/basic-shapes.ts`
- [X] T013 [P] Write the checkpoint for `src/content/course/simple-figure.ts`
- [X] T014 Add contract C1's five assertions to `tests/types/unrepresentable.ts`: a checkpoint with no question, a text question with one option, a comparison with three options, a comparison option with no `image`, and an option with no `reason`. **These are assertions, not suppressions**: each `@ts-expect-error` fails the type gate if the line below it stops being an error, and a directive that stops erroring means something unsafe became representable
- [X] T015 Run `npx vitest run tests/unit/optional-fields-documented.test.ts` and confirm it passes **with an empty `git diff --stat`** on it and on `specs/002-content-model/data-model.md`. If it fails, something was declared optional and data-model.md was contradicted
- [X] T016 Run `npm run check` and `npm run check:built`. Both green

---

## Phase 2: The rules, and the two loops that have been short twice

**Goal**: everything a type cannot refuse is refused by name.

- [X] T017 Create `src/core/validation/rules/checkpoints.ts` with `R-ANSWER-NOT-AN-OPTION` at `severity: 'error'`, naming the lesson, the question and the answer
- [X] T018 Add `R-DUPLICATE-OPTION` to `src/core/validation/rules/checkpoints.ts`, naming the question and the identifier, with the comment saying why `R-DUP-ID` is not it: that rule enforces identifiers unique within a kind across the whole content, and an option's is unique only within its question
- [X] T019 Add `R-DUPLICATE-QUESTION` to `src/core/validation/rules/checkpoints.ts`, naming the lesson and the identifier
- [X] T020 Add `R-QUESTION-STEP-UNKNOWN` to `src/core/validation/rules/checkpoints.ts`, naming the lesson, the question and the position
- [X] T021 Add `R-CHECKPOINT-TOO-LONG` to `src/core/validation/rules/checkpoints.ts`, naming the lesson and the number found. Three is the only testable form of the roadmap's word *short*
- [X] T022 Register the five rules in `src/core/validation/rules/index.ts`
- [X] T023 Add a loop for comparison option pictures to `assetsExist` in `src/core/validation/rules/assets.ts`, with a comment recording that **this is the third time this rule has been found short for the same reason**: spec 006 added lesson covers, spec 009 added decoration pictures and the build passed with an unknown asset until it did, and the rule enumerates reference sites so every new asset reference is a new loop here
- [X] T024 Add loops to `nonEmptyText` in `src/core/validation/rules/structure.ts` for the four new text sites — a question's `prompt`, an option's `label`, an option's `reason` and a comparison picture's `alt` — with the same third-occurrence comment
- [X] T025 Write `tests/unit/checkpoint-rules.test.ts`: each of the five rules fires by name on a broken fixture, **and does not fire on a sound one**, so no rule can pass by reporting everything
- [X] T026 Break refusal 7 against the real content: point a question's `answer` at an identifier none of its options has, run `npm run check`, confirm `R-ANSWER-NOT-AN-OPTION` names the lesson, the question and the answer, restore, record what it printed
- [X] T027 Break refusal 8a: give two options of one question the same `id`, confirm `R-DUPLICATE-OPTION` fires by name, restore, record
- [X] T028 Break refusal 8b: give two questions of one checkpoint the same `id`, confirm `R-DUPLICATE-QUESTION` fires by name, restore, record
- [X] T029 Break refusal 9: point a question's `step` at position 99, confirm `R-QUESTION-STEP-UNKNOWN` names the lesson, the question and the position, restore, record
- [X] T030 Break refusal 10: give one checkpoint four questions, confirm `R-CHECKPOINT-TOO-LONG` names the lesson and the number, restore, record
- [X] T031 Record in `src/core/validation/rules/checkpoints.ts` why `R-CHECKPOINT-NO-COMPARISON` is **not** in this phase: until phase 6 no checkpoint has a comparison, so the rule would fail every build — spec 007's lesson that a check which cannot resolve anything yet cannot join lint before the thing it checks exists
- [X] T032 Run `npm run check` and `npm run check:built`. Both green

---

## Phase 3: The record, and the one line outside this feature

**Goal**: what a learner answers correctly survives a reload, survives another tab, and goes when they
clear everything.

- [X] T033 Declare `CheckpointAnswers` in a new `src/engine/checkpoints.ts`, beside `ProgressRecord`'s home in `position.ts`: `{ lessons: Record<string, readonly string[]> }`, "Keyed by lesson identifier. The value is the identifiers of that lesson's questions **answered correctly**, as a set"
- [X] T034 Implement `mergeAnswers(a, b)` in `src/engine/checkpoints.ts`: for every lesson in either, the union of their question identifiers. Pure — no storage, no browser, no clock — and export both from `src/engine/index.ts`
- [X] T035 [P] Write the union half of `tests/unit/checkpoint-answers.test.ts`: no identifier present in either argument is absent from the result, asserted over records that each hold what the other lacks
- [X] T036 Break contract C3's refusal 2: make `mergeAnswers` return `b` instead of the union, confirm the test fails naming the identifier that was lost, restore, record what it printed
- [X] T037 Create `src/ui/checkpoint-answers.ts` with **its own copy of `storage()`** — four lines, returning `undefined` when `localStorage` throws on the property itself — plus `readAnswers`, `recordCorrect` (read, merge, write; never replace), `clearCheckpointAnswers` and `subscribeToAnswers`, under the key `crafts-course.checkpoints.v1`. **It imports nothing from `lesson-progress.ts`**: T038 makes that module import this one, and importing back would be a cycle the dependency gate refuses (research D2)
- [X] T038 Add one import and one line to `clearAllProgress` in `src/ui/lesson-progress.ts`. **This is the only change this feature makes outside its own files.** The guarantee belongs to the function named *clear all progress*, not to the component that calls it, or any other caller clears half of it
- [X] T039 Add to `tests/unit/checkpoint-answers.test.ts`: `clearAllProgress()` removes the checkpoint key, and `crafts-course.locale` is untouched
- [X] T040 **Prove T039 load-bearing and the old test incapable of it.** Remove the line from `clearAllProgress`, run `tests/unit/checkpoint-answers.test.ts` and confirm it fails, run `tests/unit/progress-store.test.ts` and confirm `never touches a key belonging to another version` **still passes** — it calls `clearAllProgress` and asserts three other-version keys are byte for byte what they were, and knows nothing about this key. Restore the line and record what each printed
- [X] T041 [P] Add to `tests/unit/checkpoint-answers.test.ts`: a record this feature cannot parse is left **byte for byte** alone and the learner is treated as having answered nothing (FR-030e)
- [X] T042 [P] Add contract C4's refusal 3: answering wrongly leaves the stored bytes unchanged. **A wrong answer is stored nowhere**, which is what makes the record incapable of describing how anybody failed
- [X] T043 [P] Add contract C4's refusals 4 and 5: the stored bytes hold no date, no epoch, no field named for a clock, no count, no score and no chosen option — the same scan `tests/unit/progress-store.test.ts` runs over its own record
- [X] T044 [P] Add the two-tab case: two records written through `recordCorrect`, each holding what the other lacks, both surviving. There is deliberately nothing to call wrongly
- [X] T045 Write the parity test for the duplicated `storage()`: give both `src/ui/lesson-progress.ts` and `src/ui/checkpoint-answers.ts` a `localStorage` that throws on the property itself and confirm **both answer nothing rather than propagating**. Say in the test that it **cannot** make a future fix to one copy reach the other, and that this limit is the row the honest table carries for it
- [X] T046 Run `npx vitest run tests/unit/progress-store.test.ts` **before editing anything in this phase** and record that it passes
- [X] T047 Run `npx vitest run tests/unit/progress-store.test.ts` again and confirm it **passes untouched**, with an empty `git diff --stat` on that file. If it fails, something wrote to spec 007's record and the fix is this feature's derivation, **never the test**
- [X] T048 Run `npm run check` and `npm run check:built`. Both green

---

## Phase 4: The check a learner reads, answers and is never stopped by (US1, US2, US3, US4) 🎯 MVP

**Goal**: the whole feature except the pictures.

**Independent test**: open a lesson's checkpoint in both languages, answer every option of every
question, reload, disable scripts and reload again, and walk the course without answering anything.

- [X] T049 [US1] Implement `checkpointQuestions(lesson: Lesson): readonly QuestionView[]` in `src/engine/checkpoints.ts`. Options **in declared order**; each option view carrying its `id`, `label`, `reason`, `image` where it has one, and **`isAnswer`, already resolved**, so `src/ui` never compares an identifier with an answer. Takes a `Lesson` — **not a `Course`**, which is more than it needs, and **not a `ContentBundle`**, which lives under `src/core/validation` and carries an asset manifest it has no use for
- [X] T050 [US1] Export `checkpointQuestions` and `QuestionView` from `src/engine/index.ts`
- [X] T051 [US1] Write `tests/unit/checkpoint-questions.test.ts` with **contract C2's count guard first**: the number of question views equals the number of questions the lesson declares and the number of option views equals the number of options, asserted **before** anything about order, `isAnswer` or contents. Spec 008 added such a guard before asserting an order and spec 009 before asserting a narrowing; both times the alternative was an assertion that examined nothing
- [X] T052 [US1] **Prove the count guard load-bearing**: drop the last question from the engine's mapping, run the test, confirm the count guard fails **while the order and `isAnswer` assertions still pass**, restore, record what it printed
- [X] T053 [US2] Add the eleven keys to `MESSAGE_KEYS` in `src/core/i18n/keys.ts`, **inside the array**: `checkpoint.title`, `checkpoint.intro`, `checkpoint.open`, `checkpoint.backToLesson`, `checkpoint.aboutStep`, `checkpoint.showAnswer`, `checkpoint.correct`, `checkpoint.incorrect`, `checkpoint.answerIs`, `checkpoint.alreadyRight`, `checkpoint.remembered`. Record in the comment that `storage.cannotSave` and every `hazard.*` and `safety.*` key are **reused and never re-worded**
- [X] T054 [US2] [P] Write the English values in `src/content/messages/en.ts`. `checkpoint.aboutStep` and `checkpoint.answerIs` carry parameters and are each **one unit**: *About step {position}* is not *About step* joined to a number
- [X] T055 [US2] [P] Write the Spanish values in `src/content/messages/es.ts`
- [X] T056 [US2] Blank the Spanish half of one new key, confirm `tests/unit/catalogue-completeness.test.ts` fails **naming that key per locale** while the English test goes on passing, restore, record what it printed
- [X] T057 [US2] [P] Add a test asserting that **no new key's value contains a digit**, so no key counts anything. Say in the test what it is worth: *you got most of these* contains no digit, and that half is in the honest table
- [X] T058 [US1] Create `src/app/checkpoints.ts` resolving every question into plain values for the component — `localise` over each `LocalisedText`, `assetHref` and the manifest's width and height for each comparison picture, and the resolved message strings. This is the only layer that sees both the content and the catalogue
- [X] T059 [US1] Add `checkpointAddress(locale, lessonId)` to `src/app/addresses.ts`, returning `/{locale}/lesson/{lessonId}/checkpoint`: no unit segment, for the reason spec 004 settled, and **no question position**, because FR-024 requires that adding or removing a question change no address
- [X] T060 [US1] Create `src/app/(localised)/[locale]/lesson/[lessonId]/checkpoint/page.tsx`, with `generateStaticParams` enumerating locale × **every lesson, unfiltered**. Say in the comment that no filtering is needed because the field is required — unlike spec 009's occasion route, which had to enumerate only the occasions some design declares
- [X] T061 [US4] Offer the checkpoint from the lesson page in `src/app/(localised)/[locale]/lesson/[lessonId]/page.tsx`, reachable in one step
- [X] T062 [US4] Offer the checkpoint on the last step, **beside** the control that finishes the lesson and never in place of it, in the step page
- [X] T063 [US3] Create `src/ui/CheckpointView.tsx` as a `'use client'` component taking plain values only. **Before mount, and therefore in the built bytes**: every question, its prompt, its step reference, its options with their labels, its pictures, and **a disclosure per question** holding the answer and every reason
- [X] T064 [US2] Render the chooser in `src/ui/CheckpointView.tsx` **only after mount**, with the feedback for the option chosen: whether it is the one the course would choose, and that option's reason
- [X] T065 [US2] On an option that is not the answer, also render the answer's reason, so the learner is not left to search for it (FR-017)
- [X] T066 [US1] Read the answered set in `src/ui/CheckpointView.tsx` after mount, from `src/ui/checkpoint-answers.ts`, and subscribe to the other tab. **Not in `src/app`**: spec 009's phase 8 put a derivation there, built it, and found the flag `false` for every design and the label only inside the script payload of `out/en/designs.html` and never once in the markup
- [X] T067 [US3] [P] Create `src/ui/checkpoint.module.css` with `min-height: var(--touch-min)` on every control. No gate measures a touch target: jsdom does no layout, and 44 by 44 pixels is checked by hand at 375 pixels
- [X] T068 [US1] Export `CheckpointView` and its props type from `src/ui/index.ts`
- [X] T069 [US1] Update `tests/unit/player-surface.test.ts` from **seventeen names to eighteen**. The list is `.sort()`ed, so `CheckpointView` goes in **alphabetical and not chronological** position. **Loosening the test instead of updating its list would destroy the only thing it does**
- [X] T070 [US3] Write `tests/built/checkpoint-pages.test.ts` starting with **the coverage guard**: per locale, forty-eight step pages and six checkpoint pages exist in `out/`, asserted **before** anything about their bytes
- [X] T071 [US3] Add to `tests/built/checkpoint-pages.test.ts`: the markup contains a `<details>` per question, every prompt, every option label and every reason, in both locales. Strip `<script>` and `<title>` — the false positives `tests/built/built-pages.test.ts` documents
- [X] T072 [US3] Add the **no-chooser assertion**: within the checkpoint's own region the markup contains **no `<input`, no `<button` and nothing `disabled`**. Record in the test why it is scoped to the region: a lesson page already carries a keep-awake button and a finish control, so a page-wide assertion would be hostage to whatever the layout adds next and would be loosened by whoever hit it
- [X] T073 [US3] **Prove T072 load-bearing**: render the chooser the ordinary way so it reaches the built HTML, run `npm run check:built`, confirm the failure names `<input`, put the after-mount rendering back, record what it printed. **A control in the built bytes is a control a learner without scripts can click** — spec 009's T066 is the precedent
- [X] T074 [US2] [P] Write `tests/unit/checkpoint-view.test.tsx`: choosing the answer shows its reason; choosing any other option shows that option's reason **and** the answer's; changing the answer four times leaves nothing counting; a question answered correctly on a previous visit shows as answered correctly and one answered incorrectly shows unanswered
- [X] T075 [US4] [P] Test that nothing is gated: with no answers stored, every lesson, step, design and template address is still produced, and no page states that anything was skipped
- [X] T076 [US4] [P] Test that **no step address changed**: the step pages in `out/` are the same forty-eight per locale they were, and no path puts `checkpoint` inside a `step` segment
- [X] T077 [US1] [P] Where storage is unavailable, show the sentence the course already has — `storage.cannotSave` — and test that the checkpoint still works for the whole visit. **Not a second wording of it** (FR-021a)
- [X] T078 [US2] [P] Test that the checkpoint writes no second wording of any safety caution: every `hazard.*` and `safety.*` string a checkpoint shows is the one the course already states, word for word (FR-022)
- [X] T079 [US1] Run `npm run check` and `npm run check:built`. Both green

---

## Phase 5: The choice, the cost, and the stop

**Goal**: the maintainer settles what the twelve pictures show and whether $0.12 is spent, before
anything exists that could spend it.

- [ ] T080 Put the shortlist of candidate faults from [spec.md](./spec.md) in front of the maintainer, one row per lesson, drawn from what each lesson's own steps and tips already warn about, and ask which fault each comparison shows
- [ ] T081 Quote the cost in the same message: **twelve pictures at $0.01 each, $0.12**, that `imagery/budgets.json` and the roadmap's table already declare exactly that so **no budget file is edited**, and that the cost does not depend on which fault is chosen — it is twelve pictures whatever they show
- [ ] T082 **END THE TURN HERE.** Write no prompt, prepare no run, generate nothing. Phase 6 does not open until the maintainer has answered

---

## Phase 6: The mistake, photographed (US5)

**Goal**: each lesson's checkpoint holds one comparison, showing the fault the maintainer named.

**Independent test**: six comparisons, twelve pictures, each pair matched; and the rule that requires
one fires when a checkpoint has none.

- [ ] T083 [US5] Write `specs/010-practice-checkpoints/faults.md` recording the maintainer's choice: which fault each lesson's comparison shows, in their words, **before any prompt exists** (FR-036a)
- [ ] T084 [US5] Write `specs/010-practice-checkpoints/prompts.md` from `faults.md`, following spec 006's and spec 009's precedent: the style preamble, the twelve prompts in a table, the prohibitions each with its reason, and the plain statement that **a picture of the wrong fault passes every automated check there is**
- [ ] T085 [US5] Run `npm run imagery:generate -- --dry-run` for one prompt and confirm the quote reads one image, the model, $0.01 and *charged to spec 010*
- [ ] T086 [US5] Generate the twelve pictures as `echo y | npm run imagery:generate -- …`. **`imagery:generate` has no `--yes` flag** and its confirmation reads stdin: spec 009 ran it six times in a non-terminal where it read EOF, printed that it had declined and **exited 0**, so six runs looked successful while nothing had been generated and nothing spent. The maintainer's answer in chat is the authority for that yes. The credential is read by the tool through Node's own `--env-file` and is never seen, printed, logged or committed
- [ ] T087 [US5] Read `imagery/ledger.jsonl` and confirm **twelve entries for spec 010, $0.12 incurred against $0.12 quoted, all `delivered`**. If the cost comes out different from the quote, **say so plainly rather than continuing**
- [ ] T088 [US5] Confirm `imagery/origins.json` holds twelve new `generated` declarations, taking it from 64 to **76**
- [ ] T089 [US5] Run `npm run imagery:check -- --write` to regenerate `src/content/assets.ts`, confirm **72 photographs and 4 line-art drawings**, then run `npm run imagery:check` and confirm it agrees with disk and ledger field by field
- [ ] T090 [US5] Add one comparison question to each of the six checkpoints in `src/content/course/*.ts`, each with exactly two `ComparisonOption`s, each carrying its picture and alternative text in both languages
- [ ] T091 [US5] Add `R-CHECKPOINT-NO-COMPARISON` to `src/core/validation/rules/checkpoints.ts` and register it, **now that it has something to resolve**
- [ ] T092 [US5] Break it: remove one checkpoint's comparison, confirm `R-CHECKPOINT-NO-COMPARISON` names the lesson, restore, record what it printed
- [ ] T093 [US5] Write `tests/unit/checkpoint-pictures.test.ts` with **the coverage guard first**: twelve comparison pictures resolve and six questions are comparisons, asserted **before** the aspect-ratio assertion. That assertion must say **in its own words** that it is necessary and nowhere near sufficient — a picture of the wrong fault passes it, and so does the right fault photographed from across the room
- [ ] T094 [US5] Point a comparison option's picture at an asset nothing declares, run `npm run check`, confirm `R-UNKNOWN-ASSET` names the lesson, the question and the asset, restore, record. **In spec 009 the build passed on exactly this until the loop was added**
- [ ] T095 [US5] Blank the Spanish half of a prompt, an option label, an option reason and a comparison picture's alternative text, confirm `R-EMPTY-TEXT` fires **per locale** naming each, restore, record. **Spec 009's blank Spanish alternative text passed the build for the same reason**
- [ ] T096 [US5] Extend `tests/built/checkpoint-pages.test.ts` to assert every comparison picture reaches `out/` at the manifest's path
- [ ] T097 [US5] Run `npm run check` and `npm run check:built`. Both green

---

## Phase 7: Polish & Cross-Cutting Concerns

No story. Includes the two things only a person can do.

- [ ] T098 Run quickstart §1 by hand against `npm run dev`: every lesson has a checkpoint in both locales, one to three questions, each naming a step that lesson has. Record what it showed
- [ ] T099 [P] Run quickstart §2: the answer's reason, a wrong option's own reason **and** the answer's, and four changes of mind with nothing counting them. Record what it showed
- [ ] T100 Run quickstart §3, **including disabling JavaScript and reloading**: every question, every option, the answer and every reason reachable through the disclosure, and **no way to choose an option at all** — not disabled, not inert, none. Read the markup, not only the page. Record what it showed
- [ ] T101 [P] Run quickstart §4: the whole course walked without answering anything, nothing gated, nothing saying something was skipped, and a checkpoint opened before its lesson. Record what it showed
- [ ] T102 Run quickstart §5: answer one question correctly and one wrongly, reload, then read `crafts-course.checkpoints.v1` in the browser's storage inspector and confirm it holds question identifiers and **no date, no timestamp, no attempt count, no score and no chosen option**, and that `crafts-course.progress.v2` is exactly what it was. Then **the two-tab case**: answer a different question in a second tab and confirm both answers survive
- [ ] T103 [P] Run quickstart §6: clear all progress and confirm the checkpoint key is gone, the progress key is gone, `crafts-course.locale` is untouched, and every question shows unanswered
- [ ] T104 [P] Run quickstart §7: block storage for the site and confirm the check still works for the whole visit and says so with **the sentence the course already has**
- [ ] T105 **A person's judgement, and no gate replaces it.** Run quickstart §8: look at the twelve pictures, six pairs, beside the sixty that exist, and confirm each pair shows **the fault `faults.md` names** and is **a matched pair** — the same subject, the same framing, the same distance, differing in the fault. If one is wrong, regenerate it in place and tell the maintainer that the regeneration is a further charge against a budget declared for twelve
- [ ] T106 **A person's judgement.** Run quickstart §9: read the eleven new strings and every prompt, option label and reason in both languages, and confirm the Spanish carries the same care and that **nothing reads as a verdict**
- [ ] T107 Add a **Practice checkpoints** section to `CLAUDE.md` in the style of the existing ones, recording: that the answer is named by the option's identifier so two classes of mistake have no shape; that the record is a set of identifiers under its own key, outside the `crafts-course.progress.` prefix, which `legacyKeys` sweeps and `migrateLegacy` reads as spec 004 records; that `checkpoint-answers.ts` keeps its own `storage()` because the reset's import fixes the direction and importing back would be a cycle; that `R-CHECKPOINT-NO-COMPARISON` could not exist before the pictures; and that the built assertion is scoped to the checkpoint's region and why
- [ ] T108 Record every deviation from the plan in [plan.md](./plan.md), in the style of specs 005 to 009, including anything found by breaking a check rather than by reasoning
- [ ] T109 Measure both gates against the baselines of **16,468 ms** and **6,494 ms**, confirm the dependency list is still exactly `next`, `react`, `react-dom`, and confirm the `overrides` block from PR #11 is untouched
- [ ] T110 Mark every task `[X]`, confirm all eighteen success criteria are addressed or recorded as a person's judgement, and **open the pull request**

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1** depends on nothing. The types and the content land together, so the branch is never red.
- **Phase 2** depends on phase 1: a rule about a checkpoint needs a checkpoint to read.
- **Phase 3** depends on phase 1 for the question identifiers the record holds, and on nothing else. It
  touches no file phase 2 touches.
- **Phase 4** depends on phases 1 and 3: the engine needs the model, and the component reads the record.
- **Phase 5** depends on phase 4 only for having nothing left to do before the money.
- **Phase 6** depends on **the maintainer's answer** and on phase 2 for the rules file it extends.
- **Phase 7** depends on everything.

### User Story Dependencies

US1, US2, US3 and US4 are delivered together in phase 4 and are not independent of each other: the
same component renders the questions (US1), the feedback (US2), the disclosure (US3) and the links
(US4), and splitting it would put FR-033's rule in two places. US5 is independent of all of them and
could be dropped without breaking any: the checkpoints would simply hold text questions only.

### Parallel Opportunities

T008 to T013 are six independent files. T035 with T041 to T044. T054 with T055. T074 with T075,
T076, T077 and T078. T099 with T101, T103 and T104 are independent walkthroughs.

## Implementation Strategy

**MVP is phase 4**, which is four of the five user stories and the whole feature except the pictures.
Stopping there would ship checkpoints that work, remember what a learner got right, read without
scripts and gate nothing — missing only the photograph of the mistake.

**The one irreversible step is phase 6's generation.** Everything before it can be undone by `git
checkout`. Phase 5 exists to make that step deliberate.

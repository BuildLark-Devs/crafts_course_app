# Research: Practice checkpoints

**Feature**: spec 010 | **Date**: 2026-12-30 | **Branch**: `010-practice-checkpoints`

Eleven decisions, each with what it rejected. Everything here was checked against the repository
rather than remembered.

## D1 — The engine is handed a lesson, and hands back questions whose parts are already in order

**Decision.** `src/engine/checkpoints.ts` exports `checkpointQuestions(lesson: Lesson): readonly
QuestionView[]`. A `QuestionView` carries the question's identifier, the step it checks, its kind, its
prompt, and its options **in declared order**, each option carrying its label, its reason, its picture
where it has one, and **`isAnswer`, already resolved**.

**Rationale.** This is `stepBlocks`' rule applied to a question: the interface is handed something
whose arrangement has been decided, never a thing to arrange. Resolving `isAnswer` in the engine means
exactly one place compares an option's identifier with the question's declared answer, and `src/ui`
never compares identifiers at all. The argument is a `Lesson` and nothing more: a checkpoint belongs
to one lesson, so a course would be more than the function needs and `ContentBundle` — declared in
`src/core/validation/types.ts` — would make the engine depend on the validator's vocabulary and carry
an asset manifest it has no use for, which is the mistake spec 009 avoided for `designEntries`.

**Alternatives considered.** Returning the question itself and letting the component read
`question.answer`: rejected, because then two places know how an answer is named, and a component that
receives an answer has a decision to make about where to put it. A `checkpointBlocks` function
returning a tagged list in the shape of `stepBlocks`: rejected as ceremony — a step's blocks are five
different *kinds* of thing that must not be reordered, while a question is a prompt and a list, and a
tagged union of two members buys nothing.

**The record's type and its merge live here too**, beside `ProgressRecord` in `position.ts`, because
spec 007 already put `summariseLessons` and `ProgressRecord` in the engine: a pure function over a
stored shape is engine work, and the thing that touches `localStorage` is not.

## D2 — The record: its own key, a set of identifiers, and a copy of four lines

**Decision.** `crafts-course.checkpoints.v1`, holding `{ lessons: { "<lessonId>": ["<questionId>",
…] } }` — the identifiers of the questions answered correctly, per lesson, and nothing else. The
storage lives in a new `src/ui/checkpoint-answers.ts`, which keeps **its own copy of `storage()`** and
its own parse, merge and subscribe.

**Rationale for the shape.** It is the only shape that follows spec 007's rule that every write reads,
merges and writes and no write replaces: two sets union, so two tabs cannot lose each other's work and
there is nothing to call wrongly. Storing the option a learner chose would be last-write-wins, which
discards a learner's latest thought as surely as discarding it on reload. A wrong answer is stored
nowhere, which makes the record structurally incapable of describing how anybody failed — FR-019 is
then a property of the data and not a promise about the interface.

**Rationale for the key.** The shape version is in the name, as spec 007 settled, so a reader only
ever opens its own key and never has to decide what to do with a record it cannot parse. It is
deliberately **not** under `crafts-course.progress.`: that prefix is swept by `legacyKeys`, which
returns every key under it whose suffix is not version-shaped, and `migrateLegacy` then reads each one
as a spec 004 lesson record. A checkpoint record sitting there would be read as a lesson's position,
or swept away, depending only on its suffix.

**Rationale for the copy.** `storage()` is four lines and returns `undefined` when `localStorage`
throws on the property itself, which some browsers do. Sharing it needs either an export from spec
007's module — widening its surface for this feature's convenience — or a third module, which is a
second change to a file this specification must not rewrite. Both are worse than four lines **once
D3's direction is fixed**: `lesson-progress.ts` must import this module's clearer, so importing back
would be a cycle the dependency gate refuses. The cost is a second place where one quirk is known, and
it is paid for with a parity test that calls both modules' readers with a `localStorage` that throws
and asserts both answer *nothing* rather than propagating. The test cannot make a future fix reach
both copies; that limit is in the honest table.

**What a test can establish.** That two sets union and neither write replaces the other
(`mergeAnswers` is pure). That a record this feature cannot parse is left byte for byte alone and the
learner is treated as having answered nothing. That the stored bytes contain no date, no epoch, no
field named for a clock, no count and no chosen option — the same scan spec 007 runs, over this
record's bytes.

## D3 — The reset: one line, one direction, and a test that the old one cannot be

**Decision.** `clearAllProgress` in `src/ui/lesson-progress.ts` gains one import and one line:
`clearCheckpointAnswers()`. **That is the only change this feature makes outside its own files.**

**Rationale.** FR-030d requires the reset to take this record with it, for the reason spec 007 gave for
the spec 004 keys: a reset that spares something leaves the course still knowing what a learner
deliberately destroyed. The guarantee has to belong to the function named *clear all progress*, not to
the component that happens to call it — otherwise any other caller, now or later, clears half of it.
The direction follows: the store imports the clearer, so the clearer must not import the store, which
is why D2 copies `storage()` instead of importing it.

**Which test proves it.** A new one in `tests/unit/checkpoint-answers.test.ts`.
`tests/unit/progress-store.test.ts` **cannot** prove it, and that is worth stating: its test
`never touches a key belonging to another version` writes `crafts-course.progress.v1`, `.v3` and
`.v10`, calls `completeStep`, `readRecord`, `clearLesson` and `clearAllProgress`, and asserts all
three are byte for byte what they were. It knows nothing about this record and will keep passing
whether the line is there or not. Removing the line must therefore fail the new test **and leave the
old one green**, which is how we will know the new one is load-bearing.

**Untouched.** `progress-store.test.ts` passes before phase 3 and after it with an empty
`git diff --stat`. If it fails, something wrote to spec 007's record and the fix is this feature's
derivation, never that test.

## D4 — What a type refuses, and what is left for a rule

**Decision.** Five things are made impossible to write down rather than refused at build time:

| Mistake | What makes it unrepresentable |
| --- | --- |
| A checkpoint with no question | `questions: readonly [CheckpointQuestion, ...CheckpointQuestion[]]`, the non-empty tuple `HazardousStep.hazards` already uses |
| A question with fewer than two options | `options: readonly [Option, Option, ...Option[]]` |
| A comparison with other than two options | `options: readonly [ComparisonOption, ComparisonOption]`, a fixed pair |
| A comparison option with no picture | `ComparisonOption` declares `image: StepImage`, required |
| A question with no correct answer, or with every answer correct | `answer: EntityId` names one option. There is no correctness flag to set wrongly, on none or on all |

**Rationale.** The project's habit since spec 002: make the invalid unrepresentable where a type can,
and fail the build by name where it cannot. Naming the answer rather than flagging it is the decision
that does the most work — it removes two whole classes of mistake, and leaves only *the name does not
match any option*, which is one rule.

**`Lesson.checkpoint` is required.** So no new field is optional, no row is needed in
`specs/002-content-model/data-model.md`, and `tests/unit/optional-fields-documented.test.ts` must stay
green with no edit. Required also removes a filter: `generateStaticParams` enumerates every lesson
rather than the lessons that have one, which is the second reason it beats optional (D6).

**Alternatives considered.** An `isCorrect: boolean` on each option: rejected as above. A `correct:
readonly EntityId[]` to allow several: rejected, because FR-009 says exactly one and a list that must
hold exactly one element is a rule pretending to be a type. A single `Question` type with an optional
image per option: rejected, because a comparison with one illustrated option and one bare one would be
representable and no gate would see it.

## D5 — Five rules, a ninth file, and two loops that have been short twice

**Decision.** `src/core/validation/rules/checkpoints.ts`, all at `severity: 'error'`:

| Identifier | Fires when | Message names |
| --- | --- | --- |
| `R-ANSWER-NOT-AN-OPTION` | the declared answer matches no option of its question | the lesson, the question and the answer |
| `R-DUPLICATE-OPTION` | two options of one question share an identifier | the question and the identifier |
| `R-DUPLICATE-QUESTION` | two questions of one checkpoint share an identifier | the lesson and the identifier |
| `R-QUESTION-STEP-UNKNOWN` | a question names a step position its lesson does not have | the lesson, the question and the position |
| `R-CHECKPOINT-TOO-LONG` | a checkpoint holds more than three questions | the lesson and the number found |

and, in phase 6, `R-CHECKPOINT-NO-COMPARISON` when a checkpoint holds no comparison question.

**Rationale for the ninth file.** The eight that exist are grouped by what they are about, not by how
they work. These five are about one new entity, and somebody asking why a checkpoint was refused
should not have to read a file about dangling references.

**Rationale for `R-DUPLICATE-OPTION` existing at all**, beside `R-DUP-ID`: that rule enforces
identifiers unique within a kind across the whole content. An option's identifier is unique only
within its question, and a question's only within its checkpoint, so neither is the same guarantee.

**The two loops.** `assetsExist` in `assets.ts` and `nonEmptyText` in `structure.ts` each enumerate the
places a reference or a text can appear. **Each has been found short twice, for the same reason both
times**: spec 006 added lesson covers, spec 009 added decoration pictures, and in spec 009 the build
passed with an asset nothing declares and with a blank Spanish alternative text until the loops were
added. A comparison picture is a new reference site; a prompt, an option label, an option reason and a
comparison picture's alternative text are four new text sites. **Both loops grow in phase 2, and the
third occurrence is recorded in the comment** rather than fixed quietly.

## D6 — The address carries the lesson and nothing else

**Decision.** `/{locale}/lesson/{lessonId}/checkpoint`. `generateStaticParams` enumerates locale ×
every lesson in the course.

**Rationale.** No unit segment, for the reason spec 004 settled: a lesson identifier is unique within
its kind, and a segment naming something that can change breaks every bookmark the day it changes. No
question segment, because FR-024 requires that adding or removing a question change no address — and a
question is exactly the kind of thing an author adds. `checkpoint` is a fixed segment under the
lesson, so it cannot collide with a step: steps live under `step/{position}` and a position is a
number.

**Every lesson, not a filtered list.** Spec 009's occasion route had to enumerate
`occasionsWithDesigns()` because an occasion nothing references must get no page. Here the field is
required, so there is nothing to filter and no rule needed to say so. That is the second dividend of
D4's decision.

**The guard that no step address changed.** A built test counts the step pages in `out/` — six lessons
of eight steps is forty-eight — and asserts that six checkpoint pages exist beside them, in both
locales, and that no path puts `checkpoint` inside a `step` segment. Spec 004's own built tests
continue to assert the step pages they always did, untouched.

## D7 — What renders before mount, and what the built bytes must not hold

**Decision.** One new component, `CheckpointView`, a client component taking plain values only.

**Before mount, and therefore in the built bytes**: every question, its prompt, its step reference, its
options with their labels, its pictures where it has them, and **a disclosure per question** whose
contents are the answer and every reason.

**After mount only**: the way to choose an option, and the feedback for the option chosen.

**Rationale.** `<details>` and `<summary>` are the one interactive element HTML gives for free, so the
whole check is readable with no scripts and nothing on the page is a control that cannot work — which
is FR-032 and FR-033 together. The reasons being in the built bytes for everyone is deliberate: hiding
them until an answer is chosen would be theatre, since the page the browser was sent contains them
either way, and spec 008 already settled that this course withholds nothing from a learner who has not
done the thing (there, measured; here, answered).

**What the built test asserts**, per locale, over the markup with `<script>` and `<title>` stripped —
the three false positives `built-pages.test.ts` documents:

- it **contains** a `<details>` per question, every prompt, every option label and every reason;
- within the checkpoint's own region it contains **no `<input`, no `<button` and nothing `disabled`**.

**The assertion is scoped to the checkpoint's region, and that is not timidity.** A page-wide
assertion would be hostage to any control the layout later adds — the lesson pages already carry a
keep-awake button and a finish control — and would then be loosened by whoever hit it, which is how an
assertion stops meaning anything. **It is proven load-bearing** by rendering the chooser the ordinary
way, running `npm run check:built`, and confirming the failure names `<input`, exactly as spec 009's
T066 did for `<select`.

**Where the answered set is read.** In the component, after mount, from
`src/ui/checkpoint-answers.ts`. Not in `src/app`: spec 009's phase 8 put a derivation there, built it,
and found the flag `false` for every design and the label only inside the script payload of
`out/en/designs.html` and never once in the markup. `src/app` owns the mapping — it hands the
component the lesson identifier and the resolved questions — and the browser owns the reading.

## D8 — Eleven keys, and the two sentences that are reused

**Added**, both locales: `checkpoint.title`, `checkpoint.intro`, `checkpoint.open`,
`checkpoint.backToLesson`, `checkpoint.aboutStep`, `checkpoint.showAnswer`, `checkpoint.correct`,
`checkpoint.incorrect`, `checkpoint.answerIs`, `checkpoint.alreadyRight`, `checkpoint.remembered`.

**Reused, never re-worded**: `storage.cannotSave` for a browser that cannot store anything (FR-021a) —
it already says *this browser cannot save your place*, which is the same fact about the same browser —
and every `hazard.*` and `safety.*` key where a question concerns a step that declares a hazard
(FR-022). FR-010b of spec 009 is the precedent: a learner must not meet one sentence about a blade in
a lesson and a different one in a checkpoint.

**`checkpoint.aboutStep` and `checkpoint.answerIs` carry parameters and are each one unit.** *About
step {position}* is not *About step* joined to a number, and the sentence introducing the answer's
reason is not a label joined to a reason. Spec 003 recorded, and specs 007, 008 and 009 each confirmed
by running it, that `check-no-hardcoded-text.mjs` reports `{t(a)}{' '}{t(b)}` and says nothing about
`{t(a)} {t(b)}` — so this half is the maintainer's eye and it is in the honest table, not claimed as
checked.

**No key counts anything.** There is no *n of m*, no *you got k right*, and no key whose value contains
a digit. A test can assert that last part over the new keys, and it is worth exactly what it says.

## D9 — The pictures: the choice first, the cost once, the spend last

**Decision.** Phase 5 puts the shortlist — already in the specification, one row per lesson — in front
of the maintainer together with the cost, **twelve pictures and $0.12**, and ends the turn. Phase 6
writes `faults.md` from the answer, then `prompts.md`, then generates.

**Why the choice and the cost are one stop.** The cost does not depend on which fault is chosen: it is
twelve pictures whatever they show. Asking twice would be ceremony, and FR-036a's requirement — that a
person settles the subject before any prompt exists — is satisfied because the prompts are written in
the next phase, after the answer.

**The run.** `imagery:generate` has **no `--yes` flag**, and its confirmation reads stdin. Spec 009 ran
it six times in a non-terminal, where it read EOF, printed that it had declined, and **exited 0** — so
six runs looked successful while the ledger's last entry was weeks old and nothing had been spent. The
run is therefore made as `echo y | npm run imagery:generate -- …`, with the maintainer's answer in chat
as the authority for that yes, and the ledger is read afterwards to confirm what was actually produced
and charged.

**The credential** is read by `tools/imagery` through Node's own `--env-file` and is never seen,
printed, logged or committed. If the cost comes out different from the quote, that is said plainly
rather than continued through.

**Afterwards**: twelve `delivered` ledger entries for spec 010 totalling $0.12; twelve `generated`
declarations in `imagery/origins.json`, taking it to 76; `imagery:check -- --write` regenerating
`src/content/assets.ts` to 72 photographs and 4 line-art drawings; and `imagery:check` then agreeing
with disk and ledger field by field.

## D10 — The budget needs no edit, and the total is not the script's business

**Decision.** Nothing moves. `imagery/budgets.json` already declares 010 as 12 images and $0.12, the
table in `docs/ROADMAP.md` already carries `| 010 · Practice checkpoints | 12 | $0.12 |`, and the total
of 140 images and $1.40 already includes it.

**Rationale.** The figure was checked rather than accepted: every one of the sixty photographs in this
course shows the correct state, so a comparison needs a wrong half that does not exist, and one matched
pair per lesson is twelve. The roadmap happened to be right. Spec 009's correction was to a figure that
counted thirty-nine decorations that do not exist; there is nothing analogous here.

**The total row.** `scripts/check-imagery-budgets.mjs` matches three-digit specification rows only, so
`| **Total** | **140** | **$1.40** |` is invisible to it — spec 009 established that by running the
pattern rather than reading it. Since nothing in this specification changes a budget, the row is
untouched and nothing here relies on the script to prove it is right.

## D11 — The phase order, and how the branch stays green across a required field

**Decision.** Seven phases, in the order in `plan.md`. The field and the content that satisfies it land
in **the same phase**, and the comparison question and the rule that requires it land in **the same
phase as the pictures**.

**Rationale.** A required field with nothing behind it is a red branch for as long as the gap lasts, and
this project does not leave a failing commit. Spec 006 learned that a phase declaring what nothing uses
trips `W-UNUSED-DEFINITION`; spec 007 learned that a check which cannot resolve anything yet cannot
join lint before the thing it checks exists. Both point the same way: **`R-CHECKPOINT-NO-COMPARISON`
cannot exist in phase 2**, because between phase 2 and phase 6 no checkpoint has a comparison and the
rule would fail every build. It arrives in phase 6, with the thing it checks.

**Alternatives considered.** Declaring `Lesson.checkpoint` optional until the content exists and making
it required later: rejected, because an optional field needs a row in spec 002's registry saying what
absence means, and the row would then have to be deleted again — a registry edited twice to describe a
state that lasted two commits. Writing the comparison questions in phase 1 against placeholder assets:
rejected, because a placeholder in the manifest is a picture the pipeline has to be told about and
later told to forget, and spec 008's origins work exists precisely because a shipped drawing and a test
placeholder could not be told apart.

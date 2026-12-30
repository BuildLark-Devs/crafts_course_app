# Contract: Practice checkpoints

**Feature**: spec 010 | **Date**: 2026-12-30

Seven contracts and ten refusals. A refusal is something the repository must say *no* to by name;
each one is broken on purpose during implementation and what it printed is recorded.

## C1 — The content model refuses five things without a rule

These cannot be written down. No validator runs, no message is printed: the file does not compile.
`tests/types/unrepresentable.ts` asserts each with a `@ts-expect-error`, which **fails the type gate
if the line below it stops being an error** — the assertions are not suppressions.

| # | What cannot be written |
| --- | --- |
| 1 | A checkpoint whose `questions` is empty |
| 2 | A text question with fewer than two options |
| 3 | A comparison with other than exactly two options |
| 4 | A comparison option with no `image` |
| 5 | An option with no `reason`, a question with no `prompt`, or a lesson with no `checkpoint` |

There is no sixth for *no correct answer* or *every answer correct*: `answer` names one option, so
neither state has a shape.

## C2 — `checkpointQuestions(lesson)` hands back questions already in order

```text
checkpointQuestions(lesson: Lesson): readonly QuestionView[]
```

- Returns one view per question, **in declared order**.
- Each view carries the question's `id`, its `step`, its `kind`, its `prompt`, and its options in
  declared order.
- Each option view carries its `id`, its `label`, its `reason`, its `image` where it has one, and
  **`isAnswer`, already resolved** — `src/ui` never compares an identifier with an answer.
- Takes a `Lesson`. **Not a `Course`**, which is more than it needs, and **not a `ContentBundle`**,
  which lives under `src/core/validation` and carries an asset manifest it has no use for.

**Refusal 1 — the count guard.** A test asserts that the number of views equals the number of
questions the lesson declares, and that the number of option views equals the number of options, before
asserting anything about their order or their contents. Spec 008 added this guard before asserting an
order and spec 009 before asserting a narrowing; both times the alternative was an assertion that
examined nothing.

## C3 — `mergeAnswers` unions and never replaces

```text
mergeAnswers(a: CheckpointAnswers, b: CheckpointAnswers): CheckpointAnswers
```

- The result holds, for every lesson in either, the union of their question identifiers.
- No identifier present in either argument is absent from the result. **This is the whole contract**:
  it is what makes two tabs unable to lose each other's work.
- Pure. No storage, no browser, no clock.

**Refusal 2 — a merge that replaces.** A test gives two records that each hold what the other lacks
and asserts both survive. Replacing one with the other fails it by name.

## C4 — The stored record

- **Key**: `crafts-course.checkpoints.v1`, outside the `crafts-course.progress.` prefix.
- **Written** only through read-merge-write.
- **Holds** question identifiers per lesson and nothing else.
- **Read** returns nothing — not an error — for a record it cannot parse, and leaves those bytes
  exactly where they are.
- **Cleared** by `clearAllProgress`.

| # | Refusal | How it fires |
| --- | --- | --- |
| 3 | A wrong answer reaching the record | A test answers wrongly and asserts the stored bytes are unchanged |
| 4 | Anything resembling a clock in the record | A test scans the stored bytes for a date, an epoch and a field named for a clock, as spec 007's does for its own |
| 5 | A count, a score or a chosen option in the record | The same scan, extended to those |
| 6 | The reset sparing the record | A test calls `clearAllProgress` and asserts the key is gone. **`tests/unit/progress-store.test.ts` cannot be this test**: its version-key test calls `clearAllProgress` and knows nothing about this key, so it passes whether the line is there or not |

## C5 — The validation rules

All at `severity: 'error'`, in `src/core/validation/rules/checkpoints.ts`.

| # | Refusal | Rule |
| --- | --- | --- |
| 7 | An answer naming no option of its question | `R-ANSWER-NOT-AN-OPTION`, naming the lesson, the question and the answer |
| 8 | Two options of one question sharing an identifier, or two questions of one checkpoint | `R-DUPLICATE-OPTION`, `R-DUPLICATE-QUESTION` |
| 9 | A question naming a step position its lesson does not have | `R-QUESTION-STEP-UNKNOWN`, naming the lesson, the question and the position |
| 10 | A checkpoint holding more than three questions | `R-CHECKPOINT-TOO-LONG`, naming the lesson and the number found |

And from phase 6, with the pictures: `R-CHECKPOINT-NO-COMPARISON`, when a checkpoint holds no
comparison. It cannot exist before then, because until phase 6 no checkpoint has one and the rule
would fail every build.

**Two existing rules grow a loop**, and the comment records that this is the third occurrence:

- `assetsExist` in `assets.ts` — a comparison option's picture is a new reference site. Spec 006 added
  lesson covers; spec 009 added decoration pictures, and **the build passed with an asset nothing
  declares until it did**.
- `nonEmptyText` in `structure.ts` — a prompt, an option label, an option reason and a comparison
  picture's alternative text are four new text sites. Spec 009's blank Spanish alternative text passed
  the build for the same reason.

## C6 — The addresses

```text
/{locale}/lesson/{lessonId}/checkpoint
```

- Pre-rendered for every locale and **every lesson**, with no filtering, because the field is required.
- Carries no unit segment and no question position.
- `src/app` owns it; the engine never sees it.

**Guard**: a built test counts forty-eight step pages per locale, asserts six checkpoint pages exist
beside them, and asserts no path puts `checkpoint` inside a `step` segment. Spec 004's own built tests
keep asserting what they always did, untouched.

## C7 — What the built bytes hold, and what they must not

Asserted per locale over the markup with `<script>` and `<title>` stripped — the false positives
`tests/built/built-pages.test.ts` documents.

**Must contain**: a `<details>` per question; every prompt; every option label; every reason; every
comparison picture.

**Must not contain, within the checkpoint's own region**: `<input`, `<button`, or anything
`disabled`.

**How the absence is proven load-bearing.** The chooser is rendered the ordinary way, `npm run
check:built` is run, and the failure is confirmed to name `<input` — exactly as spec 009's T066 did for
`<select`. An assertion of absence that has never been seen to fail is decoration, and spec 008's
precaution-order test was claimed to be decisive when it was not.

**Why the assertion is scoped to the region and not to the page.** A lesson page already carries a
keep-awake button and a control that finishes the lesson. A page-wide assertion would be hostage to
whatever the layout adds next, and would be loosened by whoever hit it — which is how an assertion
stops meaning anything.

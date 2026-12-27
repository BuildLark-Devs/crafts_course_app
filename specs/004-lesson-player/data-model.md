# Data Model: Lesson player

**Feature**: 004-lesson-player · **Date**: 2026-12-26

One content field changes shape. Everything else this feature needs is derived, not stored: the
player computes what it shows from the course, and the only thing it keeps is where the learner got
to.

## The one content change

### StepImage, in `src/core/content/step.ts`

| Field | Required | Notes |
| --- | --- | --- |
| `asset` | required | Identifier of the asset. Whether the file exists is spec 008's check, as before |
| `alt` | required | `LocalisedText`. What the image shows, in both languages (FR-021) |

`Step.image` changes from `string` to `StepImage`, and stays optional: a step may have no image, and
one that has no image must not leave a gap where one would be.

An image without alternative text is now unrepresentable. It needs no discriminated union: the one
in `Step` exists because a precaution is required *only when* a hazard is declared, which is a
conditional obligation. An image having alternative text is not conditional (research D3).

Nothing else in the eleven entities changes.

## Derived, in `src/engine`

Nothing here is stored. Each is a pure function of content the course already carries.

### LessonOutline

| Field | Notes |
| --- | --- |
| `lessonId` | The identifier the address uses |
| `unitId` | Which unit it belongs to, for display, not for the address (research D4) |
| `stepCount` | How many steps, so a learner can be told "3 of 7" |

One per lesson, in course order. This is what the course page lists (FR-025) and what
`generateStaticParams` enumerates (FR-024).

### StepPosition

| Field | Notes |
| --- | --- |
| `position` | 1-based, as `Step.position` already is |
| `total` | How many steps the lesson has |
| `previous` | The position before, or nothing when this is the first (FR-003) |
| `next` | The position after, or nothing when this is the last (FR-003) |

`previous` and `next` being absent rather than clamped is what lets the UI not render a control
instead of rendering a dead one.

### StepBlock

The ordered parts of a step, as the learner reads them. **This is the type that carries constitution
principle VI into the interface.**

| Kind | When present | Order |
| --- | --- | --- |
| `hazards` | The step declares at least one | 1 |
| `precaution` | The step carries one, declared hazard or not | 2 |
| `image` | The step has one | 3 |
| `instruction` | Always | 4 |
| `tip` | The step carries one | 5 |

The list is produced by the engine and consumed by a loop. A precaution is before an instruction
because the engine puts it there, not because a component remembered to (research D2). There is no
exported component that renders an instruction on its own, so there is no way to render one without
whatever precedes it.

The hazards block comes before the precaution so that a learner reads *what this involves* and then
*what to do about it*, and because FR-008 requires the hazard to be stated in words rather than only
as an icon.

A tip is last and is a different kind, which is how FR-007 is satisfied structurally rather than by
styling discipline alone: a tip cannot occupy the precaution's place in the list.

### LessonCompletion

| Field | Notes |
| --- | --- |
| `reachedEnd` | Whether the learner has been to the last step |

What "complete" means lives in the engine, in one place, because FR-015 and FR-016 both depend on it
and a second definition would drift from the first.

## The learner's own state, in `src/ui/lesson-progress.ts`

Not part of the course. It belongs to the learner, like their language choice, and follows
`src/ui/locale-choice.ts` exactly (research D5).

| What | Key | Notes |
| --- | --- | --- |
| Where a learner got to in one lesson | one per lesson | The position last seen, and whether the end was reached |
| Whether to keep the screen awake | one | Off unless the learner turns it on (FR-018) |

One key per lesson, so that two lessons open at once cannot overwrite each other and "each lesson
remembers its own place" is literally true.

Every read and write is wrapped: a browser with storage disabled is not an error a learner should be
shown, and a refused read is simply no progress.

## What the player decides from all of this

| Situation | What opens | Requirement |
| --- | --- | --- |
| Never opened | The materials | FR-016 |
| Stopped part-way | That step | FR-014 |
| Reached the end | The materials | FR-015 |

The third row is why `reachedEnd` exists at all. A player that recorded only a position could not
tell a learner who finished from one who stopped on the last step, which is the gap the
specification's first validation pass found.

## Extended rules

| Id | Severity | Change |
| --- | --- | --- |
| `R-EMPTY-TEXT` | error | Also checks a step image's `alt`, per locale, as it already does every other localised field |
| `R-EMPTY-ASSET` | error | Also checks a step image's `asset`, as it already does a template's |

No rule is added and none is removed. Both extensions are to rules that already do exactly this
work for a neighbouring field.

# Data model: Interface and momentum

**This specification adds no stored data.** No key, no field, no record. What follows is the
derivation design: which existing record each figure comes from, and which layer computes it.

## What is stored, and by whom

Nothing here is new. All three are read and none is written by this specification.

| Record | Key | Shape | Owner |
| --- | --- | --- | --- |
| Lesson progress | `crafts-course.progress.v2` | per lesson: `{ completed: number[], lastVisited, finished: boolean }` | Spec 007 |
| Checkpoint answers | `crafts-course.checkpoints.v1` | the set of questions answered **correctly**, and nothing else | Spec 010 |
| Personal gallery | `crafts-course.gallery.v1` | the learner's own photographs | Spec 011 |

**Why no key is added.** FR-021 made a finished unit a permanent quiet state, so there is no
"milestone seen" to remember. That was the one thing in the approved design that would have needed
storage, and it was settled in the direction that needs none.

## The derivations, by layer

`src/app` may import `src/content`; `src/ui` may not. A client component takes **plain values
only**. So each figure is computed in two halves that meet in the component.

| Figure | Build-time half (`src/app`, from content) | Browser half (component, after mount) |
| --- | --- | --- |
| Steps taken | each lesson's identifier and step count | size of the union of `completed` |
| Lessons finished | the list of lesson identifiers | how many have `finished: true` |
| Pieces you can make | lesson identifier → the decorations it produces, with name and picture | which lessons are finished; the union of their pieces |
| Your photographs | — | the gallery's length |
| Resume target | lesson identifier → name, address, step count, estimated minutes, cover | which lesson was last visited, and `lastVisited` within it |
| Next lesson | the course order, each lesson's name, picture, step count and minutes | the first lesson not finished |
| A unit reads finished | each unit's lessons | whether every one has `finished: true` |

**The resume target is the last visited step, not the first uncompleted one** (FR-011a). A step is
marked completed by activating the control that leaves it, so the two almost always agree; where
they differ, the learner went somewhere deliberately.

## States of the resume card

One component, three states, so that the first visit is not an afterthought.

| State | When | What it offers |
| --- | --- | --- |
| In progress | some lesson has a `lastVisited` and is not finished | that lesson, that step, steps and minutes remaining |
| Not started | nothing stored, or every stored lesson finished but lessons remain | the next unfinished lesson, with its picture, step count and minutes |
| Course finished | every lesson is finished | the final project (FR-013a) |

**Before the device answers**, the card renders its *not started* state from content alone, because
that state needs no record. The figures beside it render as nothing until they are known (D5).

## What renders as nothing until known

Every figure in the table above. None appears in the pre-rendered markup, so a built test can assert
its absence there and its presence after mount — the shape spec 012 used for the offline notice.

## What is NOT modelled here

- **What *create your own designs* contains.** Reserved by FR-013b, recorded as roadmap entry 015,
  and nothing renders (D10).
- **Anything about time.** Spec 007's FR-006 forbids a clock in the stored record and this
  specification adds none; `tests/unit/progress-store.test.ts` scans the stored bytes for anything
  that looks like a date and must keep passing untouched.

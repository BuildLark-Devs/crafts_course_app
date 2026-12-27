# Data model: Learner progress

**Branch**: `007-learner-progress`. Shapes and the layer each belongs to. Decisions are in
[research.md](research.md).

## What is stored

One key, `crafts-course.progress.v2`, holding one JSON object. The version is in the key's name and
not only in its value, for the reason D1 gives: a reader never has to open a record it does not own.

FR-001 is this table, FR-007 is the fact that it keys on the identifiers the content already uses,
and FR-005 is answered by the key's name rather than by a field.

```text
ProgressRecord
  lessons : { [lessonId: string]: LessonProgress }

LessonProgress
  completed   : number[]   step positions, sorted ascending, no duplicates
  lastVisited : number     a step position; where "continue" goes (FR-004)
  finished    : boolean    true only because the learner said so
```

There is no timestamp anywhere, by FR-006 and the assumption behind it: completed steps are a set,
sets merge by union, and a union needs no clock.

### Constraints the reader enforces

| Field | Rule | When violated |
| --- | --- | --- |
| the whole record | must parse as an object | treated as no record; **the key is left alone** |
| `lessons` | must be an object | same |
| `completed` | every entry an integer ≥ 1 | the lesson's entry is ignored; the rest of the record is kept |
| `lastVisited` | an integer ≥ 1 | the lesson's entry is ignored |
| `finished` | a boolean | the lesson's entry is ignored |

A malformed *lesson* costs that lesson only. A malformed *record* costs nothing, because it is not
rewritten — it is left exactly where it is and this version behaves as though it had found nothing.

### Legacy records

Spec 004's keys, `crafts-course.progress.<lessonId>` holding `{ position, reachedEnd }`, are (FR-009)
identified by a suffix that does not match `v<digits>`. They are read once, mapped by D2's table, and
then left in place. Only an explicit reset deletes them.

## Types, by layer

| Layer | Gains | May not know |
| --- | --- | --- |
| `src/core` | nothing. Progress is not content | — |
| `src/engine` | `LessonProgress` changes shape; `lessonSummary`, `courseSummary` added; `openingView` keeps its signature | which lessons exist |
| `src/ui` | the store, the `storage` listener, the components | anything in `src/content` |
| `src/app` | composition: supplies lesson identifiers and step counts | — |

### `src/engine`

```text
LessonProgress   as above

openingView(progress: LessonProgress | undefined, total: number): OpeningView
  unchanged signature and promise. Consults `finished` where it consulted `reachedEnd`.

lessonSummary(progress: LessonProgress | undefined, totalSteps: number): LessonSummary
  { done: number, total: number, finished: boolean, started: boolean }

summariseLessons(lessons: readonly LessonShape[], record: ProgressRecord | undefined): LessonsSummary
  LessonShape    { id: string, totalSteps: number }
  LessonsSummary { finished: number, total: number, started: boolean }

  Called once per unit and once with every lesson in the course, which is how FR-013 gets both
  figures without two functions that could disagree.
```

`started` is a field rather than something a caller derives from `done > 0`, because FR-015 draws a
line between *nothing yet* and *none done so far* and a caller that computed it would eventually
compute it differently in two places.

`summariseLessons` takes the lessons it should count. That is what keeps the engine free of any
particular course, and it is the same shape of answer spec 002 gave when it refused to put a craft
union in `core`.

### `src/ui`

| Module | Holds |
| --- | --- |
| `lesson-progress.ts` | reading, read-merge-write, migration, reset, and the `storage` subscription |
| `ProgressSummary.tsx` | **new.** Renders a summary — `done of total`, or *Not started* (FR-013, FR-014, FR-015) |
| `ClearProgress.tsx` | **new.** The reset control and its second, explicit confirmation |
| `FinishLesson.tsx` | **new.** The control that makes a lesson finished, and its finished state |

FR-030. Three components, and `tests/unit/player-surface.test.ts` will fail until its list is updated. That
failure is the point: it exists so somebody looks when the shared surface grows. Each earns its place
by holding state the server cannot have — what this device remembers — which is precisely what a
pre-rendered page cannot express and therefore what a client component is for.

`ProgressSummary` is one component used in three places rather than three, because a unit's summary,
a course's and a lesson's differ only in their numbers and their noun.

## What a reset removes

| Key | Removed | Why |
| --- | --- | --- |
| `crafts-course.progress.v2` | yes | it is the progress |
| `crafts-course.progress.<lessonId>` (legacy) | yes | otherwise the next read migrates them back and resurrects what the learner destroyed (D2) |
| `crafts-course.locale` | **no** (FR-022) | a language choice is not progress, and the only other thing this site stores |

Clearing one lesson removes that lesson's entry from the v2 record and that lesson's legacy key, and
touches nothing else.

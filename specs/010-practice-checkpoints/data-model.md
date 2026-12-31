# Data Model: Practice checkpoints

**Feature**: spec 010 | **Date**: 2026-12-30

What this feature adds to `src/core/content`, and the one record it keeps on a learner's device. The
constraint table is the authority: a task that implements a field quotes its row verbatim, so nothing
is left to implementation-time discretion.

## Where it attaches

```text
Course
└── Unit
    └── Lesson
        ├── steps: Step[]                 (unchanged)
        └── checkpoint: Checkpoint        NEW, required
            └── questions: [Question, ...Question[]]
                ├── TextQuestion       → options: [Option, Option, ...Option[]]
                └── ComparisonQuestion  → options: [ComparisonOption, ComparisonOption]
```

## Checkpoint

Declared in `src/core/content/checkpoint.ts`. Belongs to exactly one lesson.

| Field | Type | Required | Constraint |
| --- | --- | --- | --- |
| `questions` | `readonly [CheckpointQuestion, ...CheckpointQuestion[]]` | yes | **At least one question, enforced by the type and not by a rule.** At most three, enforced by `R-CHECKPOINT-TOO-LONG`. From phase 6, exactly one of them is a comparison, enforced by `R-CHECKPOINT-NO-COMPARISON`. |

A checkpoint declares nothing else. There is no title, no score, no pass mark, no retry count and no
time, so there is nowhere an author could put one.

## CheckpointQuestion

A discriminated union of `TextQuestion` and `ComparisonQuestion`. These fields are common to both.

| Field | Type | Required | Constraint |
| --- | --- | --- | --- |
| `id` | `EntityId` | yes | Unique within its checkpoint, enforced by `R-DUPLICATE-QUESTION`. It is what the stored record holds, so renaming one forgets that a learner answered it. |
| `step` | `number` | yes | A step position its own lesson has, enforced by `R-QUESTION-STEP-UNKNOWN`. Positive integer. |
| `prompt` | `LocalisedText` | yes | A required half per locale, neither blank. A blank half fails `R-EMPTY-TEXT`, per locale. |
| `answer` | `EntityId` | yes | The identifier of one of its own options, enforced by `R-ANSWER-NOT-AN-OPTION`. **Exactly one correct answer exists by construction**: there is no correctness flag to set on none or on all. |
| `kind` | `'text' \| 'comparison'` | yes | The discriminant. The two kinds differ in the model and not in the interface (FR-012). |

### TextQuestion

| Field | Type | Required | Constraint |
| --- | --- | --- | --- |
| `kind` | `'text'` | yes | — |
| `options` | `readonly [CheckpointOption, CheckpointOption, ...CheckpointOption[]]` | yes | **At least two options, enforced by the type.** No option carries a picture. |

### ComparisonQuestion

| Field | Type | Required | Constraint |
| --- | --- | --- | --- |
| `kind` | `'comparison'` | yes | — |
| `options` | `readonly [ComparisonOption, ComparisonOption]` | yes | **Exactly two options, enforced by the type**, each carrying a picture. A comparison with one picture, or with an unillustrated option beside an illustrated one, cannot be written down. |

## CheckpointOption

| Field | Type | Required | Constraint |
| --- | --- | --- | --- |
| `id` | `EntityId` | yes | Unique within its question, enforced by `R-DUPLICATE-OPTION`. Unique only there: two questions may both have an option called `too-dry`. |
| `label` | `LocalisedText` | yes | A required half per locale, neither blank. |
| `reason` | `LocalisedText` | yes | **Required on every option, not only the wrong ones.** A learner who guessed right still needs to know why. A required half per locale, neither blank. |

## ComparisonOption

Everything `CheckpointOption` declares, and one more field.

| Field | Type | Required | Constraint |
| --- | --- | --- | --- |
| `image` | `StepImage` | yes | The type `Lesson.cover` and `Decoration.image` already use: a required `asset` that must resolve in the manifest, enforced by `R-UNKNOWN-ASSET`, and a required `alt` per locale with neither half blank, enforced by `R-EMPTY-TEXT`. **No third type of the same shape is created.** |

## Lesson

| Field | Type | Required | Constraint |
| --- | --- | --- | --- |
| `checkpoint` | `Checkpoint` | **yes** | Every lesson declares one. A lesson without a checkpoint cannot be written down, so *every lesson can be checked* is a fact rather than a hope. |

**No field this feature adds is optional.** `specs/002-content-model/data-model.md` registers what an
optional field means when absent, and `tests/unit/optional-fields-documented.test.ts` reads that file
and requires a row for every `readonly x?:` under `src/core/content`. This feature adds no such
declaration, so **that file needs no row and that test must pass untouched with an empty diff**. If it
fails, something was declared optional and this table was contradicted.

## The answered-correctly record

Not content. It lives on a learner's device, its type and its merge are declared in
`src/engine/checkpoints.ts`, and the storage that holds it is `src/ui/checkpoint-answers.ts`.

```json
{ "lessons": { "fondant-conditioning": ["too-dry", "which-ball"] } }
```

| Field | Type | Constraint |
| --- | --- | --- |
| `lessons` | `Record<string, readonly string[]>` | Keyed by lesson identifier. The value is the identifiers of that lesson's questions **answered correctly**, as a set. |

What it does not hold, and must never: which option a learner chose, how many attempts they made, how
many questions they have answered, any score, and **anything resembling a date, an epoch or a field
named for a clock**. A test scans the stored bytes for all of it, as spec 007's does for its own.

**Key**: `crafts-course.checkpoints.v1`. The shape version is in the name, so a reader only ever opens
its own key. Deliberately outside the `crafts-course.progress.` prefix, which `legacyKeys` sweeps and
`migrateLegacy` reads as spec 004 lesson records.

**Merge**: union. Two sets of identifiers merge by union and no write replaces the record, which is
spec 007's rule and the reason two tabs cannot lose each other's work. A record this feature cannot
parse is left byte for byte alone and the learner is treated as having answered nothing.

**Cleared**: by `clearAllProgress`, through one line this feature adds to spec 007's module. A reset
that spared it would leave the course still knowing what a learner deliberately destroyed.

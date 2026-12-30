# Data Model: Core content model and engine contracts

**Feature**: 002-content-model · **Date**: 2026-12-26

Eleven entities. Field names here are the contract; the plan does not restate them.

A field marked **required** cannot be omitted and has no default. A field marked *optional* states
what its absence means, as FR-021 requires.

## Identifiers and references

Every entity has an `id`: lowercase, hyphen-separated, unique among entities of its kind. Ids are
the author's handle on an item and appear in every diagnostic, so they are meant to be read
(`fondant-rose`, not `l-0427`).

References are stored as ids, never as embedded copies. `core` types a reference as an opaque
identifier; the content layer narrows it to the ids it has actually declared (research D1).

## Vocabulary defined in `core`

| Name | Values | Why closed |
| --- | --- | --- |
| `Difficulty` | `beginner`, `intermediate`, `advanced`, in that order | The engine compares lessons, so it must know the order |
| `Hazard` | `heat`, `blade`, `wire` | The three the constitution names; physical, not craft knowledge |
| `UnitOfMeasure` | `g`, `ml`, `cm`, `unit` | The engine formats quantities |

Crafts and occasions are **not** here. They are content (research D1).

## Entities

### Craft

| Field | Required | Notes |
| --- | --- | --- |
| `id` | required | |
| `name` | required | Non-empty |

Declared in content. Adding one touches content only.

### Occasion

| Field | Required | Notes |
| --- | --- | --- |
| `id` | required | |
| `name` | required | Non-empty |

Declared in content, on the same terms as a craft.

### Material

| Field | Required | Notes |
| --- | --- | --- |
| `id` | required | |
| `name` | required | Non-empty |
| `edible` | required | No default. The single declaration from which decorations inherit |

Two materials may share a `name` and differ in `edible`: an edible and a craft glue are different
materials with the same everyday word.

### Tool

| Field | Required | Notes |
| --- | --- | --- |
| `id` | required | |
| `name` | required | Non-empty |

Used, not consumed. Carries no edibility: nobody eats a rolling pin.

### Template

| Field | Required | Notes |
| --- | --- | --- |
| `id` | required | |
| `name` | required | Non-empty |
| `asset` | required | Identifier of the printable asset. Whether the file exists is spec 008's check, not this one's |

### Step

| Field | Required | Notes |
| --- | --- | --- |
| `position` | required | 1-based. Contiguous within a lesson, no gaps, no duplicates |
| `instruction` | required | Non-empty |
| `hazards` | required | May be empty. An empty list asserts that the step involves no heat, blade or wire |
| `precaution` | conditional | Required whenever `hazards` is non-empty, and allowed when it is empty, since an author may warn about anything. Absent means the step involves nothing that needs a warning |
| `image` | optional | Absent means the step is understandable from its text alone |
| `durationMinutes` | optional | Absent means the step is not separately timed; the lesson's total still applies |
| `tip` | optional | Absent means there is nothing to add. A tip is never a substitute for a precaution |
| `template` | optional | Absent means the step needs no printed sheet. Added by spec 008 |

`hazards` and `precaution` form a discriminated union in the type: a step with hazards and no
precaution does not typecheck (research D2).

### Decoration

| Field | Required | Notes |
| --- | --- | --- |
| `id` | required | |
| `name` | required | Non-empty |
| `craft` | required | Craft id |
| `materials` | required | At least one material id |
| `occasions` | required | At least one occasion id |
| `edible` | required | No default. Must be consistent with `materials` |

`edible: true` with any inedible material fails validation. `edible: false` is always permitted: an
author may be more cautious than the materials require, never less.

### LessonMaterial

A lesson's requirement for a material, not a material itself.

| Field | Required | Notes |
| --- | --- | --- |
| `material` | required | Material id |
| `quantity` | optional | Absent means "as needed"; a positive `amount` with a `unit` when present |
| `substitutes` | required | May be empty. Each entry is a material id that may replace this one |

A substitute must differ from the material it replaces and must match its edibility. Offering cold
porcelain in place of fondant is the swap principle VI exists to prevent.

### Lesson

| Field | Required | Notes |
| --- | --- | --- |
| `id` | required | |
| `title` | required | Non-empty |
| `objective` | required | What the learner will have made |
| `craft` | required | Craft id |
| `difficulty` | required | |
| `estimatedMinutes` | required | Positive. The constitution requires every lesson to declare one |
| `materials` | required | At least one `LessonMaterial` |
| `tools` | required | May be empty: some lessons are worked by hand |
| `templates` | required | May be empty: not every lesson works to a printed shape |
| `steps` | required | At least one, ordered |
| `produces` | required | At least one decoration id |

### Unit

| Field | Required | Notes |
| --- | --- | --- |
| `id` | required | |
| `title` | required | Non-empty |
| `summary` | required | Non-empty |
| `difficulty` | required | The unit's own level, not computed from its lessons |
| `lessons` | required | At least one lesson, ordered |

### Course

| Field | Required | Notes |
| --- | --- | --- |
| `id` | required | |
| `title` | required | Non-empty |
| `description` | required | Non-empty |
| `units` | required | At least one unit, ordered |

### Catalogue

What the validator is given alongside a course: the declared crafts, occasions, materials, tools,
templates and decorations. Definitions live once, in the catalogue; everything else refers to them.

Decorations were missing from this list until implementation, which found the gap: a lesson names
the decorations it produces by identifier, and nothing else defined them. Added here rather than
worked around.

## Relationships

```text
Course ─< Unit ─< Lesson ─< Step
                   │
                   ├─< LessonMaterial >─ Material >─ (substitutes) Material
                   ├─> Tool
                   ├─> Template
                   ├─> Craft
                   └─< produces >─ Decoration >─ Material
                                        ├─> Craft
                                        └─> Occasion
```

Every `>─` is an id reference the validator resolves.

## Validation rules

Errors fail the build. Warnings are reported and do not.

| Id | Severity | Trigger |
| --- | --- | --- |
| `R-DUP-ID` | error | Two entities of the same kind share an id |
| `R-DANGLING-REF` | error | A reference names an item the catalogue does not define |
| `R-EMPTY-COURSE` | error | A course has no units |
| `R-EMPTY-UNIT` | error | A unit has no lessons |
| `R-EMPTY-LESSON` | error | A lesson has no steps |
| `R-STEP-ORDER` | error | Step positions duplicate, skip or do not start at 1 |
| `R-EMPTY-TEXT` | error | A required text field is empty or only whitespace |
| `R-NO-MATERIAL` | error | A decoration or a lesson lists no material |
| `R-NO-OCCASION` | error | A decoration suits no occasion |
| `R-EDIBLE-FROM-INEDIBLE` | error | A decoration marked edible uses a material declared inedible |
| `R-SUBSTITUTE-EDIBILITY` | error | A substitute differs in edibility from the material it replaces |
| `R-SUBSTITUTE-SELF` | error | A substitute names the material it replaces |
| `R-HAZARD-NO-PRECAUTION` | error | A step declares a hazard and carries no precaution |
| `R-NONPOSITIVE-QUANTITY` | error | A quantity is zero or negative |
| `R-NONPOSITIVE-TIME` | error | An estimated time or duration is zero or negative |
| `R-EMPTY-ASSET` | error | A template's asset reference is empty |
| `W-UNUSED-DEFINITION` | warning | A material, tool or template is defined and never required |

`W-UNREACHABLE` was specified here and removed during implementation. It assumed a flat pool of
units and lessons that a course then referenced. The structure above nests lessons inside units
inside the course, so a lesson no course includes cannot be expressed, and the validator never
receives one. A rule with no reachable trigger is worse than no rule: it reads as a check that is
being performed.

`R-HAZARD-NO-PRECAUTION` is normally prevented by the type system. It stays in the validator as the
backstop for content assembled in any way that bypasses the typed path, and so that the rule is
stated once where an author can read it.

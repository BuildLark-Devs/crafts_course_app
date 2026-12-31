# Data model: Final project and personal gallery

**Spec**: [spec.md](./spec.md) · **Research**: [research.md](./research.md) · **Date**: 2026-12-31

Two models, kept apart on purpose. The **content** model is authored, validated and committed; the
**stored** model is the learner's and no gate ever sees an instance of it.

---

## Content: what an author declares

New file `src/core/content/final-project.ts`. `Course` gains one required field.

### `Course` (changed)

| Field | Type | Required | Constraint |
| --- | --- | --- | --- |
| `finalProject` | `FinalProject` | **yes** | Exactly one. A course declaring none does not compile (FR-001, SC-001). |

`description` is unchanged in **type** and replaced in **value**: it has read *"Placeholder
description. The first real unit arrives with spec 006"* in both languages since spec 002 (FR-008,
SC-006).

### `FinalProject`

| Field | Type | Required | Constraint |
| --- | --- | --- | --- |
| `id` | `EntityId` | yes | — |
| `title` | `LocalisedText` | yes | A required half per locale; neither blank (`R-EMPTY-TEXT`, per locale). |
| `brief` | `LocalisedText` | yes | As above. What the learner is invited to make. |
| `image` | `StepImage` | yes | Reuses the type `Lesson.cover`, `Decoration.image` and `ComparisonOption.image` use. No third — now fifth — type of the same shape (FR-005). |
| `produces` | `readonly [EntityId, ...EntityId[]]` | yes | **At least one, by the type.** Every identifier must be a decoration the catalogue declares (`R-DANGLING-REF`). |
| `edible` | `boolean` | yes | No default. `true` while producing any decoration declared inedible fails the build (`R-PROJECT-EDIBLE-FROM-INEDIBLE`). `false` is always accepted. |
| `checklist` | `readonly [ChecklistItem, ...ChecklistItem[]]` | yes | **At least one, by the type.** |
| `examples` | `readonly [WorkedExample, ...WorkedExample[]]` | yes | **At least one, by the type.** This specification declares **four**. See the deviation note in plan.md: FR-002a says *may*, this plan says *does*. |

### `ChecklistItem`

| Field | Type | Required | Constraint |
| --- | --- | --- | --- |
| `lesson` | `EntityId` | yes | Must be a lesson the course has (`R-DANGLING-REF`, FR-004). |
| `contribution` | `LocalisedText` | yes | What that lesson contributes to the project, in both languages, neither blank. An item that names a lesson and says nothing is a list of lesson titles, which the course already has (FR-007). |

Carries **no state of its own.** Whether it is marked is read from spec 007's record at the time of
reading, never stored (FR-009, FR-010).

### `WorkedExample`

| Field | Type | Required | Constraint |
| --- | --- | --- | --- |
| `id` | `EntityId` | yes | Unique within the project (`R-DUPLICATE-EXAMPLE`). |
| `stage` | `LocalisedText` | yes | Which stage it shows, in both languages, neither blank. |
| `image` | `StepImage` | yes | As `FinalProject.image`. |

### No field this feature adds is optional

Stated as a finding rather than left to inference. Every field above is required, so
`specs/002-content-model/data-model.md` needs **no new row** and
`tests/unit/optional-fields-documented.test.ts` must stay green **with an empty diff**. A learner's
caption is optional but is not vocabulary: that test's `VOCABULARY` constant is `src/core/content`,
and the caption lives in `src/ui`.

---

## Stored: what a learner's device holds

Key **`crafts-course.gallery.v1`**, in `src/ui/gallery-store.ts`. Outside the
`crafts-course.progress.` prefix, so neither spec 007's sweep nor its migration reaches it
(research D6).

```text
{ "photographs": [ { "id": "...", "image": "data:image/...", "caption": "..." } ] }
```

| Field | Required | Constraint |
| --- | --- | --- |
| `id` | yes | Generated on the device. Unions by this on every merge. |
| `image` | yes | The **reduced** photograph. At most `MAX_PHOTOGRAPH_CHARS` characters. |
| `caption` | no | Absent when the learner wrote none. Whitespace only is treated as none. At most `MAX_CAPTION_CHARS`. |

### What the record never holds

No file name (FR-035). No dimension, no byte count, no count of photographs. **No time of any kind**
— no date, no epoch, no field named for a clock — which is spec 007's FR-006 applied to a second
store, and the same scan of the stored bytes that `tests/unit/progress-store.test.ts` performs will
be performed here.

### The three figures, and the equality between them

In `src/ui/gallery-limits.ts`, one place, asserted by a unit test:

| Constant | Value |
| --- | --- |
| `MAX_PHOTOGRAPH_CHARS` | `280_000` |
| `MAX_PHOTOGRAPHS` | `8` |
| `MAX_GALLERY_CHARS` | `2_240_000` |
| `MAX_CAPTION_CHARS` | `140` |

`MAX_PHOTOGRAPHS × MAX_PHOTOGRAPH_CHARS === MAX_GALLERY_CHARS` — an **equality**, so a change to one
that is not matched in another fails by name rather than drifting (research D7).

### Operations

| Operation | Behaviour |
| --- | --- |
| `readGallery()` | Synchronous. Returns the photographs in stored order, or an empty list. An unreadable record is **reported and left byte for byte alone** (FR-021), following spec 007's FR-008 rather than inventing a second rule. |
| `addPhotograph(entry)` | Read, merge by `id`, write. **Returns whether it was kept** rather than setting a flag (FR-016a, research D6). Refuses when the gallery is full or the entry is over size. |
| `setCaption(id, text)` | Read, replace that one entry's caption, write. Whitespace only removes it. |
| `removePhotograph(id)` | Read, drop that one entry, write. Every other photograph is left exactly as it was. |
| `clearGallery()` | Removes the key. Called by `clearAllProgress` — the one line of spec 007 this feature changes (FR-022). |
| `canStoreGallery()` | Whether this device can store at all, for the sentence FR-037 re-uses. |

Every write is **read-merge-write**. Nothing replaces the gallery wholesale, so two tabs cannot lose
each other's work (FR-020, SC-016).

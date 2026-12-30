# Data model: Design library by occasion

What changes in the model, and the constraints a validator or a type must enforce. Nothing here is a
new entity: the feature adds one field, one rule and one derived shape.

## Changed: `Decoration`

`src/core/content/decoration.ts`.

| Field | Status | Constraint |
| --- | --- | --- |
| `id` | unchanged | — |
| `name` | unchanged | `LocalisedText`, non-blank per locale |
| `craft` | unchanged | open identifier; must resolve |
| `materials` | unchanged | at least one, each must resolve (`R-NO-MATERIAL`) |
| `occasions` | unchanged | at least one, each must resolve (`R-NO-OCCASION`) |
| `edible` | unchanged | — |
| **`image`** | **new, required** | `StepImage`: a required `asset` that must resolve in the manifest, and required `alt` text non-blank per locale |

**Required, not optional.** An optional picture would let the library's checks pass by examining
nothing, which is the failure specs 005 and 008 both recorded. It therefore needs no row in
`specs/002-content-model/data-model.md`'s registry of optional fields, and
`tests/unit/optional-fields-documented.test.ts` must stay green without an edit.

**Not added**: `difficulty` (FR-003) and any reference to a lesson (FR-004). Both are derived in the
engine from `Lesson.produces`, because a copy on the decoration would be a second opinion that can
drift from the first.

## New rule: `R-DECORATION-NOT-PRODUCED`

`src/core/validation/rules/references.ts`. Severity **error**.

> `decoration "<id>" is defined and no lesson produces it. A learner cannot make what nothing
> teaches, so it must not reach the design library.`

Fires once per decoration that no lesson's `produces` names. Why a new rule and not an extension of
`W-UNUSED-DEFINITION` is research D3: that rule does not cover decorations at all, and it is a
warning where FR-006 requires a refusal.

## Derived shape: `DesignEntry`

`src/engine/designs.ts`. Computed, never stored, never authored.

| Field | Derivation |
| --- | --- |
| `decoration` | the `Decoration` itself — the interface needs five of its fields |
| `difficulty` | the easiest `difficulty` among the lessons that produce it, by `compareDifficulty` (FR-005) |
| `lessonIds` | every lesson that produces it, in course order, earliest first (FR-007, FR-021a) |
| `templateIds` | every template whose `decoration` is this one; empty is normal and means FR-020's control is absent |

Ordering of the list itself: course order by the earliest producing lesson (FR-008a). A decoration no
lesson produces never enters it, which the rule above makes unshippable and a count test makes
visible.

## Message keys

Twelve added to `MESSAGE_KEYS` and both catalogues; one reused.

| Key | Purpose |
| --- | --- |
| `designs.title` | the library's heading |
| `designs.intro` | what the library is, in one sentence |
| `designs.forOccasion` | an occasion view's heading, with the occasion as a parameter |
| `designs.madeOf` | labels the materials |
| `designs.filterCraft` | the craft control's label |
| `designs.filterDifficulty` | the difficulty control's label |
| `designs.filterAny` | the value meaning no narrowing |
| `designs.noMatches` | FR-015's empty result. **One unit with parameters**, never two joined fragments |
| `designs.clearFilters` | FR-015's way out |
| `designs.made` | FR-021's mark |
| `designs.openLesson` | the link to the lesson |
| `designs.openTemplate` | the link to the sheet, present only where one exists |
| *`safety.chokingHazard`* | **reused, not added.** FR-010b forbids a second wording of a caution spec 006 already wrote |

## Assets

Six new `photograph` entries, one per decoration, declared in `imagery/origins.json` as `generated`
with a ledger entry each. Fifty-eight assets become sixty-four.

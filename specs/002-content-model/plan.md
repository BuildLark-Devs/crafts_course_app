# Implementation Plan: Core content model and engine contracts

**Branch**: `002-content-model` · **Date**: 2026-12-26 · **Spec**: [spec.md](spec.md)

**Input**: Feature specification at `specs/002-content-model/spec.md`

## Summary

Course content becomes typed data that the build validates. `core` gains eleven entity types, three
closed taxonomies and a validator; `content` gains a catalogue and a course; `app` runs the
validator while composing, so malformed content fails the build. `engine` gains nothing and learns
nothing about any craft.

Two rules from constitution principle VI move from prose into the model: a step that declares a
hazard cannot typecheck without a precaution, and a substitution that changes whether the result can
be eaten fails the build.

No new dependency. No generated imagery.

## Technical Context

| Aspect | Value |
| --- | --- |
| Language | TypeScript 7.1.2, strict, `noUncheckedIndexedAccess` |
| New dependencies | **None.** See research D3 |
| Testing | Vitest 5.1.2, fixtures under `tests/fixtures/` |
| Validation entry points | `src/app` at module scope, and a test. Research D4 |
| Target | Static export; no runtime validation because there is no runtime |
| Performance goal | Validation adds under 5 s to a build (SC-008) |
| Scale | One course, tens of lessons, hundreds of catalogue entries. Nothing here needs to scale further |

No unknowns remain. The two the specification deferred are settled in
[research.md](research.md) as D1 and D2.

## Constitution Check

| Principle | Status | How |
| --- | --- | --- |
| I · Content-Engine Separation | Pass | Crafts and occasions are content, not vocabulary (D1). SC-005 measures that the engine names none |
| II · English Codebase, Bilingual Interface | Pass, with a deviation below | Code and documentation in English. Content text is untranslated placeholder until spec 003 |
| III · Spec-Driven Delivery, One PR per Spec | Pass | One branch, one pull request, reviewed before spec 003 begins |
| IV · Tested Before Merge | Pass | Validator covered by one test per rule; both the build and the test gate fail on bad content (D4) |
| V · Secrets Never Enter the Repository | Pass | Nothing in this feature touches credentials |
| VI · Honest and Safe Instruction | Pass, strengthened | Edibility required and cross-checked; hazards require precautions at the type level; substitutions may not change edibility |

### What the Constitution Check found before implementation began

The gate was not a formality here. Checking the specification against the constitution's content
model constraints found four requirements the specification had missed, and the specification was
amended rather than the gate waived:

| Constitution says | Specification said | Now |
| --- | --- | --- |
| Every lesson MUST declare an estimated working time | Optional | Required (FR-017) |
| A precaution MUST come before a step involving heat, blades or wire | A step had an optional note | Steps declare hazards as data; a declared hazard without a precaution does not typecheck (FR-022, FR-023) |
| Material substitutions MUST be stated explicitly and never implied | Not modelled | Modelled, and a substitution that changes edibility fails the build (FR-024) |
| Decorations MUST be filterable by occasion | Not modelled | Occasions modelled now, browsing deferred to spec 009 (FR-025) |

Twenty-one requirements became twenty-five, ten entities became eleven. The amendment is recorded in
[checklists/requirements.md](checklists/requirements.md).

The placement rule is the one worth noting. "A precaution MUST carry before the step, not after it"
cannot be enforced by asking authors to write carefully, and a free-text note field makes the wrong
thing as easy as the right one. Turning hazards into data makes the obligation checkable: the
content states that a step involves heat, and the type system then refuses a step that says so
without a precaution.

### Deviations

| Deviation | Why | Expires |
| --- | --- | --- |
| Fixture and content text is untranslated placeholder, against principle II | Spec 003 defines how strings are carried. Inventing a scheme here would be guessing at that specification's work | Spec 003 |
| A purpose-written validator rather than a package, against the stated preference for a package over bespoke | Recorded in full as research D3: a schema library solves runtime parsing of untrusted input, which this project does not do. The rules that remain are cross-reference logic the library would not express anyway | Revisit if content ever arrives from outside the repository |

## Project Structure

### Documentation (this feature)

```text
specs/002-content-model/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── checklists/
│   └── requirements.md
└── contracts/
    ├── vocabulary.md
    └── validation-rules.md
```

### Source code

```text
src/
├── core/
│   ├── content/          # the eleven entity types and the three taxonomies
│   ├── validation/       # the validator, its rules and the diagnostic type
│   └── index.ts          # the public vocabulary
├── engine/               # unchanged by this feature
├── content/
│   ├── catalogue/        # crafts, occasions, materials, tools, templates
│   ├── course.ts         # the course, its units and lessons
│   └── index.ts
└── app/
    └── content.ts        # composes the course and validates it at module scope

tests/
├── fixtures/             # the fixture unit, typed against core
└── unit/
    ├── content-fixture.test.ts      # SC-006: every entity exercised
    ├── content-validation.test.ts   # SC-001, SC-002: one case per rule
    └── engine-craft-free.test.ts    # SC-005: the engine names no craft
```

`tests/fixtures` imports `src/core` and nothing else. No layer but `src/app` imports `src/content`,
which rule R4 already enforces and `npm run lint` already checks.

## Complexity Tracking

| Item | Simpler alternative rejected | Why |
| --- | --- | --- |
| A bespoke validator | Zod | Research D3. The library's strength is runtime parsing of untrusted input; the work here is graph integrity, which it does not express |
| Hazards as structured data on a step | A free-text warning field | A free-text field cannot be checked, and principle VI's placement requirement cannot be enforced by prose |
| Occasions modelled now | Deferring them to spec 009 | The field belongs to the decoration. Adding it in spec 009 would mean revisiting every decoration written for spec 006 |
| A discriminated union for hazard and precaution | Validating both in the validator | It costs nothing in the type and catches the mistake while the author is still typing |
| Materials referenced by id, checked by the validator | Materials embedded by value, checked by types | Embedding duplicates the catalogue in every decoration and makes an edibility correction a search-and-replace. Research D2 |

## Post-design Constitution Check

Unchanged. The design adds no dependency, no runtime, no credential and no craft knowledge to the
engine. The two deviations above are the only ones, and both are recorded with the condition that
ends them.

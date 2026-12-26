# Research: Core content model and engine contracts

**Feature**: 002-content-model · **Date**: 2026-12-26

Seven decisions. Two were left here deliberately by the specification; the rest surfaced while
resolving them.

## D1 · How the shared vocabulary describes a craft without naming any

**Decision.** `core` defines what a craft *is* — an identifier and a name — and types a craft
reference as an opaque identifier, never as a union of known crafts. The set of crafts that actually
exist is declared in `content`, which derives its own literal union from that declaration and
authors lessons through a helper typed against it. The engine receives the opaque identifier and
never learns which crafts exist.

**Rationale.** FR-013 and constitution principle I both say adding a craft must not edit the engine.
A union in `core` would make every new craft a change to the shared vocabulary, which is the one
layer that must stay still. Deriving the union inside `content` keeps the compile-time check where
the knowledge lives: a lesson that names a craft that was never declared fails to typecheck, in the
content layer, without `core` or `engine` knowing a single craft name.

**Alternatives considered.**

- *A closed union in `core`*: the obvious implementation. Rejected: it is exactly what FR-013
  forbids, and the failure is silent — everything works until the third craft arrives.
- *A bare `string`*: nothing to maintain, and nothing checked. A typo in a craft reference would
  reach a build. Rejected.
- *Type parameters threaded through every entity*: `Lesson<C>`, `Course<C>` and so on would give
  full compile-time checking everywhere. Rejected as the contortion the planning brief warned
  about: every signature in the engine would carry a parameter it has no use for, to solve a problem
  the content layer can solve alone.

The same reasoning applies to occasions (FR-025), which are declared the same way.

## D2 · Which parts of the edibility rule the type system can carry

**Decision.** Split by whether the rule crosses a reference.

| Rule | Carried by | Why |
| --- | --- | --- |
| A material declares edibility | Types | A required field with no default. Unrepresentable when absent. |
| A decoration declares edibility | Types | Same. |
| A step with a hazard carries a precaution | Types | A discriminated union: no hazards, or hazards *and* a precaution. |
| A decoration marked edible uses only edible materials | Validator | Crosses an identifier to another item. |
| A substitution does not change edibility | Validator | Same. |
| Identifiers unique, references resolve, steps ordered | Validator | Structural facts about the whole graph. |

**Rationale.** The brief asked for unrepresentability wherever it does not contort the model. Two of
the three safety rules are expressible for free: a required field cannot be omitted, and the
hazard-and-precaution pair is a textbook discriminated union. The third cannot be, because the
decoration names its materials by identifier and the type system cannot follow an identifier.

Making it representable in types would mean embedding each material by value inside every decoration
that uses it, so the union `{ edible: true; materials: EdibleMaterial[] }` could be expressed. That
duplicates the material catalogue across every decoration, which breaks the single definition the
specification requires and makes an edibility correction a search-and-replace across the course.
That is the contortion, so it is refused.

**Alternatives considered.**

- *Everything in the validator, nothing in types*: simpler to explain, but throws away two checks
  that cost nothing and that catch the mistake while the author is still typing.
- *Materials embedded by value*: described above. Rejected.
- *A branded `EdibleDecoration` type constructed only through a checking factory*: a middle path,
  and the factory would still perform the check at runtime. It buys a stronger signature for the
  same actual check, at the cost of a second way to construct a decoration. Rejected as not worth
  the second path.

## D3 · Whether a schema validation library is needed

**Decision.** No library. A purpose-written validator lives in `core`.

**Rationale.** The constitution's ordering is to prefer the platform over a package, and a package
over a bespoke implementation, so bespoke needs a reason rather than a preference. The reason is
that a schema library solves a problem this project does not have.

A schema library's job is to turn untrusted external input into typed values at runtime. This
content is not external input: it is typed source in the repository, compiled by the same type
checker that compiles the engine, and it has already been through code review. Shape is therefore
checked before the validator runs at all.

What is left is referential integrity across a graph, identifier uniqueness, step ordering, and two
domain rules about edibility. No schema library does those declaratively; in Zod they would be
written as `superRefine` callbacks, which is the same bespoke logic, plus a parallel schema that
restates every type and can drift from it. The package would add a dependency and a second source of
truth while leaving the real work exactly where it was.

**Alternatives considered.**

- *Zod*: the default choice, and genuinely good at its job. Rejected for the reasons above. Worth
  revisiting if content ever arrives from outside the repository, which the constitution's
  pre-rendering constraint currently rules out.
- *JSON Schema with a validator*: the same objection, plus a second language to maintain.
- *Type assertions only, no validator*: would leave every cross-reference rule unchecked, including
  both safety rules. Refused on principle VI grounds.

## D4 · Where validation runs so that it fails both gates

**Decision.** One implementation in `core`, two call sites. `src/app` runs it at module scope while
composing the course, so `npm run build` fails during static generation. A test runs it over the same
content, so `npm run test` fails with readable output. No new script and no new build step.

**Rationale.** FR-003 requires the build to fail, and principle IV requires the test gate to catch
it too; a check wired into only one of them can be bypassed by whoever is in a hurry. Running it
from the composition root is the honest place: `src/app` is the only layer allowed to import
`content`, so it is the only layer that can see the whole course, and a course it cannot validate is
one it must not render. The test exists because a Next.js build failure is a poor place to read a
diagnostic, not because the build check is insufficient.

**Alternatives considered.**

- *A `prebuild` script, like `check-no-secrets`*: consistent with spec 001, but it would need a
  TypeScript loader to import typed content from a plain Node script. More machinery for the same
  result.
- *Validation inside each page*: scattered, and a page nobody renders validates nothing.

## D5 · The shape of a validation failure

**Decision.** Every failure is a diagnostic with a stable rule identifier, an author-facing path and
a sentence. Rendered as:

```text
content: R-DANGLING-MATERIAL
  at  course "crafts" › unit "sugar-flowers" › lesson "fondant-rose" › materials[1]
  why lesson "fondant-rose" requires material "gum-tragacanth", which no material defines.
```

Paths are built from identifiers rather than array indices wherever an identifier exists, because an
author searches for `fondant-rose`, not for `units[0].lessons[2]`. Rule identifiers are stable and
documented, so a message can be looked up.

**Rationale.** SC-002 is measured by whether a reviewer who has never read the validator can fix the
defect from the output alone. That rules out both bare assertion failures and messages that quote
internal structure.

## D6 · Where the fixture unit lives

**Decision.** `tests/fixtures/`, typed against `core`, not in `src/content`.

**Rationale.** The layer rules make `src/app` the only importer of `src/content`, so a fixture placed
there could not be reached by tests without weakening a rule. It also is not course content: it must
never ship to a learner, and it must stay stable while real content changes. `tests/` may import
`src/core` freely — R5 forbids the reverse — so the fixture typechecks against the same vocabulary
the real content uses, which is what makes it a meaningful test subject.

**Alternatives considered.**

- *`src/content/fixtures`*: unreachable from tests without amending R4 or R5. An amendment is a
  constitutional change, and this does not warrant one.
- *Inline fixtures per test*: no single artefact exercising all eleven entities, so FR-019 and SC-006
  would have nothing to measure.

## D7 · Taxonomies that may be closed

**Decision.** Difficulty is `beginner | intermediate | advanced`; hazards are `heat | blade | wire`;
units of measure are `g | ml | cm | unit`. All three are closed sets in `core`.

**Rationale.** FR-013's argument is about crafts, not about every list. A closed set in `core` is
wrong when its members are craft knowledge, and right when they are craft-agnostic vocabulary that
the engine must reason about. The engine compares difficulties, so it must know the order. It
renders precautions by hazard, so it must know the kinds — and the three are the ones the
constitution itself names. It formats quantities, so it must know the units. None of them says
anything about fondant.

Difficulty carries an explicit order so that comparison lives in `core` rather than being rebuilt
from the union's declaration order wherever it is needed.

# Contract: the shared vocabulary

**Feature**: 002-content-model

What `core` exposes, and what each consumer may rely on. Field-level detail is in
[data-model.md](../data-model.md); this document fixes the boundaries.

## C1 · What `core` exports

- The eleven entity types of the data model.
- The three closed taxonomies: `Difficulty`, `Hazard`, `UnitOfMeasure`, with `Difficulty` carrying
  an explicit order.
- Opaque reference types for craft and occasion identifiers.
- The validator: one function from a course plus its catalogue to a list of diagnostics.
- The diagnostic type and its rendering.

`core` imports nothing. It names no craft, no material and no decoration.

## C2 · What `engine` may rely on

The engine consumes the entity types and the taxonomies. It may compare difficulties, group steps,
read hazards and precautions, and format quantities.

The engine MUST NOT:

- contain the name of any craft, material, occasion or decoration;
- branch on a specific identifier value;
- import `content`, which rule R4 already forbids.

SC-005 is measured against this: a search of `src/engine` for any declared craft, material or
decoration name returns nothing.

## C3 · What `content` provides

- The catalogue: crafts, occasions, materials, tools, templates.
- The course and its units and lessons.
- Its own literal union of declared craft and occasion ids, derived from the catalogue, so that a
  lesson naming an undeclared craft fails to typecheck inside `content`.

`content` imports `core` only, which rule R3 already enforces.

## C4 · What `app` does

`src/app` is the only layer that may import `content`. It composes the course, runs the validator at
module scope, and refuses to build when any diagnostic is an error. A course it cannot validate is
one it must not render.

## C5 · The validator's contract

- It is pure: same input, same diagnostics, no file access, no clock, no network.
- It reports **every** violation it finds, not the first. An author fixing content one build at a
  time is the failure mode this avoids.
- Diagnostics are ordered by position in the course, so the output reads in the order an author
  would walk the content.
- Errors fail the build; warnings do not. Nothing else distinguishes them.

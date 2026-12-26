/**
 * Identifier types for the content vocabulary.
 *
 * These are plain strings on purpose. A union of known values here would mean that adding a craft
 * edits `core`, which constitution principle I forbids and FR-013 rules out (research D1).
 *
 * The checking happens where the knowledge lives: the content layer declares its catalogue with
 * `as const satisfies`, derives a literal union from it, and authors lessons through helpers typed
 * against that union. A craft that was never declared therefore fails to typecheck inside
 * `src/content`, while `core` and `engine` still know no craft exists.
 *
 * Confusing one kind of identifier for another is caught by the validator as a dangling reference,
 * which is the right place for it: that mistake crosses a reference, and the type system cannot
 * follow a reference (research D2).
 */

/** Identifies a craft, such as working in fondant. Declared in content, never here. */
export type CraftId = string;

/** Identifies an occasion a decoration suits, such as a wedding. Declared in content. */
export type OccasionId = string;

/** Identifies a material, a tool, a template, a decoration, a lesson, a unit or a course. */
export type EntityId = string;

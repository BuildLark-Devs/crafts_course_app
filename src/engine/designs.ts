import type { Catalogue, Course, Decoration, Difficulty } from '../core/index';
import { compareDifficulty } from '../core/index';

/**
 * What the design library lists.
 *
 * Teaching logic, not website logic, exactly as `lessonOutlines` is: which designs exist and in what
 * order is a property of the course, while the address each one links to belongs to `src/app`.
 *
 * **Two named arguments, not a `ContentBundle`** (research D2). The bundle is declared in
 * `src/core/validation/types.ts`, exists in order to be validated, and carries an asset manifest this
 * function has no use for. Taking it would make the engine depend on the validator's vocabulary for
 * nothing. A `Course` and a `Catalogue` say exactly what is read.
 */

export interface DesignEntry {
  /**
   * The decoration itself, not a copy of some of its fields.
   *
   * The interface needs five of them — name, craft, materials, edibility and picture — and
   * re-deriving those in `src/app` would move content shaping out of the engine for no gain.
   */
  readonly decoration: Decoration;

  /**
   * The easiest difficulty among the lessons that produce it (FR-005).
   *
   * Derived, never declared. A `difficulty` field on the decoration would be a second opinion that
   * can drift from the lesson's, and the learner's question — can I make this — is answered yes if
   * any route is within reach.
   */
  readonly difficulty: Difficulty;

  /** Every lesson that produces it, in course order, earliest first (FR-007, FR-021a). */
  readonly lessonIds: readonly string[];

  /**
   * Every template bound to it, possibly none.
   *
   * Empty is normal and means FR-020's control is absent: whether a sheet is offered is derived from
   * this list rather than authored, so it cannot point at nothing. Two of the six designs have none.
   */
  readonly templateIds: readonly string[];
}

/**
 * Every design the course teaches, in course order.
 *
 * **A decoration no lesson produces never enters the index and is silently omitted.** That is the
 * shape specs 005 and 008 were both bitten by — a check that examines nothing looks exactly like a
 * check that passed. Two things keep it visible rather than one: `R-DECORATION-NOT-PRODUCED` makes
 * such a decoration unshippable, and `tests/unit/design-entries.test.ts` asserts that the number of
 * entries equals the number of decorations for the real catalogue, which fails loudly if the rule
 * ever stops firing.
 */
export function designEntries(
  course: Course,
  catalogue: Catalogue,
): readonly DesignEntry[] {
  /*
   * One walk, two answers.
   *
   * Walking the lessons in course order and appending each produced decoration the first time it is
   * seen gives FR-008a's ordering for free — a design taught by several lessons takes the position
   * of the earliest — and the same walk accumulates every producing lesson, so FR-005's easiest
   * difficulty is a reduction over what was collected rather than a second traversal.
   */
  const order: string[] = [];
  const producedBy = new Map<string, { lessons: string[]; difficulty: Difficulty }>();

  for (const unit of course.units) {
    for (const lesson of unit.lessons) {
      for (const id of lesson.produces) {
        const seen = producedBy.get(id);
        if (seen === undefined) {
          order.push(id);
          producedBy.set(id, { lessons: [lesson.id], difficulty: lesson.difficulty });
          continue;
        }
        seen.lessons.push(lesson.id);
        if (compareDifficulty(lesson.difficulty, seen.difficulty) < 0) {
          seen.difficulty = lesson.difficulty;
        }
      }
    }
  }

  const byId = new Map(catalogue.decorations.map((item) => [item.id, item]));

  /*
   * The templates run from the decoration (research D7). `Template.decoration` points this way
   * already, so no index is needed. `Lesson.templates` exists but answers a different question —
   * which sheets a lesson offers, not which sheets exist for a design.
   */
  const entries: DesignEntry[] = [];
  for (const id of order) {
    const decoration = byId.get(id);
    // A lesson producing something the catalogue does not declare is R-DANGLING-REF's business.
    if (decoration === undefined) continue;
    const produced = producedBy.get(id);
    if (produced === undefined) continue;
    entries.push({
      decoration,
      difficulty: produced.difficulty,
      lessonIds: produced.lessons,
      templateIds: catalogue.templates
        .filter((template) => template.decoration === id)
        .map((template) => template.id),
    });
  }

  return entries;
}

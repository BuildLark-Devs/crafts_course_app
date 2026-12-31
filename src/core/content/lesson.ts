import type { LocalisedText } from '../i18n/text';
import type { Checkpoint } from './checkpoint';
import type { CraftId, EntityId } from './ids';
import type { Step, StepImage } from './step';
import type { Difficulty, UnitOfMeasure } from './taxonomies';

/** How much of a material a lesson needs. */
export interface Quantity {
  /** Positive. Zero or negative fails validation. */
  readonly amount: number;
  readonly unit: UnitOfMeasure;
}

/**
 * A lesson's requirement for a material, which is not the same thing as the material itself.
 *
 * `substitutes` carries constitution principle VI's rule that substitutions be stated explicitly
 * and never implied. A substitute must differ from what it replaces and must match its edibility:
 * offering cold porcelain in place of fondant is the swap the principle exists to prevent.
 */
export interface LessonMaterial {
  readonly material: EntityId;
  /** Absent means "as needed". */
  readonly quantity?: Quantity;
  /** May be empty. Each entry is a material that may replace this one. */
  readonly substitutes: readonly EntityId[];
}

/** One thing a learner makes from start to finish. */
export interface Lesson {
  readonly id: EntityId;
  readonly title: LocalisedText;
  /** What the learner will have made by the end. */
  readonly objective: LocalisedText;
  readonly craft: CraftId;
  readonly difficulty: Difficulty;
  /** Required and positive. The constitution requires every lesson to declare one. */
  readonly estimatedMinutes: number;
  /** At least one. */
  readonly materials: readonly LessonMaterial[];
  /** May be empty: some lessons are worked by hand. */
  readonly tools: readonly EntityId[];
  /** May be empty: not every lesson works to a printed shape. */
  readonly templates: readonly EntityId[];
  /**
   * The picture a learner sees before they decide to start.
   *
   * Required, because FR-027 says every lesson has one and an optional field is a field somebody
   * forgets. It is a `StepImage` rather than a bare identifier for the same reason a step's is: an
   * image cannot exist here without alternative text, in both languages, and that obligation is
   * unconditional rather than something a validator has to catch.
   *
   * Spec 006 found that this field did not exist at all, so FR-027 could not have been satisfied by
   * any content. data-model.md did not name it.
   */
  readonly cover: StepImage;

  /** At least one, ordered. */
  readonly steps: readonly Step[];
  /** At least one decoration. */
  readonly produces: readonly EntityId[];

  /**
   * The short check a learner can work through before spending materials on a mistake.
   *
   * Required, so that *every lesson can be checked* is a fact rather than a hope, and so that a
   * future lesson cannot ship without one. This is the fourth time a specification has found a
   * field it needed absent from this model — spec 006 found no cover, spec 008 found no size, spec
   * 009 found no picture — and the fourth time the answer has been a required field rather than an
   * optional one.
   *
   * Required also removes a filter: the checkpoint route enumerates every lesson rather than the
   * lessons that have one, unlike spec 009's occasion route, which had to enumerate only the
   * occasions some design declares.
   *
   * **No field this feature adds is optional**, so `specs/002-content-model/data-model.md` needs no
   * new row and `tests/unit/optional-fields-documented.test.ts` has nothing new to find.
   */
  readonly checkpoint: Checkpoint;
}

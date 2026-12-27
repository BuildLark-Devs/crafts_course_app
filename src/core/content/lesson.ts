import type { LocalisedText } from '../i18n/text';
import type { CraftId, EntityId } from './ids';
import type { Step } from './step';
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
  /** At least one, ordered. */
  readonly steps: readonly Step[];
  /** At least one decoration. */
  readonly produces: readonly EntityId[];
}

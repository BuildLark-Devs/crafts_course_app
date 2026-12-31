import type { LocalisedText } from '../i18n/text';
import type { FinalProject } from './final-project';
import type { EntityId } from './ids';
import type { Lesson } from './lesson';
import type { Difficulty } from './taxonomies';

/** A themed group of lessons, such as a set of flowers or a set of figures. */
export interface Unit {
  readonly id: EntityId;
  readonly title: LocalisedText;
  readonly summary: LocalisedText;
  /** The unit's own level, stated by the author rather than computed from its lessons. */
  readonly difficulty: Difficulty;
  /** At least one, ordered. */
  readonly lessons: readonly Lesson[];
}

/** The whole body of instruction. */
export interface Course {
  readonly id: EntityId;
  readonly title: LocalisedText;
  readonly description: LocalisedText;
  /** At least one, ordered. */
  readonly units: readonly Unit[];
  /**
   * What a learner is invited to make once the lessons are behind them.
   *
   * **Required, not optional.** This is the fifth time the model has had nothing to attach a new
   * idea to — spec 006 found `Lesson` had no cover, spec 008 found `Decoration` had no size, spec
   * 009 found it had no picture, spec 010 found there was no question anywhere — and the fourth
   * time the answer has been *required*. An optional field lets a check pass by examining nothing;
   * a required one makes forgetting it a compile error (FR-001, SC-001).
   */
  readonly finalProject: FinalProject;
}

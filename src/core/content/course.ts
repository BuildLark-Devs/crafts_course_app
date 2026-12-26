import type { EntityId } from './ids';
import type { Lesson } from './lesson';
import type { Difficulty } from './taxonomies';

/** A themed group of lessons, such as a set of flowers or a set of figures. */
export interface Unit {
  readonly id: EntityId;
  readonly title: string;
  readonly summary: string;
  /** The unit's own level, stated by the author rather than computed from its lessons. */
  readonly difficulty: Difficulty;
  /** At least one, ordered. */
  readonly lessons: readonly Lesson[];
}

/** The whole body of instruction. */
export interface Course {
  readonly id: EntityId;
  readonly title: string;
  readonly description: string;
  /** At least one, ordered. */
  readonly units: readonly Unit[];
}

import type { LocalisedText } from '../i18n/text';
import type { CraftId, EntityId, OccasionId } from './ids';

/**
 * What the learner ends up with.
 *
 * `edible` is required and has no default. Its consistency with `materials` is checked by the
 * validator rather than the type system, because it crosses an identifier and the type system
 * cannot follow one (research D2).
 *
 * `edible: true` with any inedible material fails the build. `edible: false` is always accepted: an
 * author may be more cautious than the materials require, never less.
 */
export interface Decoration {
  readonly id: EntityId;
  readonly name: LocalisedText;
  readonly craft: CraftId;
  /** At least one. Everything a learner makes is made of something. */
  readonly materials: readonly EntityId[];
  /** At least one. A decoration nobody can place is one the design library could never show. */
  readonly occasions: readonly OccasionId[];
  readonly edible: boolean;
}

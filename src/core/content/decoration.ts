import type { LocalisedText } from '../i18n/text';
import type { CraftId, EntityId, OccasionId } from './ids';
import type { StepImage } from './step';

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
  /**
   * A picture of the thing itself.
   *
   * **Required, not optional.** An optional picture would let the design library's checks pass by
   * examining nothing, which is the failure specs 005 and 008 both recorded — `engine-craft-free`
   * passed vacuously for three specifications by scanning an empty directory, and an optional asset
   * manifest would have let the asset rule do the same. A required field makes forgetting it a
   * compile error, which is why this one needs no row in spec 002's registry of optional fields.
   *
   * It reuses `StepImage`, which `Lesson.cover` already uses, so a thing that is not a step already
   * does. A third type of identical shape would be a third place to forget alternative text, and
   * spec 004 gave `StepImage` its shape precisely so an image without words describing it cannot be
   * expressed at all. **The name is now wrong for two of its three uses**; renaming it would touch
   * every test in specs 004, 006 and 008 and change nothing a learner can see, so it stands.
   *
   * What is *in* the picture — one finished piece, plain background, consistent distance, no cake,
   * no hand, no group — is FR-002a and FR-002b, and no gate can see any of it. That is a row in
   * spec 009's honest table, not an oversight.
   */
  readonly image: StepImage;
}

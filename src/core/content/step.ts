import type { LocalisedText } from '../i18n/text';
import type { Hazard } from './taxonomies';

/**
 * One instruction in a lesson.
 *
 * Constitution principle VI requires a precaution to come before a step involving heat, blades or
 * wire. Prose cannot enforce placement and a free-text note makes the wrong thing as easy as the
 * right one, so hazards are data and the obligation is carried by the type: a step that declares a
 * hazard and omits its precaution does not compile (research D2).
 */
/**
 * A step's image.
 *
 * `alt` is required and has no default, on the same terms as a material's edibility in spec 002:
 * an image without text describing it cannot be expressed at all rather than merely being
 * discouraged (FR-021).
 *
 * This needs no discriminated union. The one below exists because a precaution is required *only
 * when* a hazard is declared, which is a conditional obligation; an image having alternative text
 * is not conditional (research D3).
 */
export interface StepImage {
  /**
   * Identifier of the asset.
   *
   * Whether the file exists stopped being somebody else's problem in spec 005: `R-UNKNOWN-ASSET`
   * fails the build when content names an asset the manifest does not declare, and the built-output
   * test confirms the file is served at the path the manifest states.
   */
  readonly asset: string;
  /** What the image shows, in both languages. */
  readonly alt: LocalisedText;
}

interface StepBase {
  /** 1-based. Contiguous within a lesson, no gaps and no duplicates. */
  readonly position: number;
  /** What the learner does. Required and never empty. */
  readonly instruction: LocalisedText;
  /** Absent means the step is understandable from its text alone. */
  readonly image?: StepImage;
  /** Absent means the step is not separately timed; the lesson's total still applies. */
  readonly durationMinutes?: number;
  /** Absent means there is nothing to add. A tip is never a substitute for a precaution. */
  readonly tip?: LocalisedText;
  /**
   * A printable sheet this step uses. Absent means the step needs none.
   *
   * Optional, and most steps leave it empty, exactly as most leave `image`, `precaution` and `tip`.
   * A step knows what it is asking the learner to do, and *use this sheet* is part of that; it still
   * knows nothing about decorations. `R-TEMPLATE-NOT-FOR-LESSON` refuses a step naming a template
   * whose decoration its lesson does not produce, which the type system cannot see.
   */
  readonly template?: string;
}

/** A step that involves no heat, no blade and no wire. Declaring the empty list asserts that. */
export interface SafeStep extends StepBase {
  readonly hazards: readonly [];
  /** Allowed even here: an author may warn about anything. */
  readonly precaution?: LocalisedText;
}

/** A step that involves at least one hazard, and therefore must carry its precaution. */
export interface HazardousStep extends StepBase {
  readonly hazards: readonly [Hazard, ...Hazard[]];
  /**
   * Required, and now required in both languages.
   *
   * This is where constitution principle VI meets principle II. Spec 002 made a hazardous step
   * without a precaution unrepresentable; `LocalisedText` makes one translated into a single
   * language unrepresentable too. A Spanish reader must never meet an English warning before a
   * blade, and the type is what guarantees it rather than a review (FR-008).
   */
  readonly precaution: LocalisedText;
}

export type Step = SafeStep | HazardousStep;

import type { Hazard } from './taxonomies';

/**
 * One instruction in a lesson.
 *
 * Constitution principle VI requires a precaution to come before a step involving heat, blades or
 * wire. Prose cannot enforce placement and a free-text note makes the wrong thing as easy as the
 * right one, so hazards are data and the obligation is carried by the type: a step that declares a
 * hazard and omits its precaution does not compile (research D2).
 */
interface StepBase {
  /** 1-based. Contiguous within a lesson, no gaps and no duplicates. */
  readonly position: number;
  /** What the learner does. Required and never empty. */
  readonly instruction: string;
  /** Absent means the step is understandable from its text alone. */
  readonly image?: string;
  /** Absent means the step is not separately timed; the lesson's total still applies. */
  readonly durationMinutes?: number;
  /** Absent means there is nothing to add. A tip is never a substitute for a precaution. */
  readonly tip?: string;
}

/** A step that involves no heat, no blade and no wire. Declaring the empty list asserts that. */
export interface SafeStep extends StepBase {
  readonly hazards: readonly [];
  /** Allowed even here: an author may warn about anything. */
  readonly precaution?: string;
}

/** A step that involves at least one hazard, and therefore must carry its precaution. */
export interface HazardousStep extends StepBase {
  readonly hazards: readonly [Hazard, ...Hazard[]];
  /** Required. This is the field the player shows before the instruction, never after it. */
  readonly precaution: string;
}

export type Step = SafeStep | HazardousStep;

import type { Lesson, Step } from '../core/index';

/**
 * Where a learner is in a lesson, and where they can go.
 *
 * Pure, and the same for every craft. Nothing here knows what an address looks like or what a
 * component is.
 */

export interface StepPositionInfo {
  readonly step: Step;
  /** The author's own 1-based number, not an index. */
  readonly position: number;
  readonly total: number;
  /** Absent at the first step rather than clamped, so a dead control need not be rendered. */
  readonly previous: number | undefined;
  /** Absent at the last step, for the same reason (FR-003). */
  readonly next: number | undefined;
}

/** The step at this position, with where it sits, or nothing when the lesson has no step there. */
export function stepPosition(
  lesson: Lesson,
  position: number,
): StepPositionInfo | undefined {
  const total = lesson.steps.length;
  const step = lesson.steps.find((candidate) => candidate.position === position);
  if (step === undefined) return undefined;

  return {
    step,
    position,
    total,
    previous: position > 1 ? position - 1 : undefined,
    next: position < total ? position + 1 : undefined,
  };
}

/**
 * What reaching the end means, defined once.
 *
 * FR-015 and FR-016 both depend on it, and a second definition would drift from the first.
 */
export function isComplete(position: number, total: number): boolean {
  return total > 0 && position >= total;
}

/** What a learner's device remembers about one lesson. */
export interface LessonProgress {
  readonly position: number;
  readonly reachedEnd: boolean;
}

export type OpeningView =
  { readonly kind: 'materials' } | { readonly kind: 'step'; readonly position: number };

/**
 * What a lesson opens at.
 *
 * A lesson never opened starts at the materials, because a learner about to start needs to know
 * what to gather (FR-016). One stopped part-way opens at that step (FR-014). One already finished
 * opens at the materials again, on the assumption that a learner returning to it wants to make the
 * thing a second time (FR-015).
 *
 * The third case is why progress records whether the end was reached. A player that stored only a
 * position could not tell someone who finished from someone who stopped on the last step.
 */
export function openingView(
  progress: LessonProgress | undefined,
  total: number,
): OpeningView {
  if (progress === undefined || progress.reachedEnd) {
    return { kind: 'materials' };
  }
  const position = Math.min(Math.max(progress.position, 1), Math.max(total, 1));
  return { kind: 'step', position };
}

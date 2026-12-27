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

/**
 * What a learner's device remembers about one lesson.
 *
 * `completed` is a sorted array of step positions and not a `Set`, because this value is serialised
 * and read back and a `Set` is not JSON. Keeping it sorted and free of duplicates means two records
 * that mean the same thing look the same, so a test can compare values rather than contents.
 *
 * Spec 004 stored `{ position, reachedEnd }`. A position cannot say which steps are done, and
 * `reachedEnd` inferred completion from arrival, which credits somebody who clicked to the end with
 * having made the decoration. Spec 007 replaced both: `finished` is true only because the learner
 * said so (FR-003), and `lastVisited` is where `continue` goes (FR-004).
 *
 * **There is no time anywhere in this shape and FR-006 forbids adding one.** Completed steps are a
 * set, sets merge by union, and a union needs no clock; a timestamp is how this record would become
 * an account of when somebody was awake. tests/unit/progress-store.test.ts asserts its absence.
 */
export interface LessonProgress {
  readonly completed: readonly number[];
  readonly lastVisited: number;
  readonly finished: boolean;
}

/**
 * Everything one device remembers, for every lesson it knows about.
 *
 * Keyed by lesson identifier — the identifier the content already uses, so that a later
 * synchronisation has something stable to merge on (FR-007). A lesson the course no longer has keeps
 * its entry: this version counts it in nothing and deletes nothing it does not understand (FR-008).
 */
export interface ProgressRecord {
  readonly lessons: Readonly<Record<string, LessonProgress>>;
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
 * The third case is why progress records whether the lesson was finished. A player that stored only a
 * position could not tell someone who finished from someone who stopped on the last step.
 *
 * Spec 007 changed which field says so, from `reachedEnd` to `finished`, and changed nothing else
 * here. The signature and the promise are spec 004's: this **offers** an opening view to a page that
 * may take it or not, and FR-016 of this spec keeps it that way. A version that redirected would make
 * returning to the materials impossible, which is the one thing spec 004's FR-013 protects.
 */
export function openingView(
  progress: LessonProgress | undefined,
  total: number,
): OpeningView {
  if (progress === undefined || progress.finished) {
    return { kind: 'materials' };
  }
  const position = Math.min(Math.max(progress.lastVisited, 1), Math.max(total, 1));
  return { kind: 'step', position };
}

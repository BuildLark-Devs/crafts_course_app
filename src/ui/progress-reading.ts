import {
  type LessonShape,
  lessonSummary,
  type ProgressRecord,
  summariseLessons,
} from '../engine/index';
import { readProgress, readRecord } from './lesson-progress';

/**
 * What the learner's record says about one lesson or a list of them.
 *
 * **Extracted from `ProgressSummary` by spec 016, and extracted rather than copied on purpose.**
 * The ring and the bars need exactly the reading the summary already made, and a second copy of a
 * reader is the defect this project spent three specifications undoing: `storage()` existed in
 * three copies from specs 007, 010 and 011, each with a parity test that could not make a future
 * fix reach the others, until spec 012 unified them. One reading, one place.
 *
 * **Lower-case on purpose.** `tests/unit/player-surface.test.ts` lists every export whose name
 * begins with a capital, because that is what a component name looks like, and spec 011 recorded
 * that widening that filter would weaken the one check that makes adding a component visible.
 * Spec 014 recorded that a lower-case exported function is how a pure helper stays out of it.
 *
 * It does NOT subscribe. Subscribing is the caller's business, because a component that reads once
 * and a component that follows changes want the same reading and different lifetimes.
 */

export type ProgressScope =
  | { readonly kind: 'lesson'; readonly lessonId: string; readonly totalSteps: number }
  | { readonly kind: 'lessons'; readonly lessons: readonly LessonShape[] };

export interface ProgressReading {
  readonly started: boolean;
  readonly done: number;
  readonly total: number;
}

export function readScope(scope: ProgressScope): ProgressReading {
  if (scope.kind === 'lesson') {
    const summary = lessonSummary(readProgress(scope.lessonId), scope.totalSteps);
    return { started: summary.started, done: summary.done, total: summary.total };
  }
  const record: ProgressRecord | undefined = readRecord();
  const summary = summariseLessons(scope.lessons, record);
  return { started: summary.started, done: summary.finished, total: summary.total };
}

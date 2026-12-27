import type { LessonProgress } from '../engine/index';

/**
 * Where a learner got to in a lesson, kept on their own device.
 *
 * Follows `src/ui/locale-choice.ts` exactly, including the part that matters most: a refused
 * storage read is simply no progress, never an error a learner is shown. Somebody with storage
 * disabled gets a lesson that always opens at the materials, which is a lesson that still works.
 *
 * **One key per lesson.** A single key holding the current lesson would lose a learner's place the
 * moment they opened a second lesson in another tab, and two half-finished lessons is the ordinary
 * case rather than an edge one (research D5).
 *
 * The engine owns what progress *means*: see `openingView`. This module only keeps it.
 */

const PREFIX = 'crafts-course.progress.';

function keyFor(lessonId: string): string {
  return `${PREFIX}${lessonId}`;
}

/**
 * What the device remembers about one lesson, or nothing.
 *
 * Anything unreadable, unparsable or the wrong shape is treated as nothing. A learner whose stored
 * progress was written by an older version of this site should start the lesson over, not meet an
 * error page.
 */
export function readProgress(lessonId: string): LessonProgress | undefined {
  try {
    const stored = globalThis.localStorage?.getItem(keyFor(lessonId));
    if (stored === null || stored === undefined) return undefined;

    const parsed: unknown = JSON.parse(stored);
    if (typeof parsed !== 'object' || parsed === null) return undefined;

    const { position, reachedEnd } = parsed as Partial<LessonProgress>;
    if (typeof position !== 'number' || !Number.isInteger(position) || position < 1) {
      return undefined;
    }
    if (typeof reachedEnd !== 'boolean') return undefined;

    return { position, reachedEnd };
  } catch {
    return undefined;
  }
}

/** Best effort, for the same reason as the locale choice: a learner who cannot store can still read. */
export function storeProgress(lessonId: string, progress: LessonProgress): void {
  try {
    globalThis.localStorage?.setItem(keyFor(lessonId), JSON.stringify(progress));
  } catch {
    // A browser with storage disabled is not an error the learner should be shown.
  }
}

/**
 * Records that the learner is on this step.
 *
 * `reachedEnd` is sticky on purpose: somebody who finished a lesson and then steps back through it
 * has still finished it, and FR-015 is about what the lesson opens at next time rather than about
 * where they are at this moment.
 */
export function recordVisit(lessonId: string, position: number, isLast: boolean): void {
  const previous = readProgress(lessonId);
  storeProgress(lessonId, {
    position,
    reachedEnd: isLast || previous?.reachedEnd === true,
  });
}

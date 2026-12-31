/**
 * The one accessor for a learner's browser storage.
 *
 * Three identical copies of this function existed before spec 012, in `lesson-progress.ts`,
 * `checkpoint-answers.ts` and `gallery-store.ts`. They were not carelessness. `clearAllProgress`
 * must import the clearers of the other two modules, so those modules importing *back* would be a
 * cycle the dependency gate refuses, and spec 010 and spec 011 each duplicated rather than create
 * one. A test pinned the copies to the same answer and said in its own body that it could not make
 * a future fix to one reach the other two.
 *
 * This module ends that, and the reason it can is that **it imports nothing**. A leaf is not part
 * of the cycle the clearers are in, so all three may import it while `clearAllProgress` keeps
 * importing them. That was checked rather than assumed; research D13 records the check.
 *
 * It is deliberately not exported from `src/ui/index.ts`: `tests/unit/player-surface.test.ts` lists
 * every export whose name begins with a capital, because that is what a component name looks like,
 * and spec 011 found a SCREAMING_SNAKE constant entering that list as though it rendered something.
 */

/**
 * The learner's local storage, or nothing when the browser will not give it.
 *
 * Some browsers throw on the property itself when storage is blocked, which is why this is a `try`
 * around a property read and not around a method call.
 */
export function storage(): Storage | undefined {
  try {
    return globalThis.localStorage ?? undefined;
  } catch {
    return undefined;
  }
}

import type { CheckpointAnswers } from '../engine/index';
import { mergeAnswers } from '../engine/index';

/**
 * Which checkpoint questions a learner has answered correctly, kept on their device and sent
 * nowhere.
 *
 * **The version is in the key's name**, as spec 007 settled: a reader only ever opens its own key, so
 * it never has to decide what to do with a record it cannot parse, and FR-030e — such a record is
 * left exactly as it is — becomes structural rather than something this code must remember.
 *
 * **The key is deliberately outside `crafts-course.progress.`** That prefix is swept by spec 007's
 * `legacyKeys`, which returns every key under it whose suffix is not version-shaped, and
 * `migrateLegacy` then reads each one as a spec 004 lesson record. A checkpoint record sitting there
 * would be read as a lesson's position or swept away, depending only on its suffix.
 *
 * **This module imports nothing from `lesson-progress.ts`, and that is forced rather than
 * preferred.** FR-030d requires `clearAllProgress` to take this record with it, and that guarantee
 * has to belong to the function named *clear all progress* — otherwise any other caller of it clears
 * half. So that module imports this one's clearer, which fixes the direction: importing back would
 * be a cycle the dependency gate refuses. The cost is the four lines of `storage()` below, kept in
 * both places, and `tests/unit/checkpoint-answers.test.ts` pins the pair. What that test cannot do is
 * make a future fix to one copy reach the other; the plan's honest table carries that row.
 */

/** The only key this version writes. */
const KEY = 'crafts-course.checkpoints.v1';

/**
 * A copy of spec 007's four lines, for the reason given above.
 *
 * Some browsers throw on the property itself when storage is blocked, which is why this is a `try`
 * around a property read and not around a method call.
 */
function storage(): Storage | undefined {
  try {
    return globalThis.localStorage ?? undefined;
  } catch {
    return undefined;
  }
}

/**
 * Whether this device can store anything at all.
 *
 * **This exists because the quickstart found that FR-021a was unsatisfied.** The checkpoint page
 * renders spec 007's `StorageNotice`, which shows its sentence only when `progressWriteFailed()`
 * returns true — and that flag is a module variable in `lesson-progress.ts`, set only by its own
 * `write()`. Nothing on a checkpoint page calls it, every page here is a whole load, so the flag
 * starts false and the sentence could never appear. The page looked right and said nothing.
 *
 * Importing spec 007's flag is not available: `clearAllProgress` imports this module, so importing
 * back would be a cycle. So the component reads this instead and renders the same sentence, passed
 * in as a plain value — reused word for word, never re-worded (FR-021a).
 */
export function canStore(): boolean {
  const store = storage();
  if (store === undefined) return false;
  try {
    // A read is enough: a browser that blocks storage throws here, and a quota that is full does
    // not — which is right, because a full quota is a failed *write* and is reported by the write.
    store.getItem(KEY);
    return true;
  } catch {
    return false;
  }
}

/* -------------------------------------------------------------------------- *
 * Reading
 * -------------------------------------------------------------------------- */

/** A lesson's entry, or `undefined` if it is missing or malformed. */
function readLesson(value: unknown): readonly string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  if (!value.every((id) => typeof id === 'string' && id.length > 0)) return undefined;
  return [...new Set(value as string[])].sort();
}

/**
 * What this device remembers, or `undefined` when there is nothing this version can read.
 *
 * A key that does not parse yields `undefined` **and is not touched**. The test asserts that on the
 * stored bytes rather than on this return value, because a version of this function that rewrote the
 * key while returning `undefined` would satisfy any weaker assertion.
 */
export function readAnswers(): CheckpointAnswers | undefined {
  const store = storage();
  if (store === undefined) return undefined;

  let stored: string | null;
  try {
    stored = store.getItem(KEY);
  } catch {
    return undefined;
  }
  if (stored === null) return undefined;

  let parsed: unknown;
  try {
    parsed = JSON.parse(stored);
  } catch {
    // Unreadable. Behave as though there were nothing, and leave the bytes where they are.
    return undefined;
  }
  if (typeof parsed !== 'object' || parsed === null) return undefined;

  const { lessons } = parsed as Record<string, unknown>;
  if (typeof lessons !== 'object' || lessons === null) return undefined;

  const result: Record<string, readonly string[]> = {};
  for (const [lessonId, value] of Object.entries(lessons as Record<string, unknown>)) {
    const answered = readLesson(value);
    if (answered !== undefined) result[lessonId] = answered;
  }
  return { lessons: result };
}

/** The questions of one lesson this device remembers as answered correctly. */
export function answeredCorrectly(lessonId: string): ReadonlySet<string> {
  return new Set(readAnswers()?.lessons[lessonId] ?? []);
}

/* -------------------------------------------------------------------------- *
 * Writing
 * -------------------------------------------------------------------------- */

/**
 * Read, merge, store. The only way anything is written.
 *
 * Nothing here replaces a record, so a concurrent write cannot lose the other tab's work. What
 * remains is the few microseconds between the read and the store; `localStorage` offers no
 * compare-and-swap, and spec 007's research D3 recorded that limit rather than hiding it.
 *
 * **Called only for an answer that was correct.** A wrong answer reaches this module not at all,
 * which is why no shape here could describe one.
 */
export function recordCorrect(lessonId: string, questionId: string): boolean {
  const store = storage();
  if (store === undefined) return false;

  const merged = mergeAnswers(readAnswers() ?? { lessons: {} }, {
    lessons: { [lessonId]: [questionId] },
  });
  try {
    store.setItem(KEY, JSON.stringify(merged));
    return true;
  } catch {
    // A learner who cannot store can still answer. The return value is how the component knows to
    // say so, in the sentence the course already has (FR-021a).
    return false;
  }
}

/* -------------------------------------------------------------------------- *
 * Clearing
 * -------------------------------------------------------------------------- */

/**
 * Forget every checkpoint answer (FR-030d).
 *
 * Called by `clearAllProgress`, never by a component. A reset that spared this record would leave
 * the course still knowing what a learner deliberately destroyed — spec 007's own reason for taking
 * the spec 004 keys with it.
 */
export function clearCheckpointAnswers(): void {
  const store = storage();
  if (store === undefined) return;
  try {
    store.removeItem(KEY);
  } catch {
    // Nothing to clear, and nothing a learner can do about it.
  }
}

/* -------------------------------------------------------------------------- *
 * The other tab
 * -------------------------------------------------------------------------- */

/**
 * Calls `listener` when another tab changes this record. Returns the function that stops listening.
 *
 * The browser's own event, so no dependency. A `null` key means the other tab cleared storage
 * wholesale, which this treats as a change like any other.
 */
export function subscribeToAnswers(listener: () => void): () => void {
  const handle = (event: StorageEvent): void => {
    if (event.key === null || event.key === KEY) listener();
  };
  globalThis.addEventListener?.('storage', handle);
  return () => globalThis.removeEventListener?.('storage', handle);
}

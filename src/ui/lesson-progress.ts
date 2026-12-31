import type { LessonProgress, ProgressRecord } from '../engine/index';
import { clearCheckpointAnswers } from './checkpoint-answers';
import { clearGallery } from './gallery-store';

/**
 * What a learner's device remembers, kept on that device and sent nowhere.
 *
 * **The version is in the key's name, not only in its value.** That is the decision the rest of this
 * module follows from (research D1). A reader only ever opens its own key, so it never has to decide
 * what to do with a record it cannot parse — and FR-008, which says such a record must be left
 * exactly as it is, becomes something the design cannot violate rather than something this code has
 * to remember. A future `v3` will leave `v2` alone for the same reason, without being told to.
 *
 * Had the version lived only inside the value, a writer would have had to write into the key it had
 * just failed to read, which is the deletion FR-008 forbids, dressed as an upgrade.
 *
 * **No function here replaces a record.** Every write is read, merge, store: `completed` merges by
 * union, `finished` by or. Contract C3 makes that structural rather than a matter of calling this
 * module correctly, because with a union a last write loses nothing while with a replace it loses
 * everything the other tab did.
 *
 * The engine owns what progress *means*: see `openingView`, `lessonSummary` and `summariseLessons`.
 * This module only keeps it.
 */

/** The only key this version writes. Research D1. */
const KEY = 'crafts-course.progress.v2';

/** Spec 004 wrote `crafts-course.progress.<lessonId>`; the shared start is how they are found. */
const PREFIX = 'crafts-course.progress.';

/** A key under the prefix belongs to some version of this record, not to a lesson. */
const VERSION_SUFFIX = /^v\d+$/;

function storage(): Storage | undefined {
  try {
    return globalThis.localStorage ?? undefined;
  } catch {
    // Some browsers throw on the property itself when storage is blocked.
    return undefined;
  }
}

/* -------------------------------------------------------------------------- *
 * Reading
 * -------------------------------------------------------------------------- */

/**
 * One lesson's entry, validated, or `undefined` if it is missing or malformed.
 *
 * A malformed lesson costs that lesson and nothing else, per data-model.md's constraint table: every
 * other lesson in the same record survives it.
 */
function readLesson(value: unknown): LessonProgress | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  const { completed, lastVisited, finished } = value as Record<string, unknown>;

  if (!Array.isArray(completed)) return undefined;
  if (
    !completed.every(
      (step) => typeof step === 'number' && Number.isInteger(step) && step >= 1,
    )
  ) {
    return undefined;
  }
  if (
    typeof lastVisited !== 'number' ||
    !Number.isInteger(lastVisited) ||
    lastVisited < 1
  ) {
    return undefined;
  }
  if (typeof finished !== 'boolean') return undefined;

  return { completed: sortedUnique(completed as number[]), lastVisited, finished };
}

function sortedUnique(steps: readonly number[]): readonly number[] {
  return [...new Set(steps)].sort((a, b) => a - b);
}

/**
 * The whole record, or `undefined` when there is none this version can read.
 *
 * A `v2` key that does not parse yields `undefined` **and is not touched**. That asymmetry is the
 * point of spec 007 and tests/unit/progress-store.test.ts asserts it on the stored bytes rather than
 * on this return value, because a version of this function that rewrote the key while returning
 * `undefined` would satisfy any weaker test.
 */
function readRecordOnly(): ProgressRecord | undefined {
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

  const result: Record<string, LessonProgress> = {};
  for (const [lessonId, value] of Object.entries(lessons as Record<string, unknown>)) {
    const lesson = readLesson(value);
    if (lesson !== undefined) result[lessonId] = lesson;
  }
  return { lessons: result };
}

/**
 * The record a learner has, migrating spec 004's keys the first time if there is no `v2` key yet.
 *
 * Migration runs only when there is no `v2` key at all. A record this version wrote, or one it could
 * not read, both stop it: the second because `readRecordOnly` cannot distinguish them and must not
 * overwrite either, and that is correct — reconstructing a record over a real one would be worse than
 * showing nothing.
 */
export function readRecord(): ProgressRecord | undefined {
  const existing = readRecordOnly();
  if (existing !== undefined) return existing;

  const store = storage();
  if (store === undefined) return undefined;
  // A key is present but unreadable: leave it, and claim no progress.
  try {
    if (store.getItem(KEY) !== null) return undefined;
  } catch {
    return undefined;
  }

  const migrated = migrateLegacy();
  if (migrated === undefined) return undefined;
  write(migrated);
  return migrated;
}

/** What this device remembers about one lesson, or nothing. */
export function readProgress(lessonId: string): LessonProgress | undefined {
  return readRecord()?.lessons[lessonId];
}

/* -------------------------------------------------------------------------- *
 * Migration
 * -------------------------------------------------------------------------- */

function legacyKeys(store: Storage): readonly string[] {
  const keys: string[] = [];
  try {
    for (let index = 0; index < store.length; index += 1) {
      const key = store.key(index);
      if (key === null || !key.startsWith(PREFIX)) continue;
      const suffix = key.slice(PREFIX.length);
      if (suffix.length === 0 || VERSION_SUFFIX.test(suffix)) continue;
      keys.push(key);
    }
  } catch {
    return keys;
  }
  return keys;
}

/**
 * Spec 004's records, carried forward by what they actually meant (research D2).
 *
 * `position: n` becomes `lastVisited: n` and `completed: [1 … n-1]`, because reaching step `n` means
 * moving on from the ones before it while step `n` itself is where the learner was, not something
 * they finished. `reachedEnd: true` becomes `finished: true` — **not an invention**: reaching the end
 * *was* spec 004's definition of done, since `openingView` sent such a learner to the materials page.
 * Carrying it forward keeps a promise the learner was already given, and FR-003's stricter definition
 * applies to work done from now on.
 *
 * This may understate a step count, because the old record never knew how many steps a lesson had and
 * this layer may not ask the content. FR-010 permits that, and understating is the safe direction:
 * it shows work left to do rather than crediting work nobody did.
 */
function migrateLegacy(): ProgressRecord | undefined {
  const store = storage();
  if (store === undefined) return undefined;

  const lessons: Record<string, LessonProgress> = {};
  for (const key of legacyKeys(store)) {
    let parsed: unknown;
    try {
      const stored = store.getItem(key);
      if (stored === null) continue;
      parsed = JSON.parse(stored);
    } catch {
      continue;
    }
    if (typeof parsed !== 'object' || parsed === null) continue;

    const { position, reachedEnd } = parsed as Record<string, unknown>;
    if (typeof position !== 'number' || !Number.isInteger(position) || position < 1)
      continue;
    if (typeof reachedEnd !== 'boolean') continue;

    const completed: number[] = [];
    for (let step = 1; step < position; step += 1) completed.push(step);
    lessons[key.slice(PREFIX.length)] = {
      completed,
      lastVisited: position,
      finished: reachedEnd,
    };
  }

  return Object.keys(lessons).length === 0 ? undefined : { lessons };
}

/* -------------------------------------------------------------------------- *
 * Writing
 * -------------------------------------------------------------------------- */

let writeFailed = false;

/** Where "the learner has been told" is remembered across a page load. See below for why. */
const TOLD_KEY = 'crafts-course.progress.told';

/**
 * Whether a write has failed and the learner has not yet been told.
 *
 * **Research D7 was wrong about this application and a real browser found it.** D7 reasoned that a
 * module-level flag was enough because moving between steps is a client-side transition. It is not:
 * this course navigates with plain anchors, every step is a full page load, and a module flag dies
 * with it. With storage genuinely blocked, that would have told the learner on every single step,
 * which is what FR-025 exists to prevent.
 *
 * So the fact is remembered in `sessionStorage`, and D7's objection to that is answered rather than
 * ignored. It said the conditions that break `localStorage` break `sessionStorage` too. That is true
 * of one of them and false of the other:
 *
 *   - **Storage full, or `localStorage` quota exhausted** — the ordinary case. `sessionStorage` has
 *     its own quota and one character fits in it. The learner is told once per visit, as FR-025 asks.
 *   - **All storage disabled** — then this fails too, and the learner is told once per page load.
 *     Nothing can do better: there is nowhere left to remember anything. quickstart.md §6 says so.
 *
 * A visit is therefore until the tab closes, which is longer and more honest than the page load D7
 * promised.
 */
export function progressWriteFailed(): boolean {
  if (!writeFailed) return false;
  try {
    const told = globalThis.sessionStorage?.getItem(TOLD_KEY);
    if (told !== null && told !== undefined) return false;
    globalThis.sessionStorage?.setItem(TOLD_KEY, '1');
  } catch {
    // Nowhere to remember it. The learner is told again on the next page, which is the limit above.
  }
  return true;
}

/** For tests, which need each case to start from a visit in which nothing has been said yet. */
export function resetWriteFailureFlag(): void {
  writeFailed = false;
  try {
    globalThis.sessionStorage?.removeItem(TOLD_KEY);
  } catch {
    // Nothing to clear.
  }
}

/**
 * Best effort, as spec 004's was, and for the same reason: a learner who cannot store can still
 * read, and a learner mid-step should not meet a stack trace. Unlike spec 004's, the failure is
 * recorded so that the step page can say so once (contract C4, FR-024).
 */
function write(record: ProgressRecord): void {
  const store = storage();
  if (store === undefined) {
    writeFailed = true;
    return;
  }
  try {
    store.setItem(KEY, JSON.stringify(record));
  } catch {
    writeFailed = true;
  }
}

/**
 * Read, merge, store. The only way anything is written.
 *
 * The merge is what makes a concurrent write safe: `completed` unions, so the last write contains
 * both tabs' work rather than only its own. What remains is the few microseconds between the read
 * here and the store below; `localStorage` offers no compare-and-swap and research D3 records that
 * limit rather than hiding it.
 */
function merge(lessonId: string, change: Partial<LessonProgress>): void {
  const current = readRecord();
  const existing = current?.lessons[lessonId];

  const completed = sortedUnique([
    ...(existing?.completed ?? []),
    ...(change.completed ?? []),
  ]);
  const lesson: LessonProgress = {
    completed,
    lastVisited: change.lastVisited ?? existing?.lastVisited ?? 1,
    finished: (change.finished ?? false) || existing?.finished === true,
  };

  write({ lessons: { ...(current?.lessons ?? {}), [lessonId]: lesson } });
}

/**
 * The learner has moved on from this step, so this step is done (research D5a, FR-002).
 *
 * Called by the control that leaves a step, never on arrival: displaying a step says nothing about
 * whether the learner did it, and activating a control is the nearest thing to an intention this site
 * can observe.
 */
export function completeStep(lessonId: string, position: number): void {
  merge(lessonId, { completed: [position], lastVisited: position });
}

/** Where the learner is now, which is where `continue` will send them back to (FR-004). */
export function recordVisit(lessonId: string, position: number): void {
  merge(lessonId, { lastVisited: position });
}

/**
 * The learner has said they finished this lesson (FR-003).
 *
 * Idempotent: `finished` merges by or, so pressing the control twice is the same record.
 */
export function finishLesson(lessonId: string, position: number): void {
  merge(lessonId, { completed: [position], lastVisited: position, finished: true });
}

/* -------------------------------------------------------------------------- *
 * Clearing
 * -------------------------------------------------------------------------- */

function removeLegacyKey(store: Storage, lessonId: string): void {
  try {
    store.removeItem(`${PREFIX}${lessonId}`);
  } catch {
    writeFailed = true;
  }
}

/**
 * Forget one lesson, and nothing else (FR-018, FR-023).
 *
 * The legacy key goes too, for the reason `clearAllProgress` explains.
 */
export function clearLesson(lessonId: string): void {
  const store = storage();
  if (store === undefined) return;

  const current = readRecord();
  if (current !== undefined) {
    const { [lessonId]: _removed, ...rest } = current.lessons;
    write({ lessons: rest });
  }
  removeLegacyKey(store, lessonId);
}

/**
 * Forget everything this site stores about progress (FR-019).
 *
 * **The legacy keys go as well**, and that is not a contradiction of FR-012 but an instance of it: if
 * they survived a reset, the next read would find no `v2` key, migrate them again, and resurrect
 * exactly what the learner asked to destroy. They are left in place in every other circumstance.
 *
 * `crafts-course.locale` is deliberately not touched (FR-022). A language choice is not progress, and
 * somebody clearing their place does not expect to be asked again which language they read.
 *
 * **Spec 010's checkpoint answers go too**, which is the one line this file gained from that
 * feature. The guarantee has to belong to the function named *clear all progress* rather than to
 * whichever component happens to call it, or any other caller clears half of it. Note that the
 * version-key test below cannot prove this line is here: it knows nothing about that key and passes
 * either way — confirmed by removing the line and watching it stay green while
 * `tests/unit/checkpoint-answers.test.ts` failed.
 */
export function clearAllProgress(): void {
  const store = storage();
  if (store === undefined) return;
  clearCheckpointAnswers();
  // Spec 011. The gallery's key sits outside this module's `PREFIX`, so `legacyKeys` below cannot
  // reach it and the sweep never will: FR-022 therefore needs this line and nothing else would do
  // it. The same note as the line above applies — the version-key test cannot prove this line is
  // here, because it knows nothing about that key either.
  clearGallery();
  try {
    store.removeItem(KEY);
    for (const key of legacyKeys(store)) store.removeItem(key);
  } catch {
    writeFailed = true;
  }
}

/* -------------------------------------------------------------------------- *
 * The other tab
 * -------------------------------------------------------------------------- */

/**
 * Calls `listener` when another tab changes this record, so what is on screen stops being stale
 * (FR-011). Returns the function that stops listening.
 *
 * The browser's own event, so no dependency. A `null` key means the other tab cleared storage
 * wholesale, which this treats as a change like any other.
 */
export function subscribeToProgress(listener: () => void): () => void {
  const handle = (event: StorageEvent): void => {
    if (event.key === null || event.key === KEY || event.key.startsWith(PREFIX))
      listener();
  };
  globalThis.addEventListener?.('storage', handle);
  return () => globalThis.removeEventListener?.('storage', handle);
}

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mergeAnswers } from '../../src/engine/index';
import {
  answeredCorrectly,
  clearAllProgress,
  clearCheckpointAnswers,
  completeStep,
  readAnswers,
  readRecord,
  recordCorrect,
  resetWriteFailureFlag,
  subscribeToAnswers,
} from '../../src/ui/index';

/**
 * Contracts C3 and C4 of contracts/checkpoints.md.
 *
 * Like spec 007's own tests, the ones that matter are asserted on the stored bytes rather than on a
 * return value: a reader that rewrote the key while returning `undefined` would satisfy any weaker
 * assertion, and rewriting it is exactly what FR-030e forbids.
 */

const KEY = 'crafts-course.checkpoints.v1';
const PROGRESS_KEY = 'crafts-course.progress.v2';
const LOCALE_KEY = 'crafts-course.locale';

beforeEach(() => {
  globalThis.localStorage.clear();
  resetWriteFailureFlag();
  vi.restoreAllMocks();
});

describe('C3: the merge unions and never replaces', () => {
  it('keeps every identifier present in either argument', () => {
    const merged = mergeAnswers(
      { lessons: { a: ['one', 'two'], b: ['only-b'] } },
      { lessons: { a: ['two', 'three'], c: ['only-c'] } },
    );
    expect(merged.lessons['a']).toEqual(['one', 'three', 'two']);
    expect(merged.lessons['b']).toEqual(['only-b']);
    expect(merged.lessons['c']).toEqual(['only-c']);
  });

  it('loses nothing when each record holds what the other lacks', () => {
    const left = { lessons: { shared: ['from-left'] } };
    const right = { lessons: { shared: ['from-right'] } };
    // Asserted in both directions, because a merge that returned one argument would pass one of
    // them. This is the assertion that fails when the union becomes a replace.
    expect(mergeAnswers(left, right).lessons['shared']).toEqual([
      'from-left',
      'from-right',
    ]);
    expect(mergeAnswers(right, left).lessons['shared']).toEqual([
      'from-left',
      'from-right',
    ]);
  });

  it('is pure: it touches no storage', () => {
    mergeAnswers({ lessons: { a: ['one'] } }, { lessons: { a: ['two'] } });
    expect(globalThis.localStorage.length).toBe(0);
  });
});

describe('C4: what the record holds', () => {
  it('remembers a question answered correctly, under its own key', () => {
    recordCorrect('fondant-conditioning', 'ready-to-roll');
    expect(answeredCorrectly('fondant-conditioning')).toEqual(new Set(['ready-to-roll']));
    expect(globalThis.localStorage.getItem(KEY)).not.toBeNull();
  });

  it('is written through read-merge-write, so a second answer keeps the first', () => {
    recordCorrect('fondant-conditioning', 'ready-to-roll');
    recordCorrect('fondant-conditioning', 'how-much-cornstarch');
    expect(answeredCorrectly('fondant-conditioning')).toEqual(
      new Set(['how-much-cornstarch', 'ready-to-roll']),
    );
  });

  it('keeps lessons apart', () => {
    recordCorrect('fondant-conditioning', 'ready-to-roll');
    recordCorrect('basic-shapes', 'why-no-crease');
    expect(answeredCorrectly('fondant-conditioning')).toEqual(new Set(['ready-to-roll']));
    expect(answeredCorrectly('basic-shapes')).toEqual(new Set(['why-no-crease']));
  });

  it('refusal 3: nothing a learner gets wrong can reach the bytes', () => {
    recordCorrect('fondant-conditioning', 'ready-to-roll');
    const before = globalThis.localStorage.getItem(KEY);

    // A learner choosing wrongly, over and over: the component reads the record to show what is
    // remembered and calls nothing else, because there is nothing else to call.
    for (let attempt = 0; attempt < 5; attempt += 1) {
      readAnswers();
      answeredCorrectly('fondant-conditioning');
    }

    expect(globalThis.localStorage.getItem(KEY)).toBe(before);

    // What this test is worth, said plainly: it shows that reading does not write. The real
    // guarantee is that this module exports no function that takes a wrong answer, and a test
    // cannot assert the absence of an API — only a reader of the module can see it. The record's
    // shape is the other half: there is no field a chosen option could go in.
    expect(Object.keys(JSON.parse(before ?? '{}') as object)).toEqual(['lessons']);
  });

  it('refusals 4 and 5: no clock, no count, no score, no chosen option', () => {
    recordCorrect('fondant-conditioning', 'ready-to-roll');
    recordCorrect('fondant-conditioning', 'how-much-cornstarch');
    const stored = globalThis.localStorage.getItem(KEY) ?? '';

    // The same scan progress-store.test.ts runs over its own record.
    expect(stored).not.toMatch(/\d{4}-\d{2}-\d{2}/);
    expect(stored).not.toMatch(/\b1[6-9]\d{11}\b/);
    expect(stored).not.toMatch(/\b\d{10}\b/);
    for (const word of [
      'time',
      'date',
      'when',
      'at',
      'stamp',
      'clock',
      'seen',
      'visited',
      'attempt',
      'tries',
      'score',
      'count',
      'chosen',
      'selected',
      'wrong',
      'correct',
    ]) {
      expect(stored.toLowerCase()).not.toContain(`"${word}`);
    }

    // And positively: the record is lesson identifiers mapping to question identifiers, nothing more.
    const parsed = JSON.parse(stored) as { lessons: Record<string, string[]> };
    expect(Object.keys(parsed)).toEqual(['lessons']);
    for (const answered of Object.values(parsed.lessons)) {
      expect(answered.every((id) => typeof id === 'string')).toBe(true);
    }
  });

  it('leaves a record it cannot parse byte for byte alone, and claims nothing', () => {
    const rubbish = '{"lessons": [not json at all';
    globalThis.localStorage.setItem(KEY, rubbish);

    expect(readAnswers()).toBeUndefined();
    expect(answeredCorrectly('fondant-conditioning')).toEqual(new Set());
    expect(globalThis.localStorage.getItem(KEY)).toBe(rubbish);
  });

  it('drops a malformed lesson entry and keeps the rest', () => {
    globalThis.localStorage.setItem(
      KEY,
      JSON.stringify({ lessons: { good: ['one'], bad: 'not-a-list', worse: [1, 2] } }),
    );
    expect(readAnswers()?.lessons).toEqual({ good: ['one'] });
  });

  it('two tabs lose nothing: both answers survive', () => {
    // One tab's write, then another's over the same lesson. The second reads before it writes.
    recordCorrect('fondant-conditioning', 'from-tab-one');
    recordCorrect('fondant-conditioning', 'from-tab-two');
    expect(answeredCorrectly('fondant-conditioning')).toEqual(
      new Set(['from-tab-one', 'from-tab-two']),
    );
  });

  it('notices another tab writing', () => {
    const listener = vi.fn();
    const stop = subscribeToAnswers(listener);
    globalThis.dispatchEvent(new StorageEvent('storage', { key: KEY }));
    globalThis.dispatchEvent(new StorageEvent('storage', { key: null }));
    globalThis.dispatchEvent(new StorageEvent('storage', { key: 'something-else' }));
    expect(listener).toHaveBeenCalledTimes(2);
    stop();
  });
});

describe('C4 refusal 6: the reset takes it with it', () => {
  it('clearAllProgress removes the checkpoint key', () => {
    recordCorrect('fondant-conditioning', 'ready-to-roll');
    completeStep('fondant-conditioning', 1);
    globalThis.localStorage.setItem(LOCALE_KEY, 'es');

    clearAllProgress();

    expect(globalThis.localStorage.getItem(KEY)).toBeNull();
    expect(globalThis.localStorage.getItem(PROGRESS_KEY)).toBeNull();
    // A language choice is not progress, and spec 007's FR-022 says so.
    expect(globalThis.localStorage.getItem(LOCALE_KEY)).toBe('es');
  });

  it('the clearer alone leaves spec 007 record untouched', () => {
    recordCorrect('fondant-conditioning', 'ready-to-roll');
    completeStep('fondant-conditioning', 1);
    const progress = globalThis.localStorage.getItem(PROGRESS_KEY);

    clearCheckpointAnswers();

    expect(globalThis.localStorage.getItem(KEY)).toBeNull();
    expect(globalThis.localStorage.getItem(PROGRESS_KEY)).toBe(progress);
    expect(readRecord()?.lessons['fondant-conditioning']?.completed).toEqual([1]);
  });
});

describe('the duplicated storage(), and what pinning it cannot do', () => {
  it('both modules answer nothing when the property itself throws', () => {
    // Some browsers throw on reading `localStorage`, not on using it. Spec 007 handles that in four
    // lines; this feature keeps its own copy, because clearAllProgress imports this module's clearer
    // and importing back would be a cycle the dependency gate refuses.
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('storage is blocked');
      },
    });
    try {
      expect(() => readAnswers()).not.toThrow();
      expect(readAnswers()).toBeUndefined();
      expect(() => recordCorrect('a', 'b')).not.toThrow();
      expect(() => clearCheckpointAnswers()).not.toThrow();

      // And spec 007's copy, in the same conditions, for the same answer.
      expect(() => readRecord()).not.toThrow();
      expect(readRecord()).toBeUndefined();
      expect(() => clearAllProgress()).not.toThrow();
    } finally {
      if (descriptor !== undefined)
        Object.defineProperty(globalThis, 'localStorage', descriptor);
    }

    // What this test CANNOT do: make a future fix to one copy reach the other. It pins the two to
    // the same answer today and would go on passing if one were corrected and the other were not.
    // The plan's honest table carries that row; nothing here closes it.
  });
});

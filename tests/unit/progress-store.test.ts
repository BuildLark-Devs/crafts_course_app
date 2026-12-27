import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  clearAllProgress,
  clearLesson,
  completeStep,
  finishLesson,
  progressWriteFailed,
  readProgress,
  readRecord,
  recordVisit,
  resetWriteFailureFlag,
  subscribeToProgress,
} from '../../src/ui/index';

/**
 * The nine behaviours of contracts/progress-store.md C2.
 *
 * Behaviour 2 is the one spec 007 exists for, and it is asserted on the stored bytes rather than on a
 * return value. A reader that returned `undefined` while having quietly rewritten the key would
 * satisfy every weaker test that could be written, and quietly rewriting the key is exactly the
 * failure FR-008 forbids.
 */

const KEY = 'crafts-course.progress.v2';
const LOCALE_KEY = 'crafts-course.locale';

beforeEach(() => {
  globalThis.localStorage.clear();
  resetWriteFailureFlag();
  vi.restoreAllMocks();
});

describe('behaviour 1: no key at all', () => {
  it('reads as no progress', () => {
    expect(readRecord()).toBeUndefined();
    expect(readProgress('fondant-conditioning')).toBeUndefined();
  });

  it('writes nothing until asked', () => {
    readRecord();
    readProgress('fondant-conditioning');
    expect(globalThis.localStorage.getItem(KEY)).toBeNull();
    expect(globalThis.localStorage.length).toBe(0);
  });
});

describe('behaviour 2: a record this version cannot read is left exactly as it is', () => {
  const unreadable = [
    ['not json at all', 'bytes that are not JSON'],
    ['{"lessons":', 'JSON that stops half way'],
    ['[1,2,3]', 'JSON that is an array'],
    ['"a string"', 'JSON that is a bare string'],
    ['{"lessons":"everything"}', 'a record whose lessons are not an object'],
  ] as const;

  it.each(unreadable)('reads %s as no progress', (stored) => {
    globalThis.localStorage.setItem(KEY, stored);
    expect(readRecord()).toBeUndefined();
  });

  it.each(unreadable)('leaves the bytes of %s untouched', (stored) => {
    globalThis.localStorage.setItem(KEY, stored);
    const before = globalThis.localStorage.getItem(KEY);

    readRecord();
    readProgress('fondant-conditioning');
    readRecord();

    expect(globalThis.localStorage.getItem(KEY)).toBe(before);
  });

  it('ignores a field it does not know rather than refusing the record', () => {
    // Not a gap. Under research D1 another version writes to another KEY, so a record under this
    // one is a v2 record whatever it claims about itself, and an unknown field is just an unknown
    // field. A first draft of this test asserted the opposite and was wrong about the design.
    globalThis.localStorage.setItem(
      KEY,
      '{"version":99,"lessons":{"one":{"completed":[1],"lastVisited":2,"finished":false}}}',
    );

    expect(readProgress('one')?.lastVisited).toBe(2);
  });

  it('never touches a key belonging to another version', () => {
    // The guarantee the key naming actually buys, and the one a future v3 relies on.
    globalThis.localStorage.setItem('crafts-course.progress.v1', '{"anything":true}');
    globalThis.localStorage.setItem('crafts-course.progress.v3', '{"from":"the future"}');
    globalThis.localStorage.setItem('crafts-course.progress.v10', 'not even json');

    completeStep('one', 1);
    readRecord();
    clearLesson('one');
    clearAllProgress();

    expect(globalThis.localStorage.getItem('crafts-course.progress.v1')).toBe(
      '{"anything":true}',
    );
    expect(globalThis.localStorage.getItem('crafts-course.progress.v3')).toBe(
      '{"from":"the future"}',
    );
    expect(globalThis.localStorage.getItem('crafts-course.progress.v10')).toBe(
      'not even json',
    );
  });

  it('does not migrate over an unreadable record', () => {
    // The legacy record is real and the v2 record is unreadable. Reconstructing the first over the
    // second would destroy a record whose contents this version cannot even see.
    globalThis.localStorage.setItem(
      'crafts-course.progress.fondant-conditioning',
      '{"position":4,"reachedEnd":false}',
    );
    globalThis.localStorage.setItem(KEY, 'not json at all');

    expect(readRecord()).toBeUndefined();
    expect(globalThis.localStorage.getItem(KEY)).toBe('not json at all');
  });
});

describe('behaviour 3: one malformed lesson costs that lesson only', () => {
  const malformed = [
    ['"a string"', 'a lesson that is not an object'],
    [
      '{"completed":"1,2","lastVisited":3,"finished":false}',
      'completed that is not an array',
    ],
    ['{"completed":[0],"lastVisited":3,"finished":false}', 'a step below the first'],
    ['{"completed":[1.5],"lastVisited":3,"finished":false}', 'a step that is not whole'],
    [
      '{"completed":[1],"lastVisited":0,"finished":false}',
      'a last visited below the first',
    ],
    ['{"completed":[1],"lastVisited":3}', 'no finished flag'],
    [
      '{"completed":[1],"lastVisited":3,"finished":"yes"}',
      'a finished flag that is a string',
    ],
  ] as const;

  it.each(malformed)('ignores %s and keeps every other lesson', (broken) => {
    globalThis.localStorage.setItem(
      KEY,
      `{"lessons":{"broken":${broken},"intact":{"completed":[1,2],"lastVisited":3,"finished":false}}}`,
    );

    expect(readProgress('broken')).toBeUndefined();
    expect(readProgress('intact')).toEqual({
      completed: [1, 2],
      lastVisited: 3,
      finished: false,
    });
  });
});

describe('behaviour 4: spec 004 records are carried forward', () => {
  it('maps a position to a last visited and the steps before it', () => {
    globalThis.localStorage.setItem(
      'crafts-course.progress.fondant-conditioning',
      '{"position":4,"reachedEnd":false}',
    );

    // Three, not four. Step 4 is where the learner was, not something they finished (FR-010).
    expect(readProgress('fondant-conditioning')).toEqual({
      completed: [1, 2, 3],
      lastVisited: 4,
      finished: false,
    });
  });

  it('maps reaching the end to being finished', () => {
    // Not an invention: reaching the end *was* spec 004's definition of done, because openingView
    // sent such a learner to the materials page. Carrying it keeps a promise already made.
    globalThis.localStorage.setItem(
      'crafts-course.progress.colour-basics',
      '{"position":8,"reachedEnd":true}',
    );

    expect(readProgress('colour-basics')?.finished).toBe(true);
  });

  it('leaves the legacy keys in place', () => {
    const legacy = 'crafts-course.progress.cutting-cleanly';
    globalThis.localStorage.setItem(legacy, '{"position":2,"reachedEnd":false}');

    readRecord();

    expect(globalThis.localStorage.getItem(legacy)).toBe(
      '{"position":2,"reachedEnd":false}',
    );
    expect(globalThis.localStorage.getItem(KEY)).not.toBeNull();
  });

  it('carries several lessons at once', () => {
    globalThis.localStorage.setItem(
      'crafts-course.progress.one',
      '{"position":2,"reachedEnd":false}',
    );
    globalThis.localStorage.setItem(
      'crafts-course.progress.two',
      '{"position":5,"reachedEnd":true}',
    );

    const record = readRecord();

    expect(Object.keys(record?.lessons ?? {}).sort()).toEqual(['one', 'two']);
  });

  it('skips a legacy record it cannot read without losing the others', () => {
    globalThis.localStorage.setItem(
      'crafts-course.progress.good',
      '{"position":3,"reachedEnd":false}',
    );
    globalThis.localStorage.setItem('crafts-course.progress.bad', 'not json');

    expect(readProgress('good')?.lastVisited).toBe(3);
    expect(readProgress('bad')).toBeUndefined();
  });
});

describe('behaviour 5: migration does not run twice', () => {
  it('ignores the legacy keys once a v2 record exists', () => {
    globalThis.localStorage.setItem(
      'crafts-course.progress.fondant-conditioning',
      '{"position":8,"reachedEnd":true}',
    );
    globalThis.localStorage.setItem(
      KEY,
      '{"lessons":{"fondant-conditioning":{"completed":[1],"lastVisited":1,"finished":false}}}',
    );

    // The real record wins. A reconstruction must never overwrite something a learner actually did.
    expect(readProgress('fondant-conditioning')).toEqual({
      completed: [1],
      lastVisited: 1,
      finished: false,
    });
  });

  it('does not rebuild the v2 record on a second read', () => {
    globalThis.localStorage.setItem(
      'crafts-course.progress.one',
      '{"position":3,"reachedEnd":false}',
    );

    readRecord();
    const afterFirst = globalThis.localStorage.getItem(KEY);
    completeStep('one', 5);
    readRecord();

    expect(globalThis.localStorage.getItem(KEY)).not.toBe(afterFirst);
    expect(readProgress('one')?.completed).toEqual([1, 2, 5]);
  });
});

describe('behaviour 6: a write merges rather than replaces', () => {
  it('keeps completions already stored', () => {
    completeStep('fondant-conditioning', 1);
    completeStep('fondant-conditioning', 2);
    completeStep('fondant-conditioning', 3);

    expect(readProgress('fondant-conditioning')?.completed).toEqual([1, 2, 3]);
  });

  it("keeps what another tab stored between this tab's read and its write", () => {
    // What two tabs look like from inside one process: the other tab's record is already in storage
    // when this one writes. A replace would lose all of it; a union keeps both.
    globalThis.localStorage.setItem(
      KEY,
      '{"lessons":{"fondant-conditioning":{"completed":[4,5,6],"lastVisited":6,"finished":false}}}',
    );

    completeStep('fondant-conditioning', 1);

    expect(readProgress('fondant-conditioning')?.completed).toEqual([1, 4, 5, 6]);
  });

  it('keeps other lessons when one is written', () => {
    completeStep('one', 1);
    completeStep('two', 1);

    expect(readProgress('one')).toBeDefined();
    expect(readProgress('two')).toBeDefined();
  });

  it('never unsets finished', () => {
    finishLesson('one', 8);
    recordVisit('one', 2);
    completeStep('one', 2);

    expect(readProgress('one')?.finished).toBe(true);
  });

  it('stores each completed step once and in order', () => {
    completeStep('one', 3);
    completeStep('one', 1);
    completeStep('one', 3);
    completeStep('one', 2);

    expect(readProgress('one')?.completed).toEqual([1, 2, 3]);
  });

  it('is idempotent when a lesson is finished twice', () => {
    finishLesson('one', 8);
    const first = globalThis.localStorage.getItem(KEY);
    finishLesson('one', 8);

    expect(globalThis.localStorage.getItem(KEY)).toBe(first);
  });
});

describe('behaviour 7: another tab writing causes a re-read', () => {
  /**
   * jsdom has no second browsing context, so this drives the subscription and dispatches the event by
   * hand. It establishes that the listener is wired to the right keys and nothing about whether a
   * real browser delivers the event — plan.md carries that limit and quickstart.md §4 is where a
   * person checks it.
   */
  it('calls the listener for this record and for a wholesale clear', () => {
    const listener = vi.fn();
    const stop = subscribeToProgress(listener);

    globalThis.dispatchEvent(new StorageEvent('storage', { key: KEY }));
    globalThis.dispatchEvent(new StorageEvent('storage', { key: null }));
    globalThis.dispatchEvent(
      new StorageEvent('storage', { key: 'crafts-course.progress.one' }),
    );

    expect(listener).toHaveBeenCalledTimes(3);
    stop();
  });

  it('ignores a key that is not ours', () => {
    const listener = vi.fn();
    const stop = subscribeToProgress(listener);

    globalThis.dispatchEvent(new StorageEvent('storage', { key: LOCALE_KEY }));
    globalThis.dispatchEvent(new StorageEvent('storage', { key: 'something.else' }));

    expect(listener).not.toHaveBeenCalled();
    stop();
  });

  it('stops listening when told to', () => {
    const listener = vi.fn();
    subscribeToProgress(listener)();

    globalThis.dispatchEvent(new StorageEvent('storage', { key: KEY }));

    expect(listener).not.toHaveBeenCalled();
  });
});

describe('behaviour 8: clearing one lesson', () => {
  it('removes that lesson and keeps the others', () => {
    completeStep('one', 1);
    completeStep('two', 1);

    clearLesson('one');

    expect(readProgress('one')).toBeUndefined();
    expect(readProgress('two')).toBeDefined();
  });

  it("removes that lesson's legacy key so it cannot come back", () => {
    const legacy = 'crafts-course.progress.one';
    globalThis.localStorage.setItem(legacy, '{"position":3,"reachedEnd":false}');
    readRecord();

    clearLesson('one');

    expect(globalThis.localStorage.getItem(legacy)).toBeNull();
    expect(readProgress('one')).toBeUndefined();
  });

  it('leaves the language choice alone', () => {
    globalThis.localStorage.setItem(LOCALE_KEY, 'es');
    completeStep('one', 1);

    clearLesson('one');

    expect(globalThis.localStorage.getItem(LOCALE_KEY)).toBe('es');
  });
});

describe('behaviour 9: clearing everything', () => {
  it('removes the record and every legacy key', () => {
    globalThis.localStorage.setItem(
      'crafts-course.progress.old',
      '{"position":2,"reachedEnd":false}',
    );
    completeStep('new', 1);

    clearAllProgress();

    expect(globalThis.localStorage.getItem(KEY)).toBeNull();
    expect(globalThis.localStorage.getItem('crafts-course.progress.old')).toBeNull();
  });

  it('does not resurrect what the learner cleared', () => {
    // The reason the legacy keys are removed. If they survived, this read would migrate them again.
    globalThis.localStorage.setItem(
      'crafts-course.progress.old',
      '{"position":6,"reachedEnd":true}',
    );
    readRecord();

    clearAllProgress();

    expect(readRecord()).toBeUndefined();
    expect(readProgress('old')).toBeUndefined();
  });

  it('leaves the language choice alone', () => {
    globalThis.localStorage.setItem(LOCALE_KEY, 'en');
    completeStep('one', 1);

    clearAllProgress();

    expect(globalThis.localStorage.getItem(LOCALE_KEY)).toBe('en');
  });
});

describe('what is not stored', () => {
  /**
   * FR-006, and the only thing standing between it and a future convenience.
   *
   * Completed steps are a set, sets merge by union, and a union needs no clock. A time would turn
   * this record into an account of when somebody was awake, so none is recorded — and nothing else in
   * this suite would notice one being added.
   */
  it('holds no field containing a time', () => {
    completeStep('one', 1);
    finishLesson('two', 8);
    recordVisit('three', 4);

    const stored = globalThis.localStorage.getItem(KEY) ?? '';
    const keys = [...stored.matchAll(/"([^"]+)":/g)].map(([, name]) =>
      (name ?? '').toLowerCase(),
    );

    for (const name of keys) {
      expect(
        /time|date|when|stamp|at$|seen|visited_|epoch|clock/.test(name) &&
          name !== 'lastvisited',
        `the stored record has a field named "${name}", which looks like a time`,
      ).toBe(false);
    }
    expect(stored).not.toMatch(/\d{4}-\d{2}-\d{2}/);
    expect(stored).not.toMatch(/\b1[0-9]{12}\b/);
  });

  it('keys on the identifiers the content already uses and nothing invented', () => {
    completeStep('fondant-conditioning', 3);

    const parsed: unknown = JSON.parse(globalThis.localStorage.getItem(KEY) ?? '{}');
    const lessons = (parsed as { lessons: Record<string, unknown> }).lessons;

    expect(Object.keys(lessons)).toEqual(['fondant-conditioning']);
    expect(Object.keys(lessons['fondant-conditioning'] as object).sort()).toEqual([
      'completed',
      'finished',
      'lastVisited',
    ]);
  });
});

describe('a store that cannot write', () => {
  it('returns normally and records that it failed', () => {
    vi.spyOn(globalThis.Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota exceeded');
    });

    expect(() => completeStep('one', 1)).not.toThrow();
    expect(progressWriteFailed()).toBe(true);
  });

  it('leaves every reader working', () => {
    vi.spyOn(globalThis.Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota exceeded');
    });

    completeStep('one', 1);

    expect(() => readProgress('one')).not.toThrow();
    expect(readProgress('one')).toBeUndefined();
  });

  it('says nothing has failed before anything has', () => {
    expect(progressWriteFailed()).toBe(false);
  });
});

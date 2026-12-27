import { beforeEach, describe, expect, it, vi } from 'vitest';
import { readProgress, recordVisit, storeProgress } from '../../src/ui/index';

/**
 * The learner's place, kept on their own device.
 *
 * The case that drove the design is two lessons at once: a single key would lose one of them, and
 * two half-finished lessons is the ordinary case rather than an edge one (research D5).
 */

beforeEach(() => {
  globalThis.localStorage.clear();
  vi.restoreAllMocks();
});

describe('two lessons remember their places independently', () => {
  it('keeps one key per lesson', () => {
    storeProgress('rose', { position: 3, reachedEnd: false });
    storeProgress('leaf', { position: 1, reachedEnd: false });
    expect(readProgress('rose')?.position).toBe(3);
    expect(readProgress('leaf')?.position).toBe(1);
  });

  it('knows nothing about a lesson never opened', () => {
    expect(readProgress('never-opened')).toBeUndefined();
  });
});

describe('reaching the end is recorded', () => {
  it('is false part-way through', () => {
    recordVisit('rose', 2, false);
    expect(readProgress('rose')).toEqual({ position: 2, reachedEnd: false });
  });

  it('is true on the last step', () => {
    recordVisit('rose', 4, true);
    expect(readProgress('rose')?.reachedEnd).toBe(true);
  });

  it('stays true when the learner steps back through a finished lesson', () => {
    // Somebody who finished and then went back has still finished. FR-015 is about what the lesson
    // opens at next time, not about where they stand this moment.
    recordVisit('rose', 4, true);
    recordVisit('rose', 2, false);
    expect(readProgress('rose')).toEqual({ position: 2, reachedEnd: true });
  });
});

describe('storage that will not cooperate', () => {
  it('treats a refused read as no progress rather than throwing', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('storage is disabled');
    });
    expect(() => readProgress('rose')).not.toThrow();
    expect(readProgress('rose')).toBeUndefined();
  });

  it('treats a refused write as nothing to show the learner', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('storage is full');
    });
    expect(() => storeProgress('rose', { position: 1, reachedEnd: false })).not.toThrow();
  });
});

describe('stored data that does not fit', () => {
  it.each([
    ['not json at all', 'rose'],
    ['{"position":"second","reachedEnd":false}', 'json with the wrong type'],
    ['{"position":0,"reachedEnd":false}', 'a position below the first step'],
    ['{"position":2}', 'no completion flag'],
    ['null', 'null'],
  ])('ignores %s', (stored) => {
    globalThis.localStorage.setItem('crafts-course.progress.rose', stored);
    // A learner whose stored progress was written by an older version of the site should start the
    // lesson over, not meet an error page.
    expect(readProgress('rose')).toBeUndefined();
  });
});

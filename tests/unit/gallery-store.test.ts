import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MAX_GALLERY_CHARS, MAX_PHOTOGRAPHS } from '../../src/ui/gallery-limits';
import {
  addPhotograph,
  canStoreGallery,
  clearGallery,
  galleryUnreadable,
  readGallery,
  removePhotograph,
  setCaption,
} from '../../src/ui/gallery-store';
import {
  clearAllProgress,
  completeStep,
  readProgress,
} from '../../src/ui/lesson-progress';

const KEY = 'crafts-course.gallery.v1';

/** A photograph of a declared size, so the size cases are about the size and not about the content. */
function photograph(id: string, chars = 1_000): { id: string; image: string } {
  return { id, image: `data:image/webp;base64,${'A'.repeat(chars)}` };
}

beforeEach(() => {
  globalThis.localStorage.clear();
});

afterEach(() => {
  globalThis.localStorage.clear();
});

describe('reading', () => {
  it('answers an empty list when nothing is stored', () => {
    expect(readGallery()).toEqual([]);
  });

  it('leaves a record it cannot read byte for byte alone, and says it cannot read it', () => {
    // Spec 007's FR-008, applied to a second store rather than given a second rule.
    const nonsense = '{ not json at all';
    globalThis.localStorage.setItem(KEY, nonsense);

    expect(readGallery()).toEqual([]);
    expect(galleryUnreadable()).toBe(true);
    expect(globalThis.localStorage.getItem(KEY)).toBe(nonsense);
  });
});

describe('adding', () => {
  it('keeps a photograph and answers that it kept it', () => {
    expect(addPhotograph(photograph('one'))).toEqual({ kept: true });
    expect(readGallery().map((p) => p.id)).toEqual(['one']);
  });

  it('unions rather than replaces, so two tabs cannot lose each other’s work', () => {
    // The refusal contract's case 2. Each "tab" holds what the other lacks; both must survive.
    addPhotograph(photograph('from-one-tab'));
    addPhotograph(photograph('from-the-other'));

    expect(readGallery().map((p) => p.id)).toEqual(['from-one-tab', 'from-the-other']);
  });

  it('refuses a ninth photograph and leaves the eight already there untouched', () => {
    for (let n = 0; n < MAX_PHOTOGRAPHS; n += 1) addPhotograph(photograph(`p${n}`));
    const before = readGallery();

    expect(addPhotograph(photograph('one-too-many'))).toEqual({
      kept: false,
      why: 'gallery-full',
    });
    expect(readGallery()).toEqual(before);
  });

  it('refuses a photograph that would take the gallery past its declared total', () => {
    expect(addPhotograph(photograph('enormous', MAX_GALLERY_CHARS + 1))).toEqual({
      kept: false,
      why: 'too-large',
    });
    expect(readGallery()).toEqual([]);
  });

  it('answers that it did not keep it when storage refuses, rather than setting a flag', () => {
    // FR-016a. Spec 010's quickstart found that a module flag cannot survive a whole page load,
    // which every page in this course is. A returned value cannot be missed by its caller.
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
    try {
      Object.defineProperty(globalThis, 'localStorage', {
        configurable: true,
        get: () => ({
          getItem: () => null,
          setItem: () => {
            throw new Error('QuotaExceededError');
          },
          removeItem: () => undefined,
        }),
      });

      expect(addPhotograph(photograph('refused'))).toEqual({
        kept: false,
        why: 'storage-refused',
      });
    } finally {
      if (descriptor !== undefined)
        Object.defineProperty(globalThis, 'localStorage', descriptor);
    }
  });
});

describe('captions', () => {
  it('keeps what the learner typed', () => {
    addPhotograph(photograph('one'));
    setCaption('one', 'The flower, finally.');

    expect(readGallery()[0]?.caption).toBe('The flower, finally.');
  });

  it('treats a caption of nothing but whitespace as no caption', () => {
    addPhotograph({ ...photograph('one'), caption: '   ' });

    expect(readGallery()[0]).not.toHaveProperty('caption');
  });
});

describe('removing', () => {
  it('removes one and leaves the others exactly as they were', () => {
    addPhotograph(photograph('keep-me'));
    addPhotograph(photograph('remove-me'));
    addPhotograph({ ...photograph('keep-me-too'), caption: 'mine' });

    removePhotograph('remove-me');

    expect(readGallery().map((p) => p.id)).toEqual(['keep-me', 'keep-me-too']);
    expect(readGallery()[1]?.caption).toBe('mine');
  });
});

describe('what the record never holds', () => {
  it('holds no time of any kind — no date, no epoch, no field named for a clock', () => {
    // Spec 007's FR-006 applied to a second store. Photographs are a set and sets merge by union;
    // a time would be the one field a merge could not reconcile, and nothing here needs one.
    addPhotograph({ ...photograph('one'), caption: 'A caption.' });
    const stored = globalThis.localStorage.getItem(KEY) ?? '';

    const names = new Set<string>();
    const collect = (value: unknown): void => {
      if (Array.isArray(value)) {
        for (const item of value) collect(item);
        return;
      }
      if (typeof value === 'object' && value !== null) {
        for (const [name, nested] of Object.entries(value)) {
          names.add(name.toLowerCase());
          collect(nested);
        }
      }
    };
    collect(JSON.parse(stored));

    for (const name of names) {
      expect(
        /time|date|when|stamp|at$|seen|visited_|epoch|clock/.test(name),
        `the stored record has a field named "${name}", which looks like a time`,
      ).toBe(false);
    }
    expect(stored).not.toMatch(/\d{4}-\d{2}-\d{2}/);
    expect(stored).not.toMatch(/\b1[0-9]{12}\b/);
  });

  it('holds no file name, no dimension and no count', () => {
    addPhotograph(photograph('one'));
    const parsed: unknown = JSON.parse(globalThis.localStorage.getItem(KEY) ?? '{}');
    const photographs = (parsed as { photographs: Record<string, unknown>[] })
      .photographs;

    expect(Object.keys(photographs[0] ?? {}).sort()).toEqual(['id', 'image']);
    expect(Object.keys(parsed as object)).toEqual(['photographs']);
  });
});

describe('clearing all progress takes the photographs with it', () => {
  it('removes the gallery, and this is the test that proves the line is there', () => {
    // `never touches a key belonging to another version` in progress-store.test.ts cannot prove
    // this: it calls clearAllProgress and knows nothing about this key, so it passes whether the
    // line is present or not. Spec 010 confirmed that same asymmetry for its own record by removing
    // its line and watching that test stay green.
    addPhotograph(photograph('mine'));
    completeStep('fondant-conditioning', 1);
    expect(readGallery()).toHaveLength(1);

    clearAllProgress();

    expect(readGallery()).toEqual([]);
    expect(globalThis.localStorage.getItem(KEY)).toBeNull();
    expect(readProgress('fondant-conditioning')).toBeUndefined();
  });
});

describe('a browser that blocks storage on the property itself', () => {
  it('answers nothing rather than propagating', () => {
    // This asserted the parity of THREE copies of `storage()` until spec 012, and said here that it
    // could not make a future fix to one copy reach the other two. There is one copy now, in
    // `src/ui/storage.ts`, so there is nothing left to pin and nothing for a fix to miss: the test
    // kept its value as contract C7's refusal 18 and lost its limitation. Its honest-table row is
    // closed rather than carried forward — the first in this project closed by making the problem
    // not exist.
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
    try {
      Object.defineProperty(globalThis, 'localStorage', {
        configurable: true,
        get: () => {
          throw new Error('storage is blocked');
        },
      });

      expect(readGallery()).toEqual([]);
      expect(canStoreGallery()).toBe(false);
      expect(galleryUnreadable()).toBe(false);
      expect(() => clearGallery()).not.toThrow();
      expect(() => clearAllProgress()).not.toThrow();
    } finally {
      if (descriptor !== undefined)
        Object.defineProperty(globalThis, 'localStorage', descriptor);
    }
  });
});

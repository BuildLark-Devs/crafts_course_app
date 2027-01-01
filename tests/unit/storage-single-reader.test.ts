import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { STORAGE_KEYS } from '../../src/ui/storage-keys';

/**
 * One door to the learner's device, and no key that walked in without being declared.
 *
 * **NOTHING ESTABLISHED EITHER OF THESE BEFORE SPEC 014, and spec 012 had already written the first
 * one down as a fact.** Its note says `globalThis.localStorage` appears in exactly one file in
 * `src/`. That was true, and it was true the way an unguarded invariant is true: by nobody having
 * broken it yet. The parity test in `gallery-store.test.ts` pins the `storage()` copies to the same
 * answer; it cannot see a fourth reader that never calls `storage()` at all.
 *
 * **Found by a refusal that did not fail.** Contract C7 refusal 11 makes a finished unit
 * dismissible by reading `crafts-course.milestone.seen` straight from `globalThis.localStorage`. It
 * introduced an undeclared storage key and a second direct reader, and the ENTIRE gate stayed green
 * -- 1,689 tests. Two guarantees this project believed it had were held by nothing.
 *
 * **Comments are stripped first.** Spec 012 recorded that three times in one specification prose
 * was counted as code: a storage key mentioned only in a comment passed the key-parity test, the
 * words *transition* and *animation* in a stylesheet comment counted as motion, and the service
 * worker's own header made the file violate itself. A check that cannot tell prose from code either
 * fires on nothing or fires on everything.
 */

const SOURCE = 'src';

/** The prefix spec 007 sweeps for legacy records. Not a key; nothing writes it. */
const SWEPT_PREFIX = 'crafts-course.progress.';

function sources(): readonly string[] {
  const found: string[] = [];
  const walk = (directory: string): void => {
    for (const entry of readdirSync(directory)) {
      const full = join(directory, entry);
      if (statSync(full).isDirectory()) {
        walk(full);
      } else if (/\.(ts|tsx)$/.test(entry)) {
        found.push(full);
      }
    }
  };
  walk(SOURCE);
  return found;
}

function withoutComments(text: string): string {
  return text.replaceAll(/\/\*[\s\S]*?\*\//g, '').replaceAll(/\/\/.*/g, '');
}

describe('one door to the learner\u2019s device', () => {
  it('reaches globalThis.localStorage from exactly one file, and names any other', () => {
    const readers = sources()
      .filter((path) =>
        withoutComments(readFileSync(path, 'utf8')).includes('globalThis.localStorage'),
      )
      .map((path) => relative(SOURCE, path).replaceAll('\\', '/'));
    expect(
      readers,
      'every file reaching localStorage directly; spec 012 left exactly one and nothing kept it that way',
    ).toEqual(['ui/storage.ts']);
  });

  it('writes no key that STORAGE_KEYS does not declare, naming the undeclared one', () => {
    const declared = new Set<string>(STORAGE_KEYS);
    const undeclared = new Set<string>();
    for (const path of sources()) {
      const code = withoutComments(readFileSync(path, 'utf8'));
      for (const [, key] of code.matchAll(/'(crafts-course\.[A-Za-z0-9.]*)'/g)) {
        if (key === undefined) continue;
        if (declared.has(key) || key === SWEPT_PREFIX) continue;
        undeclared.add(key);
      }
    }
    expect(
      [...undeclared],
      'keys used in src/ that STORAGE_KEYS never declared, so no clearer and no check knows them',
    ).toEqual([]);
  });
});

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { STORAGE_KEYS } from '../../src/ui/storage-keys';

/**
 * The check that proves nothing leaves a learner's device must know every key the course writes.
 *
 * This is not a hypothetical drift. Until spec 012 the built-output half of
 * `scripts/check-no-exfiltration.mjs` knew exactly one key, `crafts-course.progress.v2`, while four
 * existed — and the one it did not know, `crafts-course.gallery.v1`, holds the learner's
 * photographs. That script's own header had claimed since spec 011 that it covered them: its `src/`
 * half did, and this half never learned. The list had drifted twice, once when spec 010 added the
 * checkpoint record and once when spec 011 added the gallery.
 *
 * WHY THIS IS A TEST AND NOT A SCRIPT, which is not laziness. Node's type stripping resolves ESM
 * specifiers literally, so a script under `scripts/` cannot import `src/ui/storage-keys.ts`, whose
 * own imports are extensionless; and a tool under `tools/` may import `src/core` only, by rule R8. A
 * test may read the filesystem and import `src/` at once. Spec 008's `template-files.test.ts` is the
 * precedent and says the same in its own body.
 */

const CHECK = 'scripts/check-no-exfiltration.mjs';

describe('the exfiltration check knows every key the course writes', () => {
  it('names each one, and fails with the key that is missing rather than a count', () => {
    // Read the check's OWN declaration, not the whole file.
    //
    // The first version of this test asked whether each key appeared anywhere in the script, and
    // refusal 1 did not fire: removing the gallery key from the list left it mentioned in the
    // header comment that explains why the list exists, so a key present only in PROSE passed. The
    // negative check found that, which is what negative checks are for.
    const source = readFileSync(CHECK, 'utf8');
    const start = source.indexOf('const STORAGE_KEYS = [');
    expect(start, `${CHECK} declares no STORAGE_KEYS array`).toBeGreaterThan(-1);
    const declaration = source.slice(start, source.indexOf('];', start));

    const missing = STORAGE_KEYS.filter((key) => !declaration.includes(key));

    // Named, not counted. "4 of 5" would leave the reader to work out which of five it is, and the
    // whole value of this test is telling them.
    expect(
      missing,
      missing.length === 0
        ? ''
        : `${CHECK} does not mention ${missing.length === 1 ? 'this key' : 'these keys'}: ` +
            `${missing.join(', ')}. A key the check cannot see is a key it cannot protect.`,
    ).toEqual([]);
  });

  it('scans the built output for them, not only the source', () => {
    // The `src/` half and the built-output half are separate scans, and it was the built half that
    // fell behind. Asserting the keys appear somewhere in the file would pass while the built scan
    // still looked for one of them, so this asserts the built scan iterates the list.
    const source = readFileSync(CHECK, 'utf8');
    const built = source.slice(source.indexOf('const built = filesUnder(OUTPUT_DIR'));

    expect(
      built.includes('of STORAGE_KEYS'),
      'the built-output scan must iterate every storage key, not one of them',
    ).toBe(true);
  });

  it('has a list the same length as the course writes', () => {
    // A guard before the property, as specs 008, 009, 010 and 011 each added one: if STORAGE_KEYS
    // were ever emptied, the first assertion would pass by examining nothing.
    expect(STORAGE_KEYS.length).toBeGreaterThanOrEqual(5);
  });
});

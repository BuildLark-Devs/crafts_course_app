import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  CRAFTS,
  DECORATIONS,
  MATERIALS,
  OCCASIONS,
  TOOLS,
} from '../../src/content/catalogue/index';
import * as engine from '../../src/engine/index';

/**
 * SC-005: the engine names no craft.
 *
 * Constitution principle I says the engine must stay agnostic of any specific craft. That is easy
 * to state and easy to break by accident, with one convenient special case for fondant. This runs
 * the check in CI instead of waiting for a reviewer to think of it.
 *
 * The names are read from the catalogue rather than written out here, so adding a craft extends
 * the check automatically. A test that had to be updated to keep working would soon stop working.
 *
 * Comments are stripped before searching. What the criterion protects is that no layer above
 * content carries craft knowledge in its code: a hardcoded identifier, a special case, a branch on
 * a particular material. A comment explaining why that rule exists is the opposite of a violation,
 * and the rule is easier to follow when it may say what it is ruling out.
 */

/**
 * Removes comments, leaving code and string literals.
 *
 * Crude by design: it would truncate a string containing a double slash, which no craft name does.
 */
function withoutComments(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/\/\/.*$/gm, ' ');
}

const FORBIDDEN_IN = ['src/engine', 'src/core', 'src/ui'];

function sourceFiles(directory: string): string[] {
  let entries: string[];
  try {
    entries = readdirSync(directory);
  } catch {
    return []; // A layer that is still an empty stub has nothing to search.
  }
  return entries.flatMap((entry) => {
    const full = join(directory, entry);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return full.endsWith('.ts') || full.endsWith('.tsx') ? [full] : [];
  });
}

/** Every word that would betray craft knowledge: identifiers and display names alike. */
function forbiddenWords(): string[] {
  const words = new Set<string>();
  for (const item of [...CRAFTS, ...OCCASIONS, ...MATERIALS, ...TOOLS, ...DECORATIONS]) {
    words.add(item.id);
    // A name carries both languages now, and either half would betray craft knowledge
    // just as plainly, so both go in the forbidden list.
    words.add(item.name.en);
    words.add(item.name.es);
  }
  return [...words].filter((word) => word.length > 3);
}

/**
 * Whether a layer NAMES a term, rather than merely containing its letters.
 *
 * **This was `text.toLowerCase().includes(word.toLowerCase())` until spec 013, and spec 013 broke
 * it with two ordinary English nouns.** A `Star` and a `Bell` joined the catalogue, and a
 * lowercased substring search then found "star" inside `start` and `startsWith`, and "bell" inside
 * `labelled` and `aria-labelledby`. It reported `src/engine/position.ts`, `src/core/i18n/keys.ts`,
 * `src/ui/lesson-progress.ts` and `src/ui/PersonalGallery.tsx` — none of which knows anything about
 * a craft.
 *
 * The fix is boundaries, not a shorter word list and not a renamed decoration. **Bending the
 * content to satisfy a check is backwards**, and a check that fires on `aria-labelledby` is a check
 * somebody loosens the first time they are in a hurry.
 *
 * Two patterns, both case-sensitive, so camelCase is still caught:
 *
 * - `(?<![A-Za-z])term(?![a-z])` catches `bell`, `'bell'` and `bellShape`; `labelled` fails the
 *   first guard and `start` the second.
 * - `(?<![A-Z])Term(?![a-z])` catches `Bell`, `BellShape` and `fondantBell`; `Start` fails the
 *   second guard and `labelledby` has no capital to match.
 *
 * Proven still load-bearing: `const fondantPaste = 1` in `src/engine` fails this, and so does
 * `'cold-porcelain'`. Recorded in the quickstart with what it printed.
 */
function names(text: string, word: string): boolean {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, (match) => '\\' + match);
  const lower = escaped.toLowerCase();
  const capitalised = lower.charAt(0).toUpperCase() + lower.slice(1);
  return (
    new RegExp(`(?<![A-Za-z])${lower}(?![a-z])`).test(text) ||
    new RegExp(`(?<![A-Z])${capitalised}(?![a-z])`).test(text)
  );
}

/**
 * The engine has something in it.
 *
 * Added by spec 004, and it is a correction rather than an addition. For three specifications this
 * file scanned `src/engine` while `src/engine` was a seven-line stub, found no craft name in an
 * empty directory, and passed. That is not a test, and the pull request for spec 002 said so.
 *
 * The engine now answers every question about a learner's position in a lesson, so the rule is
 * load-bearing. This guard is what keeps it that way: emptying the engine must fail here rather
 * than quietly returning the check to scanning nothing.
 */
describe('the engine is not empty, so the check above means something', () => {
  const EXPECTED_EXPORTS = [
    'stepBlocks',
    'stepPosition',
    'isComplete',
    'openingView',
    'lessonOutlines',
    'findLesson',
  ] as const;

  it('exports what contract C1 names', () => {
    for (const name of EXPECTED_EXPORTS) {
      expect(Object.keys(engine), `src/engine should export ${name}`).toContain(name);
    }
  });

  it('has a meaningful amount of source to scan', () => {
    const source = sourceFiles('src/engine')
      .map((file) => readFileSync(file, 'utf8'))
      .join('\n');
    // Not a style rule. A stub passes the craft-free check for the same reason an empty file does,
    // and the point of this number is that the check cannot go back to scanning nothing.
    expect(withoutComments(source).trim().length).toBeGreaterThan(500);
  });
});

describe('the engine knows no craft', () => {
  const words = forbiddenWords();

  it('has something to look for', () => {
    expect(words.length).toBeGreaterThan(5);
  });

  for (const directory of FORBIDDEN_IN) {
    it(`${directory} names none of them`, () => {
      const offences: string[] = [];
      for (const file of sourceFiles(directory)) {
        const text = withoutComments(readFileSync(file, 'utf8'));
        for (const word of words) {
          if (names(text, word)) offences.push(`${file} names "${word}"`);
        }
      }
      expect(offences, offences.join('\n')).toEqual([]);
    });
  }
});

#!/usr/bin/env node
/**
 * Fail the lint gate on a user-facing string that did not come through the i18n layer.
 *
 * Biome has no rule for this. That was checked rather than assumed: `useI18n`, `noLiteralStrings`,
 * `noHardcodedText` and `useTranslation` are all unrecognised options in Biome 2.6.12. The
 * alternative was reinstating ESLint for `i18next/no-literal-string` alone, which would bring back
 * the toolchain spec 001 deliberately replaced. This follows the precedent `check-no-secrets.mjs`
 * set in spec 001 instead (research D5).
 *
 * What it catches:
 *   - a JSX text node that is not a translation call (FR-002);
 *   - a user-facing attribute set to a literal: alt, title, placeholder, aria-label;
 *   - a translation call concatenated with anything, and two translation calls separated only by a
 *     literal in adjacent JSX expressions (FR-009).
 *
 * What it cannot catch, stated here rather than implied away: a sentence assembled across
 * variables or helper functions. That half of FR-009 stays a review obligation.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOTS = ['src/ui', 'src/app'];
const USER_FACING_ATTRIBUTES = ['alt', 'title', 'placeholder', 'aria-label'];

/** Punctuation, whitespace and digits are not sentences; two or more letters in a row is text. */
const HAS_WORDS = /\p{L}{2,}/u;

/**
 * Prose, and nothing that is only ever code.
 *
 * The first draft of this check matched any text between a closing and an opening angle bracket,
 * which caught TypeScript generics: `): Promise<ReactElement>` reads as a text node to a regular
 * expression. Requiring the run to be made only of characters prose uses excludes code without
 * needing a parser, which is the trade this check accepts in exchange for adding no dependency.
 */
const PROSE_ONLY = /^[\p{L}\p{N}\s,.'"¡!¿?:%–—…-]+$/u;

function sourceFiles(root) {
  const found = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) walk(full);
      else if (full.endsWith('.tsx')) found.push(full);
    }
  };
  try {
    walk(root);
  } catch {
    // A root that does not exist yet is not a failure.
  }
  return found;
}

/** Remove comments so a sentence explaining the rule is not reported as breaking it. */
function withoutComments(source) {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
}

function findings(file) {
  const source = readFileSync(file, 'utf8');
  const stripped = withoutComments(source);
  const found = [];
  const lineOf = (index) => stripped.slice(0, index).split('\n').length;

  // A JSX text node: between a closing > and an opening <, containing no braces or tags.
  for (const match of stripped.matchAll(/>([^<>{}]*)</g)) {
    const text = (match[1] ?? '').trim();
    // Not a text node if that > closed an arrow. "=> Promise<void>" in a type annotation looks
    // exactly like prose between two tags, and spec 004 hit it writing the wake lock's types.
    // Real JSX after an arrow begins with its own tag, so the match there holds no words.
    const arrow = stripped[(match.index ?? 0) - 1] === '=';
    if (!arrow && HAS_WORDS.test(text) && PROSE_ONLY.test(text)) {
      found.push({
        line: lineOf(match.index ?? 0),
        what: `user-facing text "${text}" is not resolved through the i18n layer`,
      });
    }
  }

  for (const attribute of USER_FACING_ATTRIBUTES) {
    const pattern = new RegExp(`\\b${attribute}=(["'])([^"']*)\\1`, 'g');
    for (const match of stripped.matchAll(pattern)) {
      if (HAS_WORDS.test(match[2] ?? '')) {
        found.push({
          line: lineOf(match.index ?? 0),
          what: `${attribute}="${match[2]}" is a user-facing literal`,
        });
      }
    }
  }

  // A translation call joined to anything. Word order differs between the two languages, so a
  // sentence must be one translatable unit rather than pieces stitched together (FR-009).
  for (const match of stripped.matchAll(
    /(?:\.(?:t|count)\([^)]*\)\s*\+)|(?:\+\s*\w*\.?(?:t|count)\()/g,
  )) {
    found.push({
      line: lineOf(match.index ?? 0),
      what: 'a translated string is concatenated; a sentence must be one translatable unit',
    });
  }

  // Two translation calls with only a literal between them, which is the same mistake written in
  // JSX rather than with a plus.
  for (const match of stripped.matchAll(
    /\{[^{}]*\.(?:t|count)\([^)]*\)[^{}]*\}\s*\{\s*(["'])[^"']*\1\s*\}/g,
  )) {
    found.push({
      line: lineOf(match.index ?? 0),
      what: 'two translated strings are separated only by a literal; use one sentence per element',
    });
  }

  return found;
}

const problems = [];
for (const root of ROOTS) {
  for (const file of sourceFiles(root)) {
    for (const finding of findings(file)) {
      problems.push(`${relative(process.cwd(), file)}:${finding.line}  ${finding.what}`);
    }
  }
}

if (problems.length > 0) {
  console.error('Hardcoded user-facing text (spec 003, FR-002 and FR-009):\n');
  for (const problem of problems) console.error(`  ${problem}`);
  console.error(
    `\n${problems.length} problem(s). Every user-facing string goes through the i18n layer,`,
  );
  console.error(
    'and a sentence is one translatable unit rather than pieces joined together.',
  );
  process.exit(1);
}

console.log('No hardcoded user-facing text.');

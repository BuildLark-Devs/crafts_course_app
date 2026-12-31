#!/usr/bin/env node
/**
 * A keyboard learner must always be able to see which control they are on.
 *
 * Before spec 012 there was not one focus declaration in this project: `:focus-visible` appeared
 * zero times in the built stylesheet and `:focus` zero times. Every control depended on whatever the
 * browser happened to draw by default, and a single `outline: none` added later would have removed
 * it with nothing noticing.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * WHY THIS REFUSES REMOVAL AND NOT `outline: none`
 *
 * `outline: none` has legitimate uses -- a control that draws its own ring with a `box-shadow`, for
 * one. A check that refuses it outright is the check that gets loosened by the first person with a
 * legitimate reason, and a check loosened once protects nothing afterwards. So this refuses
 * REMOVAL WITHOUT REPLACEMENT: `outline: none` is fine when the same rule block also declares a
 * `box-shadow`, a `border`, or an outline set to something visible. Nobody has a legitimate reason
 * to leave a control with no indicator at all, which is why that rule can hold.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 *
 * It also keeps the motion count at zero. There is no animation in this course, so a
 * `prefers-reduced-motion` block would honour a preference there is no occasion to honour, which is
 * the unverifiable claim principle V forbids. This check names that media query as the obligation
 * arriving with the first animation, so the day motion is added is not the day somebody discovers it
 * was never handled.
 *
 * COMMENTS ARE STRIPPED BEFORE ANYTHING IS COUNTED. The stylesheet's own comments explain why there
 * is no motion, and therefore contain the words `transition`, `animation` and `@keyframes`. Counting
 * raw text would make this file's explanation of itself into a violation of itself -- and the same
 * shape of bug, prose counted as code, was found in `storage-keys-known.test.ts` during this spec.
 *
 * WHAT THIS DOES NOT ESTABLISH: that the indicator can be seen. jsdom does no layout and no
 * painting. That is quickstart §1, and the honest table says so.
 *
 * Recorded in specs/012-accessibility-performance-offline/contracts/hardening.md C5.
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const STYLE_DIRS = ['src'];
const MOTION = [
  ['transition', /(^|[;{\s])transition(-[a-z]+)?\s*:/],
  ['animation', /(^|[;{\s])animation(-[a-z]+)?\s*:/],
  ['@keyframes', /@keyframes\b/],
  ['scroll-behavior', /(^|[;{\s])scroll-behavior\s*:/],
];

/**
 * A replacement indicator: the control draws its own.
 *
 * Each lookahead sits IMMEDIATELY after the colon and does its own whitespace. Written as
 * `outline\s*:\s*(?!none|0)`, the engine backtracks `\s*` to zero, puts the lookahead in front of a
 * SPACE rather than in front of `none`, and the negative lookahead succeeds — so `outline: none`
 * matched as its own replacement and refusal 12 did not fire. Found by running the negative check,
 * which is what negative checks are for.
 */
const REPLACEMENT =
  /box-shadow\s*:(?!\s*none\b)|border(-[a-z]+)?\s*:(?!\s*none\b)|outline\s*:(?!\s*(none|0)\b)/;

function stylesheets() {
  const found = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) walk(full);
      else if (full.endsWith('.css')) found.push(full.split('\\').join('/'));
    }
  };
  for (const dir of STYLE_DIRS) if (existsSync(dir)) walk(dir);
  return found;
}

/** Comments explain; they do not declare. */
const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

const failures = [];
const scanned = [];
const sheets = stylesheets();

if (sheets.length === 0) {
  failures.push(
    'NOT SCANNED: no stylesheet was found. A check that examined nothing must not report success.',
  );
} else {
  scanned.push(`${sheets.length} stylesheets`);
  let indicators = 0;
  let motionFound = 0;

  for (const sheet of sheets) {
    const css = stripComments(readFileSync(sheet, 'utf8'));
    indicators += (css.match(/:focus-visible/g) ?? []).length;

    // Removal without replacement, per rule block.
    for (const block of css.matchAll(/([^{}]*)\{([^{}]*)\}/g)) {
      const [, selector, body] = block;
      if (!/outline\s*:\s*(none|0)\s*(;|$)/.test(body)) continue;
      if (REPLACEMENT.test(body)) continue;
      const line = css.slice(0, block.index).split('\n').length;
      failures.push(
        `${sheet}:${line} — \`${selector.trim()}\` removes the focus indicator and declares no ` +
          'replacement. Add a box-shadow, a border, or a visible outline in the same block.',
      );
    }

    for (const [name, pattern] of MOTION) {
      if (pattern.test(css)) {
        motionFound += 1;
        if (!css.includes('prefers-reduced-motion')) {
          failures.push(
            `${sheet} declares ${name}, and no stylesheet honours \`prefers-reduced-motion\`. ` +
              'This course declared no motion until now, so it claimed nothing; the first ' +
              'animation is where that claim must be earned.',
          );
        }
      }
    }
  }

  scanned.push(`${indicators} \`:focus-visible\` declarations`);
  scanned.push(`${motionFound} motion declarations (reduced-motion required above zero)`);

  if (indicators === 0) {
    failures.push(
      'no stylesheet declares `:focus-visible`. Every control would show a keyboard learner ' +
        'only what the browser happens to draw.',
    );
  }
}

console.log('Checked what a keyboard learner can see:');
for (const line of scanned) console.log(`  ${line}`);

if (failures.length > 0) {
  console.error('\nA control may be unreachable by eye:');
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(
  'An indicator is declared and nothing removes one. Whether it is visible is quickstart §1.',
);

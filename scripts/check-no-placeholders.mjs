#!/usr/bin/env node
/**
 * A marked placeholder must never reach a learner. Spec 017, FR-012b.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * THIS RUNS BEFORE A DEPLOY AND NOT IN `npm run check`, AND THE DIFFERENCE IS THE WHOLE POINT.
 *
 * The landing page states a withdrawal period, and **how many days it is, and whether that length
 * is lawful, is a qualified person's job** — FR-012b says so, and this repository cannot establish
 * it. So the text ships with `TODO(WITHDRAWAL_DAYS)` in it, in both languages, and the build is
 * GREEN: nothing is broken, the page renders, the tests pass, and a reader of the source can see
 * exactly what is outstanding and where.
 *
 * What must not happen is that it reaches a buyer. `npm run deploy` is the moment it would, so the
 * refusal sits there. The alternative — failing `npm run check` — would have left this
 * specification unable to commit a single phase, which is how a placeholder ends up quietly
 * removed instead of quietly answered.
 *
 * **A check that scanned nothing prints that it scanned nothing**, the rule
 * `check-no-generation.mjs` established after this project was caught by a vacuous pass four
 * times.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { resolveServedDir } from './served-output.mjs';

/**
 * What a marked placeholder looks like.
 *
 * `TODO(NAME)` with a name, because a bare `TODO` appears in ordinary prose and in this project's
 * own documentation. The name is what makes it answerable: it says which decision is missing.
 */
const PLACEHOLDER = /TODO\([A-Z][A-Z0-9_]*\)/g;

const failures = [];
let served;
try {
  served = resolveServedDir();
} catch (thrown) {
  console.error(
    `NOT SCANNED: ${thrown instanceof Error ? thrown.message : String(thrown)}`,
  );
  console.error('A check that examined nothing must not report success.');
  process.exit(1);
}

let examined = 0;
const walk = (directory) => {
  for (const entry of readdirSync(directory)) {
    const path = join(directory, entry);
    if (statSync(path).isDirectory()) {
      walk(path);
      continue;
    }
    if (!entry.endsWith('.html')) continue;
    examined += 1;
    const found = readFileSync(path, 'utf8').match(PLACEHOLDER);
    if (found !== null) {
      for (const marker of new Set(found)) {
        failures.push(`${path} still shows ${marker} to a learner.`);
      }
    }
  }
};

if (!existsSync(served)) {
  console.error(`NOT SCANNED: ${served} does not exist. Run "npm run build" first.`);
  process.exit(1);
}
walk(served);

if (examined === 0) {
  console.error(`NOT SCANNED: no page was found under ${served}.`);
  process.exit(1);
}

console.log(`Checked ${examined} built pages for a marked placeholder.`);
if (failures.length > 0) {
  console.error('\nRefused:');
  for (const failure of [...new Set(failures)]) console.error(`  - ${failure}`);
  console.error(
    '\nEach of these is a decision somebody has to make, not a string to delete. ' +
      "FR-012b: the withdrawal period is a qualified person's job, and the page may not be " +
      'published without it.',
  );
  process.exit(1);
}
console.log('No marked placeholder reaches a learner.');

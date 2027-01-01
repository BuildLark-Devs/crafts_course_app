#!/usr/bin/env node
/**
 * Everything in `public/` is copied verbatim into what ships, and until spec 012 no gate looked.
 *
 * `check-no-exfiltration.mjs` has `SOURCE_DIR = 'src'` and an output directory that spec 017
 * renamed to `served/`. dependency-cruiser
 * does not cover `public/`. Biome is scoped to `src`, `tests`, `scripts` and root config. So the one
 * directory whose contents reach a learner unchanged, unexamined and uncompiled was examined by
 * nothing at all — which made this project's network prohibition a property of WHERE A FILE SITS
 * rather than of what it does. Spec 012 ships a service worker from here, the first code this
 * project has ever put outside `src/`, and closing the hole after walking through it would not be
 * closing it.
 *
 * WHAT THIS ESTABLISHES: every file under `public/` is either an asset the content layer declares,
 * the one pinned service worker, or one of the four pinned application icons. Nothing else ships
 * from here.
 *
 * WHAT IT DOES NOT: anything about what the service worker DOES. jsdom has no Cache Storage and no
 * network, so the worker never executes in any gate in this project. That is quickstart §3, §4 and
 * §5, and the honest table says so rather than implying a test covers it.
 *
 * Recorded in specs/012-accessibility-performance-offline/contracts/hardening.md C2.
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const PUBLIC_DIR = 'public';
const MANIFEST = 'src/content/assets.ts';

/**
 * The one file here that is code, pinned by name AND by count.
 *
 * Spec 011 invented this shape for `download`: that was already a shipped feature in
 * `TemplateSheet.tsx`, so a blanket refusal would have failed the build on an intended feature on
 * its first run. The count exists because a SECOND occurrence inside the pinned file passes the file
 * check on its own — which spec 011 found by running a grep, not by reasoning about it. `fetch(` is
 * in exactly that position now: forbidden everywhere, required in one file, and a second one there
 * is the thing nobody would notice.
 */
const WORKER_PIN = { file: 'public/sw.js', pattern: /\bfetch\s*\(/g, count: 1 };

/**
 * The application icons. Spec 015, and the second pin this file has ever carried.
 *
 * They cannot be declared assets: `src/content/assets.ts` is GENERATED, and `imagery:check`
 * compares it field by field with `imagery/ledger.jsonl`, so a declared icon would need a ledger
 * entry — and a ledger entry records something that was PAID FOR. An icon drawn by hand has no
 * place in either (FR-014). Both sides of that are refusals 7 and 9 in
 * specs/015-installable-app/contracts/installable.md.
 *
 * PINNED BY EXACT NAME, never by directory and never by extension. An extension allow-list says
 * ".png is fine", which is true and useless: it passes a .png nothing declares, and spec 009’s
 * build accepted exactly that kind of pass. A fifth file in public/icons/ fails here, naming
 * itself, which is what FR-015 requires of this check after it grew.
 *
 * WHAT THIS PIN DOES NOT DO, unlike the worker’s: examine the contents. `sw.js` is pinned by name
 * AND by a count of its network calls; these four are pinned by name alone, so one of them could
 * hold anything and pass. Their pixel dimensions are checked elsewhere, by
 * tests/unit/manifest-values.test.ts, and what they DEPICT is checked by a person.
 */
const ICON_PINS = [
  'public/icons/icon-192.png',
  'public/icons/icon-512.png',
  'public/icons/icon-maskable-512.png',
  'public/icons/apple-touch-icon-180.png',
];

/** Content that executes or is rendered as markup. An asset is none of these. */
const EXECUTABLE = ['.js', '.mjs', '.cjs', '.ts', '.tsx', '.html', '.htm', '.json'];

function filesUnder(directory) {
  const found = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) walk(full);
      else found.push(full.split('\\').join('/'));
    }
  };
  walk(directory);
  return found;
}

/**
 * The files the content layer declares, read from the generated manifest.
 *
 * Parsed rather than imported because Node's type stripping resolves ESM specifiers literally, so a
 * script cannot import a module whose own imports are extensionless. `imagery:check` parses the same
 * file the same way.
 */
function declaredFiles() {
  const source = readFileSync(MANIFEST, 'utf8');
  return new Set([...source.matchAll(/file:\s*'([^']+)'/g)].map((match) => match[1]));
}

const failures = [];
const scanned = [];

if (!existsSync(PUBLIC_DIR)) {
  // A check that examined nothing must say so and fail, never pass silently. Spec 005's
  // `out/ NOT SCANNED`, and spec 009's `engine-craft-free`, which passed vacuously for three specs.
  failures.push(
    `${PUBLIC_DIR}/ NOT SCANNED: the directory does not exist, so nothing was examined.`,
  );
} else {
  const files = filesUnder(PUBLIC_DIR);
  if (files.length === 0) {
    failures.push(
      `${PUBLIC_DIR}/ NOT SCANNED: the directory exists but holds no file to examine.`,
    );
  }

  const declared = declaredFiles();
  scanned.push(`${PUBLIC_DIR}/: ${files.length} files`);
  scanned.push(`${MANIFEST}: ${declared.size} declared assets`);

  let assets = 0;
  for (const file of files) {
    const served = relative(PUBLIC_DIR, file).split('\\').join('/');

    // Assets are identified POSITIVELY, from the manifest, never by extension. An extension
    // allow-list says ".webp is fine", which is true and useless: it passes a .webp nothing
    // declares, and spec 009's build accepted exactly that until the asset loop was grown.
    if (declared.has(served)) {
      assets += 1;
      continue;
    }

    if (file === WORKER_PIN.file) continue;
    if (ICON_PINS.includes(file)) continue;

    const extension = file.slice(file.lastIndexOf('.'));
    failures.push(
      EXECUTABLE.includes(extension)
        ? `${file} is executable or markup content in ${PUBLIC_DIR}/, which ships verbatim. ` +
            `Only ${WORKER_PIN.file} may be code here.`
        : `${file} ships from ${PUBLIC_DIR}/ but ${MANIFEST} declares no such asset.`,
    );
  }
  scanned.push(`  of which ${assets} are declared assets`);
  // Counted by MEMBERSHIP, not inside the loop above. The first version incremented a counter
  // after the declared-asset branch had already `continue`d, so an icon that was also declared
  // as a course asset counted as an asset and the failure read "4 pinned and 3 were found.
  // Missing: " with an empty list. Refusal 9 printed exactly that, which is what refusals are
  // for: the check was wrong about its own subject and every gate was green.
  const present = ICON_PINS.filter((pin) => files.includes(pin));
  scanned.push(`  and ${present.length} of ${ICON_PINS.length} pinned application icons`);

  // A pin that matched nothing would pass in silence, which is the shape spec 005 refused with
  // its `out/ NOT SCANNED` and spec 009 was bitten by for three specifications.
  const missing = ICON_PINS.filter((pin) => !files.includes(pin));
  if (missing.length > 0) {
    failures.push(
      `${missing.length} of ${ICON_PINS.length} pinned application icons are not on disk: ` +
        `${missing.join(', ')}`,
    );
  }

  // An icon is not content. If one is both pinned here and declared in the generated manifest,
  // name it and say why, rather than letting the count speak for something it does not mean.
  for (const pin of ICON_PINS) {
    const served = relative(PUBLIC_DIR, pin).split('\\').join('/');
    if (!declared.has(served)) continue;
    failures.push(
      `${pin} is pinned as an application icon AND declared in ${MANIFEST} as a course asset. ` +
        `An icon is drawn by hand and has no ledger entry, so it is not content.`,
    );
  }

  if (existsSync(WORKER_PIN.file)) {
    // Comments are stripped before counting. The worker's own header explains that this check
    // counts its network calls, so counting raw text made the file's explanation of itself into a
    // violation of itself -- and it caught the real worker on its first run.
    //
    // This is the THIRD time this shape appeared in spec 012: a storage key mentioned only in a
    // comment passed the key-parity test in phase 2, and the words transition and animation in a
    // stylesheet comment counted as motion in phase 4. Prose is not code, and a check that cannot
    // tell them apart either fires on nothing or fires on everything.
    const contents = readFileSync(WORKER_PIN.file, 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '');
    const found = (contents.match(WORKER_PIN.pattern) ?? []).length;
    scanned.push(
      `${WORKER_PIN.file}: ${found} of ${WORKER_PIN.count} permitted network call`,
    );
    if (found > WORKER_PIN.count) {
      failures.push(
        `${WORKER_PIN.file} contains ${found} occurrences of fetch( and is pinned to ` +
          `${WORKER_PIN.count}. The file check passes a second one; this count is what catches it.`,
      );
    }
  } else {
    scanned.push(`${WORKER_PIN.file}: absent, nothing to count`);
  }
}

console.log('Checked what ships verbatim from public/:');
for (const line of scanned) console.log(`  ${line}`);

if (failures.length > 0) {
  console.error('\npublic/ holds something that should not ship:');
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(
  'Every file here is a declared asset, the pinned service worker, or a pinned icon.',
);

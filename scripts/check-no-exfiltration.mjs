#!/usr/bin/env node
/**
 * A learner's progress, and now their photographs, have no way to leave their device.
 *
 * Spec 007 keeps per-step completion in the browser, with no account and no server at runtime. FR-027
 * says it must never be sent anywhere and FR-028 says the build must establish that by a check and
 * record what the check proves. Spec 011 added photographs a learner takes themselves, which is a far
 * more serious thing to leak than a list of completed step numbers, and grew this check accordingly.
 *
 * WHAT THIS ESTABLISHES: this project's own code contains no means of sending anything anywhere, and
 * no installed package exists whose purpose is to. For spec 011 specifically, it establishes that
 * nothing here creates an object URL, builds a `FormData`, renders a form or an `action`, accepts a
 * drop, or offers a downloading anchor other than spec 008's printable template. Since spec 012 the
 * built-output scan looks for EVERY key the course writes rather than only the progress record —
 * before that it knew one of four, and the one it did not know held the photographs, while this
 * header already said otherwise. The claim was made true rather than removed.
 *
 * WHAT IT DOES NOT, stated here rather than left for somebody to assume:
 *
 *   - **It does NOT establish that a photograph never leaves a learner's device.** It establishes
 *     only that THIS PROJECT'S OWN CODE contains no means of sending one. No gate in this repository
 *     can establish the first, and FR-024 requires the difference to be said here rather than blurred
 *     into a claim the check cannot support.
 *   - Nothing about the framework. Next.js's client runtime contains `fetch` for its own route
 *     prefetching, which is why the network scan covers src/ and not out/. A scan over the built
 *     output would have to pass something it cannot distinguish from an exfiltration, or fail always.
 *   - Nothing about a future dependency, a browser extension, or the hosting provider's own logging.
 *   - Nothing about behaviour. This is an argument from absence, as spec 005's three checks are.
 *
 * Recorded in specs/007-learner-progress/contracts/progress-store.md C6 and
 * specs/011-final-project-gallery/contracts/final-project.md C7.
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SOURCE_DIR = 'src';
import { SERVED_DIR } from './served-output.mjs';

const OUTPUT_DIR = SERVED_DIR;

/** Exactly what the application is allowed to ship. An analytics package is how progress would leave
 * without anyone writing a line of code to send it. */
const ALLOWED_RUNTIME_DEPENDENCIES = ['next', 'react', 'react-dom'];

/**
 * Ways this project's own code could send something.
 *
 * `sendBeacon` is named first because it is the one built for exactly this: fire-and-forget telemetry
 * that survives the page closing.
 */
const NETWORK_PRIMITIVES = [
  { pattern: /\bsendBeacon\b/, what: 'navigator.sendBeacon' },
  { pattern: /\bfetch\s*\(/, what: 'fetch(' },
  { pattern: /\bXMLHttpRequest\b/, what: 'XMLHttpRequest' },
  { pattern: /\bEventSource\b/, what: 'EventSource' },
  { pattern: /\bnew\s+WebSocket\b/, what: 'WebSocket' },
  { pattern: /["'`]https?:\/\//, what: 'an absolute http(s) URL' },
];

/**
 * Ways a learner's own bytes could now leave, added by spec 011.
 *
 * **Every one of these is at ZERO in `src/` today**, which was established by grepping for each
 * before the patterns were written rather than by reasoning about it — the same way spec 009 found
 * two of its nine honest rows. A pattern that already matched something would have failed the build
 * on its first run, which is how the `download` pin below came to exist.
 */
const EXFILTRATION_PRIMITIVES = [
  { pattern: /\bcreateObjectURL\b/, what: 'URL.createObjectURL' },
  { pattern: /\bFormData\b/, what: 'FormData' },
  { pattern: /<form\b/, what: 'a form element' },
  { pattern: /\bformAction[=:]/, what: 'formAction' },
  { pattern: /\saction=["'{]/, what: 'an action attribute' },
  { pattern: /\bonDrop\b|\bondrop\b|\bonDragOver\b/, what: 'a drop target' },

  // PUSH, added by spec 015 because refusal 12 PASSED THE WHOLE GATE without it.
  //
  // FR-024 refuses push notifications, and a specification saying so refuses nothing on its own.
  // A push subscription registers an endpoint with a third-party service and hands it a key, so
  // it belongs here on its own terms: it is a way for something to leave this device. It is also
  // manufactured urgency, which principle VI forbids in the same words as countdown timers, and
  // it is the first feature anybody associates with an installable application — which is exactly
  // why it needs a check and not a sentence.
  //
  // Every one of these is at ZERO in `src/` today, established by grepping before the patterns
  // were written, as the list above was.
  { pattern: /\bpushManager\b/, what: 'a push subscription' },
  { pattern: /\bPushSubscription\b/, what: 'a push subscription type' },
  {
    pattern: /Notification\s*\.\s*requestPermission/,
    what: 'a notification permission prompt',
  },
  { pattern: /\bshowNotification\b/, what: 'a notification' },
  { pattern: /\bnew\s+Notification\b/, what: 'a notification' },
];

/**
 * The one downloading anchor this project intends, pinned by file AND by count.
 *
 * **A blanket refusal would have failed the build on an intended feature on its first run.**
 * `download` appears nine times in `src/`, and one of them is shipped: `TemplateSheet.tsx` renders
 * `<a download href={src}>` so a learner can keep spec 008's printable template. That was found by
 * running a grep, not by thinking about it.
 *
 * Pinned by count as well as by file, so a SECOND downloading anchor in that same file is refused
 * too. Spec 011 adds none; a learner's photograph is never offered as a download.
 */
const DOWNLOAD_ANCHOR = /<a\s[^>]*\bdownload\b|\bdownload\b\s*(?:=\s*\{?true|\/>|>)/;
const DOWNLOAD_PIN = { file: 'src/ui/TemplateSheet.tsx', count: 1 };

/**
 * Every key this course writes to a learner's device.
 *
 * Until spec 012 this was ONE key, `crafts-course.progress.v2`, while four existed — and the one it
 * did not know, `crafts-course.gallery.v1`, holds the learner's photographs. The header above has
 * claimed since spec 011 that this check covers them. Its `src/` half did. This half never learned.
 *
 * The list is duplicated from `src/ui/storage-keys.ts` because Node's type stripping resolves ESM
 * specifiers literally, so a script cannot import a module whose own imports are extensionless.
 * `tests/unit/storage-keys-known.test.ts` fails with the name of any key missing from here, which is
 * what stops the two drifting — as they drifted twice before, once for the checkpoint record and
 * once for the photographs.
 */
const STORAGE_KEYS = [
  'crafts-course.progress.v2',
  'crafts-course.progress.told',
  'crafts-course.checkpoints.v1',
  'crafts-course.gallery.v1',
  'crafts-course.locale',
];

const SOURCE_EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx', '.mjs', '.css'];

function filesUnder(directory, extensions) {
  const found = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const path = join(dir, entry);
      if (statSync(path).isDirectory()) {
        walk(path);
        continue;
      }
      if (extensions.some((extension) => path.endsWith(extension))) found.push(path);
    }
  };
  walk(directory);
  return found;
}

const failures = [];
const scanned = [];

// 1. The dependency list.
const manifest = JSON.parse(readFileSync('package.json', 'utf8'));
const runtime = Object.keys(manifest.dependencies ?? {}).sort();
const expected = [...ALLOWED_RUNTIME_DEPENDENCIES].sort();
scanned.push(`package.json: ${runtime.length} runtime dependencies`);
if (runtime.join(',') !== expected.join(',')) {
  failures.push(
    `The runtime dependency list is ${runtime.join(', ')} but must be exactly ${expected.join(', ')}. ` +
      "A package added here can send a learner's progress without any code in this repository " +
      'asking it to. If the addition is legitimate, it is a constitutional question about ' +
      'dependencies and not a change to this list.',
  );
}

// 2. This project's own code.
if (!existsSync(SOURCE_DIR)) {
  failures.push(
    `${SOURCE_DIR}/ NOT SCANNED: the directory does not exist, so nothing was examined.`,
  );
} else {
  const sources = filesUnder(SOURCE_DIR, SOURCE_EXTENSIONS);
  scanned.push(`${SOURCE_DIR}/: ${sources.length} files`);
  if (sources.length === 0) {
    failures.push(`${SOURCE_DIR}/ NOT SCANNED: no source file was found under it.`);
  }
  let downloadAnchors = 0;
  for (const file of sources) {
    const lines = readFileSync(file, 'utf8').split('\n');
    const relative = file.split('\\').join('/');
    lines.forEach((line, index) => {
      for (const { pattern, what } of NETWORK_PRIMITIVES) {
        if (pattern.test(line)) {
          failures.push(
            `${file}:${index + 1} uses ${what}. Nothing in src/ may send anything anywhere.`,
          );
        }
      }
      for (const { pattern, what } of EXFILTRATION_PRIMITIVES) {
        if (pattern.test(line)) {
          failures.push(
            `${file}:${index + 1} uses ${what}. Nothing in src/ may take a learner's bytes out of it.`,
          );
        }
      }
      if (DOWNLOAD_ANCHOR.test(line)) {
        downloadAnchors += 1;
        if (!relative.endsWith(DOWNLOAD_PIN.file)) {
          failures.push(
            `${file}:${index + 1} renders a downloading anchor. The only one this project intends is ` +
              `in ${DOWNLOAD_PIN.file}, for spec 008's printable template. A learner's photograph is ` +
              'never offered as a download.',
          );
        }
      }
    });
  }
  if (downloadAnchors !== DOWNLOAD_PIN.count) {
    failures.push(
      `src/ holds ${downloadAnchors} downloading anchors; exactly ${DOWNLOAD_PIN.count} is intended, ` +
        `in ${DOWNLOAD_PIN.file}. Pinned by count as well as by file so a second one in that same ` +
        'file is refused too.',
    );
  }
}

// 3. The built output, for the progress key inside anything URL-shaped.
if (!existsSync(OUTPUT_DIR)) {
  scanned.push(
    `${OUTPUT_DIR}/ NOT SCANNED: no build output. Run \`npm run build\` to include it.`,
  );
} else {
  const built = filesUnder(OUTPUT_DIR, ['.html', '.js', '.css', '.txt', '.json']);
  scanned.push(
    `${OUTPUT_DIR}/: ${built.length} files, for all ${STORAGE_KEYS.length} storage keys`,
  );
  if (built.length === 0) {
    failures.push(
      `${OUTPUT_DIR}/ NOT SCANNED: the directory exists but holds no file to examine.`,
    );
  }
  for (const file of built) {
    const contents = readFileSync(file, 'utf8');
    for (const key of STORAGE_KEYS) {
      let at = contents.indexOf(key);
      while (at !== -1) {
        const around = contents.slice(Math.max(0, at - 120), at + key.length + 120);
        if (/https?:\/\//.test(around)) {
          failures.push(
            `${file} mentions "${key}" within 120 characters of an absolute URL. ` +
              'That is what sending it would look like.',
          );
          break;
        }
        at = contents.indexOf(key, at + 1);
      }
    }
  }
}

// A check that examined nothing must say so rather than pass. Spec 005's lesson, learned when out/
// was absent and a green check meant nothing.
console.log("Checked that a learner's progress cannot leave their device:");
for (const line of scanned) console.log(`  ${line}`);

if (failures.length > 0) {
  console.error('\nRefused:');
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(
  "No means of sending anything was found in this project's own code or dependencies.",
);
console.log(
  'This is an argument from absence. It says nothing about the framework, a future dependency, ' +
    'a browser extension or the host.',
);

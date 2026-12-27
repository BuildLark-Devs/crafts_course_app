#!/usr/bin/env node
/**
 * A learner's progress has no way to leave their device.
 *
 * Spec 007 keeps per-step completion in the browser, with no account and no server at runtime. FR-027
 * says it must never be sent anywhere and FR-028 says the build must establish that by a check and
 * record what the check proves.
 *
 * WHAT THIS ESTABLISHES: this project's own code contains no means of sending anything anywhere, and
 * no installed package exists whose purpose is to.
 *
 * WHAT IT DOES NOT, stated here rather than left for somebody to assume:
 *
 *   - Nothing about the framework. Next.js's client runtime contains `fetch` for its own route
 *     prefetching, which is why the network scan covers src/ and not out/. A scan over the built
 *     output would have to pass something it cannot distinguish from an exfiltration, or fail always.
 *   - Nothing about a future dependency, a browser extension, or the hosting provider's own logging.
 *   - Nothing about behaviour. This is an argument from absence, as spec 005's three checks are.
 *
 * Recorded in specs/007-learner-progress/contracts/progress-store.md C6.
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SOURCE_DIR = 'src';
const OUTPUT_DIR = 'out';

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

/** The key spec 007 stores progress under, per research D1. */
const PROGRESS_KEY = 'crafts-course.progress.v2';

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
  for (const file of sources) {
    const lines = readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, index) => {
      for (const { pattern, what } of NETWORK_PRIMITIVES) {
        if (pattern.test(line)) {
          failures.push(
            `${file}:${index + 1} uses ${what}. Nothing in src/ may send anything anywhere.`,
          );
        }
      }
    });
  }
}

// 3. The built output, for the progress key inside anything URL-shaped.
if (!existsSync(OUTPUT_DIR)) {
  scanned.push(
    `${OUTPUT_DIR}/ NOT SCANNED: no build output. Run \`npm run build\` to include it.`,
  );
} else {
  const built = filesUnder(OUTPUT_DIR, ['.html', '.js', '.css', '.txt', '.json']);
  scanned.push(`${OUTPUT_DIR}/: ${built.length} files`);
  if (built.length === 0) {
    failures.push(
      `${OUTPUT_DIR}/ NOT SCANNED: the directory exists but holds no file to examine.`,
    );
  }
  for (const file of built) {
    const contents = readFileSync(file, 'utf8');
    let at = contents.indexOf(PROGRESS_KEY);
    while (at !== -1) {
      const around = contents.slice(
        Math.max(0, at - 120),
        at + PROGRESS_KEY.length + 120,
      );
      if (/https?:\/\//.test(around)) {
        failures.push(
          `${file} mentions the progress key within 120 characters of an absolute URL. ` +
            'That is what sending it would look like.',
        );
        break;
      }
      at = contents.indexOf(PROGRESS_KEY, at + 1);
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

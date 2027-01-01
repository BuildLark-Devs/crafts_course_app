#!/usr/bin/env node
/**
 * The application cannot generate an image.
 *
 * The constitution says image generation is authoring and never a product feature: the published
 * application must not call a generation API, and a learner must not be able to trigger one. Before
 * spec 005 that was true because nobody had written the code, which is a different thing from being
 * prevented.
 *
 * This is two of the three checks behind that rule. The third is rule R7 in .dependency-cruiser.cjs,
 * which stops any layer under src from importing tools/imagery.
 *
 * WHAT THIS ESTABLISHES: the production dependency list carries nothing that could generate, and the
 * bytes shipped to a learner contain no provider host, no credential and no reference to the
 * authoring tool.
 *
 * WHAT IT DOES NOT: this is an argument from absence. It is not a behavioural test of a learner
 * using the application, and no such test exists or is planned. If the output ever gains a
 * generation path by a route this does not look at — a third-party script, a redirect, an endpoint
 * assembled from pieces at runtime — this will not notice. Spec 005's SC-003 is supported by what
 * these three checks show and by nothing more. Recorded in specs/005-imagery-pipeline/plan.md.
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { SERVED_DIR } from './served-output.mjs';

const OUTPUT_DIR = SERVED_DIR;
const ENV_FILES = ['.env', '.env.local', '.env.production'];

/** Exactly what the application is allowed to ship. */
const ALLOWED_RUNTIME_DEPENDENCIES = ['next', 'react', 'react-dom'];

/**
 * Strings that must not reach a learner.
 *
 * The provider's host is split so that this file does not itself contain the literal it forbids,
 * which would make the check find itself if the scan surface ever widened to the scripts.
 */
const FORBIDDEN_IN_OUTPUT = [
  ['api.', 'higgsfield', '.ai'].join(''),
  'HIGGSFIELD_API_KEY',
  'tools/imagery',
];

/** Values from local env files, so a credential that was inlined into the bundle is caught too. */
function secretValues() {
  const values = new Set();
  for (const file of ENV_FILES) {
    if (!existsSync(file)) continue;
    for (const line of readFileSync(file, 'utf8').split('\n')) {
      const match = /^\s*(?:export\s+)?[A-Za-z_][A-Za-z0-9_]*\s*=\s*(.*)$/.exec(line);
      if (match === null) continue;
      const value = (match[1] ?? '').trim().replace(/^['"]|['"]$/g, '');
      // Short values are words, not secrets, and would match half the output.
      if (value.length >= 8) values.add(value);
    }
  }
  return [...values];
}

function* files(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) yield* files(path);
    else yield path;
  }
}

const problems = [];
const scanned = [];

// ---------------------------------------------------------------- the dependency list
const manifest = JSON.parse(readFileSync('package.json', 'utf8'));
const runtime = Object.keys(manifest.dependencies ?? {}).sort();
scanned.push(`package.json dependencies (${runtime.length})`);
const unexpected = runtime.filter((name) => !ALLOWED_RUNTIME_DEPENDENCIES.includes(name));
if (unexpected.length > 0) {
  problems.push(
    `package.json: ${unexpected.join(', ')} ${unexpected.length === 1 ? 'is' : 'are'} in ` +
      `"dependencies" and would ship to a learner. Only ${ALLOWED_RUNTIME_DEPENDENCIES.join(', ')} ` +
      `may be there; an authoring package belongs in devDependencies.`,
  );
}

// ---------------------------------------------------------------- the built output
if (existsSync(OUTPUT_DIR)) {
  const secrets = secretValues();
  let count = 0;
  for (const file of files(OUTPUT_DIR)) {
    count += 1;
    let text;
    try {
      text = readFileSync(file, 'utf8');
    } catch {
      continue; // A binary asset holds no endpoint we could read.
    }
    for (const needle of FORBIDDEN_IN_OUTPUT) {
      if (text.includes(needle)) {
        problems.push(`${file}: contains "${needle}", which must never reach a learner.`);
      }
    }
    for (const secret of secrets) {
      if (text.includes(secret)) {
        problems.push(`${file}: contains a value from a local env file.`);
      }
    }
  }
  scanned.push(`${OUTPUT_DIR}/ (${count} files, ${secrets.length} env values compared)`);
} else {
  // Said out loud. A check that silently examined nothing is worse than no check, because the gate
  // goes green either way and only one of those greens means anything.
  scanned.push(
    `${OUTPUT_DIR}/ NOT SCANNED — the directory is absent; "npm run build" covers it`,
  );
}

console.log(`check-no-generation: scanned ${scanned.join('; ')}.`);

if (problems.length > 0) {
  console.error(
    `\ncheck-no-generation: the application must not be able to generate an image.\n\n` +
      problems.map((problem) => `  ${problem}`).join('\n') +
      `\n\nImage generation is authoring, never a product feature (constitution, principle V and the\n` +
      `imagery rule). See specs/005-imagery-pipeline/spec.md, FR-009 to FR-012.\n`,
  );
  process.exit(1);
}

console.log('No generation path in the published application.');

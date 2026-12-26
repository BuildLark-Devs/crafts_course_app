/**
 * Fails the build if any value from a local .env file appears in the published
 * output.
 *
 * Constitution principle V forbids a credential reaching client code. Next.js
 * loads .env automatically and inlines any NEXT_PUBLIC_ variable into the
 * browser bundle, so a single mis-prefixed name would publish a secret to
 * anyone who opens the site. This check is the net under that mistake.
 *
 * It reads .env only to learn what to search for; no value is ever printed.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = 'out';
const ENV_FILES = ['.env', '.env.local', '.env.production'];
const MIN_LENGTH = 8;

function secretValues() {
  const values = new Set();
  for (const file of ENV_FILES) {
    let raw;
    try {
      raw = readFileSync(file, 'utf8');
    } catch {
      continue;
    }
    for (const line of raw.split(/\r?\n/)) {
      const match = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/.exec(line);
      if (!match) continue;
      const value = match[2].trim().replace(/^["']|["']$/g, '');
      if (value.length >= MIN_LENGTH) values.add(value);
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

const values = secretValues();
if (values.length === 0) {
  console.log('check-no-secrets: no local env values to look for.');
  process.exit(0);
}

const leaked = [];
for (const path of files(OUTPUT_DIR)) {
  const content = readFileSync(path, 'utf8');
  if (values.some((value) => content.includes(value))) leaked.push(path);
}

if (leaked.length > 0) {
  console.error(
    `check-no-secrets: a value from a local env file appears in the published output.\n` +
      `Affected files:\n${leaked.map((p) => `  ${p}`).join('\n')}\n` +
      `Do not publish this build. Rotate the credential and remove the reference.`,
  );
  process.exit(1);
}

console.log(
  `check-no-secrets: checked ${values.length} local env value(s) against ${OUTPUT_DIR}/. None found.`,
);

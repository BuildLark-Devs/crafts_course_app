/**
 * Fails when any value from a local .env file appears in something this repository publishes or
 * commits.
 *
 * Constitution principle V forbids a credential reaching client code, and forbids one entering the
 * repository at all. Next.js loads .env automatically and inlines any NEXT_PUBLIC_ variable into the
 * browser bundle, so a single mis-prefixed name would publish a secret to anyone who opens the site.
 *
 * **Two surfaces, because one was never enough.** Until spec 005 this looked only at `out/`. The
 * imagery ledger is committed and records a prompt, and a credential pasted into a prompt would have
 * reached the repository with every gate green (research D7). So `imagery/` is scanned too, and the
 * check runs in `lint` as well as `postbuild`.
 *
 * It reads the env files only to learn what to search for. No value is ever printed, and neither is
 * its length.
 *
 * **THERE IS NO ALLOWANCE FOR WOMPI'S PUBLIC KEY, AND SPEC 017 PLANNED TO ADD ONE.**
 *
 * T067 called for an exemption by name: the public key is *meant* to be public, Web Checkout
 * puts it in a hidden input, and this check would have fired on a credential that is supposed to
 * ship. **It does not fire, because the key never reaches the browser.** The buy control posts
 * to this course; `src/app/api/buy/route.ts` signs a fresh reference and REDIRECTS, so the key
 * travels in a `Location` header at request time and lands in no built file. It is not
 * `NEXT_PUBLIC_` either, so nothing inlines it.
 *
 * So the allowance was not added. **Do not add one.** An exemption that exempts nothing today is
 * a hole waiting for a value somebody puts there tomorrow, and the reason it is unnecessary is a
 * property of the design that a future change could quietly remove — at which point this check
 * firing is the thing that should happen.
 *
 * **What this does not do.** It compares against values that are in a local env file *on this
 * machine*. A credential belonging to another account, typed by hand into a prompt, matches nothing
 * here and would pass. It is a backstop under the likely mistake, not a secret scanner; nothing in
 * this repository is one. docs/DEVELOPMENT.md says so where a maintainer will read it.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { SERVED_DIR } from './served-output.mjs';

// Everything a browser receives, and deliberately NOT the server bundle: there is server code now
// and it legitimately holds secrets, so the question "did a secret reach the browser" needs a
// directory that holds only what the browser gets. See scripts/served-output.mjs.
const BUILT_OUTPUT = SERVED_DIR;
const COMMITTED = 'imagery';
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
      // A credential of the form id:secret also leaks if only its secret half appears.
      for (const half of value.split(':')) {
        if (half.length >= MIN_LENGTH) values.add(half);
      }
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

const scanned = [];
const leaked = [];

for (const surface of [COMMITTED, BUILT_OUTPUT]) {
  if (!existsSync(surface)) {
    // The built output is absent during `lint` and present during `postbuild`. Saying so is the
    // point: a green gate that examined nothing reads exactly like a real pass.
    scanned.push(`${surface}/ NOT SCANNED (absent)`);
    continue;
  }
  let count = 0;
  for (const path of files(surface)) {
    count += 1;
    const content = readFileSync(path, 'utf8');
    if (values.some((value) => content.includes(value))) leaked.push(path);
  }
  scanned.push(`${surface}/ (${count} files)`);
}

console.log(
  `check-no-secrets: compared ${values.length} local env value(s) against ${scanned.join('; ')}.`,
);

if (leaked.length > 0) {
  console.error(
    `\ncheck-no-secrets: a value from a local env file appears in a file this repository ` +
      `publishes or commits.\nAffected files:\n${leaked.map((p) => `  ${p}`).join('\n')}\n` +
      `Do not publish or commit this. Rotate the credential and remove the reference.`,
  );
  process.exit(1);
}

console.log('No local env value appears in either surface.');

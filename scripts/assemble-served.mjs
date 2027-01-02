#!/usr/bin/env node
/**
 * Gather everything a browser can receive into one tree, and finish the deployable bundle.
 *
 * Runs in `postbuild`, BEFORE the checks, because every one of them needs the tree to exist.
 *
 * Three jobs, in order:
 *   1. The pre-rendered pages, from `.next/server/app`, at the paths they are served from. A route
 *      handler's output arrives as `<name>.body`; it is written under `<name>`, which is the
 *      address it answers. The two manifests are the only such handlers this course has.
 *   2. The code and the public files, so that `/_next/static/...` and `/assets/...` resolve inside
 *      the tree exactly as they resolved inside `out/`. Both budgets depend on that, and they are
 *      measured against figures taken before this change.
 *   3. `.next/standalone`'s missing `public/` and `.next/static`, which Next.js's documentation
 *      says the minimal server does not copy.
 *
 * It PRINTS WHAT IT ASSEMBLED and fails when it assembled nothing, for the reason named in
 * scripts/served-output.mjs.
 */

import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  renameSync,
  rmSync,
  statSync,
} from 'node:fs';
import { dirname, join } from 'node:path';

import {
  PRERENDERED_DIR,
  SERVED_DIR,
  STANDALONE_DIR,
  STATIC_DIR,
} from './served-output.mjs';

/**
 * `_global-error.html` is not an address. It is the framework's own crash boundary and nothing
 * links to it, so it is left out BY NAME rather than by pattern — spec 015's refusal 11 showed
 * that a pattern sweeps up pages nobody meant to exclude, which is why spec 012 excluded
 * `out/404.html` and `out/_not-found.html` by name too.
 */
const FRAMEWORK_PAGES = new Set(['_global-error.html']);

/**
 * THE 404 MOVED, AND THAT IS WHY IT IS COPIED SEPARATELY.
 *
 * Under `output: 'export'` the course built 415 HTML files into `out/`: 413 real addresses,
 * plus `404.html` and `_not-found.html`, both of which spec 012's accessibility check excludes
 * by name. Under `output: 'standalone'` the same 413 addresses arrive in `.next/server/app`,
 * but the framework pages beside them are different: `_not-found.html` and `_global-error.html`
 * are there, and `404.html` has moved to `.next/server/pages/` with a `500.html` that the
 * export never produced.
 *
 * So 415 in both places was a COINCIDENCE of two different memberships, and a check that only
 * compared totals would have reported no change while one page left and another arrived.
 * `404.html` is copied back and `500.html` is not, which reproduces exactly what `out/` held and
 * is what lets `built-pages.test.ts` keep its formula and spec 012's exclusions keep their names.
 */
const PAGES_ROUTER_404 = '.next/server/pages/404.html';

function walk(dir, onFile, base = dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, onFile, base);
    else
      onFile(
        full,
        full
          .slice(base.length + 1)
          .split('\\')
          .join('/'),
      );
  }
}

if (!existsSync(PRERENDERED_DIR)) {
  console.error(
    `assemble-served: ${PRERENDERED_DIR}/ is absent, so nothing was assembled. ` +
      'Run `next build` first. An assembler that assembled nothing must not report success.',
  );
  process.exit(1);
}

rmSync(SERVED_DIR, { recursive: true, force: true });
mkdirSync(SERVED_DIR, { recursive: true });

let pages = 0;
let payloads = 0;
let handlers = 0;

walk(PRERENDERED_DIR, (full, rel) => {
  // Route groups such as "(localised)" are build-time bookkeeping and address nothing.
  if (rel.includes('(') || rel.includes('[')) return;
  if (FRAMEWORK_PAGES.has(rel)) return;

  if (rel.endsWith('.html')) {
    copyInto(rel, full);
    pages += 1;
  } else if (rel.endsWith('.rsc')) {
    // The client router fetches these, so they are bytes a browser receives and belong in the
    // secret scan's scope. They count towards no budget: both count `.js` and `.html` only.
    copyInto(rel, full);
    payloads += 1;
  } else if (rel.endsWith('.body')) {
    // A statically exported route handler's response. `en/manifest.webmanifest.body` answers
    // `/en/manifest.webmanifest`.
    copyInto(rel, full);
    renameSync(join(SERVED_DIR, rel), join(SERVED_DIR, rel.slice(0, -'.body'.length)));
    handlers += 1;
  }
});

function copyInto(rel, from) {
  const to = join(SERVED_DIR, rel);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
}

/**
 * Copy a whole directory ONE FILE AT A TIME.
 *
 * Node's own `cpSync(from, to, { recursive: true })` KILLS THIS PROCESS SILENTLY on this
 * machine when the source is large: copying `public/`, which holds 259 photographs, exits with
 * status 127 and prints neither a success line nor a stack trace, while the same call on a
 * single file succeeds. The pages above are copied one at a time and all of them arrive, which
 * is how the difference was found. A recursive copy is not worth a failure mode that looks like
 * nothing at all, so there is not one here.
 *
 * IT DOES NOT CLEAR ITS TARGET, and the first version did. `public/` is copied into the served
 * ROOT, which by then holds every page, so clearing there deleted all 415 of them and the run
 * reported "415 pages … 269 files in all" — a line that contradicted itself and was the only
 * sign. Targets that ARE dedicated are cleared by their caller instead.
 *
 * Clearing matters because copying over a file left by an earlier run failed with `unlink`
 * reporting errno 0 and the message "The operation completed successfully" — an error that says
 * it is not one. The silent exit 127 was the same fault arriving without a stack trace.
 */
function copyTree(from, to) {
  if (!existsSync(from)) return 0;
  let copied = 0;
  walk(from, (full, rel) => {
    const target = join(to, rel);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(full, target);
    copied += 1;
  });
  return copied;
}

// ── The 404 the server actually answers with, from where the Pages Router leaves it ───────────
if (existsSync(PAGES_ROUTER_404)) {
  copyInto('404.html', PAGES_ROUTER_404);
  pages += 1;
}

// ── The code, at the path every page references it by ─────────────────────────────────────────
const code = copyTree(STATIC_DIR, join(SERVED_DIR, '_next', 'static'));

// ── The public files, which include sw.js, the icons and the photographs ──────────────────────
const publicFiles = copyTree('public', SERVED_DIR);

// ── Finish the deployable bundle, which the documentation says arrives incomplete ─────────────
if (existsSync(STANDALONE_DIR)) {
  for (const target of [
    join(STANDALONE_DIR, 'public'),
    join(STANDALONE_DIR, '.next', 'static'),
  ]) {
    rmSync(target, { recursive: true, force: true });
  }
  copyTree('public', join(STANDALONE_DIR, 'public'));
  copyTree(STATIC_DIR, join(STANDALONE_DIR, '.next', 'static'));
}

let files = 0;
walk(SERVED_DIR, () => {
  files += 1;
});

console.log(
  `assemble-served: ${pages} pages, ${payloads} route payloads and ${handlers} route-handler ` +
    `responses, ${code} code files and ${publicFiles} public files into ${SERVED_DIR}/ — ` +
    `${files} files in all.`,
);

if (pages === 0) {
  console.error(`assemble-served: ${SERVED_DIR}/ holds no page. Nothing was assembled.`);
  process.exit(1);
}

// The total must ACCOUNT FOR the parts, or the parts were counted and then thrown away. The
// first version of copyTree cleared the served root and reported 415 pages among 269 files;
// nothing failed, and that self-contradicting line was the only evidence.
if (files < pages + code + publicFiles) {
  console.error(
    `assemble-served: counted ${pages} pages, ${code} code files and ${publicFiles} public ` +
      `files, but ${SERVED_DIR}/ holds only ${files}. Something copied in was removed again.`,
  );
  process.exit(1);
}

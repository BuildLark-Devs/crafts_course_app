/**
 * WHERE THE BYTES A BROWSER RECEIVES LIVE. One declaration, imported by every check and every
 * built test, because fourteen copies of a path is spec 012's three copies of `storage()` at four
 * times the size — and that took three specifications to undo.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * WHY THIS FILE EXISTS AT ALL, AND WHY THE DIRECTORY IS NOT CALLED `out`
 *
 * Until spec 017 the application was `output: 'export'` and `out/` was literally everything a
 * learner could receive. Under `output: 'standalone'` the build scatters that across three places:
 * the pre-rendered pages land in `.next/server/app`, the code in `.next/static`, and `public/` is
 * not copied at all — Next.js's own documentation says the minimal server "does not copy the public
 * or .next/static folders by default".
 *
 * `scripts/assemble-served.mjs` gathers them back into one tree. The tree is called `served/` and
 * NOT `out/`, deliberately: a reader who saw `out/` would think this is still a static export, and
 * it is not. A name that misleads is the defect six checks in this project have been caught by.
 *
 * WHAT `served/` IS: every byte a browser can ask for — pages, route payloads, manifests,
 * stylesheets, code and the photographs. That is a BETTER scope than `out/` ever was for
 * `check-no-secrets.mjs`, because there is now server code that legitimately holds secrets, and
 * the question "did a secret reach the browser" needs a directory that holds only what the browser
 * gets. `served/` holds no server bundle, and that omission is the point of it.
 *
 * WHAT IT IS NOT: the deployable artefact. That is `.next/standalone`, and the assembler fills in
 * its missing `public/` and `.next/static` as the documentation requires.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

import { existsSync, readdirSync } from 'node:fs';

/** The assembled tree of everything a browser can receive. */
export const SERVED_DIR = 'served';

/** Where `next build` leaves the pre-rendered pages. */
export const PRERENDERED_DIR = '.next/server/app';

/** Where `next build` leaves the code and stylesheets. */
export const STATIC_DIR = '.next/static';

/** The deployable bundle, which the documentation says arrives incomplete. */
export const STANDALONE_DIR = '.next/standalone';

/**
 * The served tree, or a refusal naming the path it looked for.
 *
 * A check or a test that walks a directory which is not there examines NOTHING, and a green gate
 * that examined nothing looks exactly like a real pass. This project has been caught by that four
 * times — `engine-craft-free` passed vacuously for three specifications, spec 013's
 * `catalogue-coverage` was vacuous on its first draft, spec 010's comparison rule could not have
 * resolved anything for two phases, and spec 016 found three assertions that could not fail. So
 * this throws rather than returning a path that is not there.
 */
export function resolveServedDir() {
  if (!existsSync(SERVED_DIR)) {
    throw new Error(
      `${SERVED_DIR}/ NOT FOUND: looked for "${SERVED_DIR}" and it is absent. ` +
        'Run `npm run build`, which assembles it. A test that walked nothing must not pass.',
    );
  }
  if (readdirSync(SERVED_DIR).length === 0) {
    throw new Error(`${SERVED_DIR}/ NOT SCANNED: the directory exists but is empty.`);
  }
  return SERVED_DIR;
}

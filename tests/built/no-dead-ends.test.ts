import { readFileSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { resolveServedDir } from './built-output';

/**
 * No page is a dead end. Spec 015, FR-017.
 *
 * `display: standalone` removes the browser's chrome, so an installed course has **no back
 * button anywhere**. A page with no outgoing link is then a page a learner cannot leave, and this
 * course navigates with plain anchors on pages that are whole loads.
 *
 * WHAT THIS DOES NOT ESTABLISH — and it is the important half. It proves an anchor EXISTS. It
 * never proves the anchor is the one a learner wants: a page could satisfy it with a single link
 * to the language switcher and still strand somebody on step 4 of 8. That is row 3 of the plan's
 * honest table and quickstart scenario 5, where a person works a lesson on a phone with something
 * on their fingers.
 */

const OUT = resolveServedDir();

/**
 * The framework's own pages, excluded BY NAME.
 *
 * They sit outside both root layouts, so nothing this project writes renders them. Named rather
 * than matched by a pattern, exactly as `tests/built/accessibility.test.ts` excludes the same two:
 * a pattern quietly grows to cover whatever the next person finds inconvenient.
 */
// The two framework pages sit outside both root layouts and are excluded BY NAME, which spec 015
// refusal 11 established is the right shape: a pattern sweeps up pages nobody meant to exclude.
// Spec 017 had to DERIVE the names from the directory rather than write them out, because the
// names were the full paths `out/404.html` and `out/_not-found.html` and the directory moved. The
// plan predicted this file needed no edit at all; it needed two, in the same one way.
const FRAMEWORK_PAGES = [`${OUT}/404.html`, `${OUT}/_not-found.html`];

/** A link to a FILE is not a link to a page: spec 008 ships template downloads as anchors. */
const NOT_A_PAGE = ['.svg', '.png', '.webp', '.webmanifest', '.ico', '.css', '.js'];

async function walk(dir: string): Promise<readonly string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const found = await Promise.all(
    entries.map(async (entry) => {
      const full = join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : [full.split('\\').join('/')];
    }),
  );
  return found.flat();
}

/** `out/es/lesson/x/step/3.html` is served at `/es/lesson/x/step/3`; `out/index.html` at `/`. */
function addressOf(page: string): string {
  const withoutOut = page.slice(`${OUT}`.length);
  const withoutExtension = withoutOut.slice(0, -'.html'.length);
  return withoutExtension === '/index' ? '/' : withoutExtension;
}

let pages: readonly string[] = [];

beforeAll(async () => {
  const all = await walk(OUT);
  pages = all
    .filter((f) => f.endsWith('.html'))
    .filter((f) => !FRAMEWORK_PAGES.includes(f));
});

describe('every built page offers a way out', () => {
  it('examines the whole course before asserting anything about it', () => {
    // The guard specs 008 to 014 each added. A walk that found nothing would pass in silence and
    // prove nothing, which is how `engine-craft-free` passed vacuously for three specifications.
    expect(pages.length).toBeGreaterThan(400);
  });

  it('carries at least one link to another page of this course, on every one', () => {
    const stranded: string[] = [];

    for (const page of pages) {
      const html = readFileSync(page, 'utf8');
      const self = addressOf(page);
      const targets = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)]
        .map((match) => match[1])
        .filter((href): href is string => href !== undefined)
        // Same origin, and a path rather than a fragment or another site.
        .filter((href) => href.startsWith('/'))
        .map((href) => href.split('#')[0] ?? href)
        .filter((href) => !NOT_A_PAGE.some((extension) => href.endsWith(extension)))
        // A link to the page you are already on is not a way out.
        .filter((href) => href !== self && href !== `${self}/`);

      if (targets.length === 0) stranded.push(page);
    }

    expect(
      stranded,
      `${stranded.length} page(s) carry no link to another page of this course. With ` +
        `display: standalone there is no browser back button, so a learner who reaches one ` +
        `cannot leave it:\n${stranded.join('\n')}`,
    ).toEqual([]);
  });
});

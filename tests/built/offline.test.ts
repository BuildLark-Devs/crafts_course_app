import { existsSync, readFileSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { resolveServedDir } from './built-output';

/**
 * What the built output can be made to say about offline — and no more.
 *
 * NO GATE IN THIS PROJECT RUNS THE SERVICE WORKER. jsdom has no Cache Storage and no network, so it
 * never executes in any check here. That is unlike spec 011's photograph reduction, where a gate
 * could at least establish that a file over the limit was routed to the reducer; here there is no
 * equivalent — the worker's whole behaviour is outside every automated check this repository has.
 *
 * What is established below: that the worker ships, that it holds no means of sending anything
 * anywhere, that it is network-first, that the reset does not name the cache, and that the
 * registration reaches a learner with no markup of its own. Everything the worker DOES is quickstart
 * §3, §4 and §5, and the honest table says so rather than implying a test covers it.
 */

const OUT = resolveServedDir();
const WORKER = join(OUT, 'sw.js');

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

let pages: readonly string[] = [];

beforeAll(async () => {
  pages = (await walk(OUT)).filter((f) => f.endsWith('.html'));
});

describe('the worker ships', () => {
  it('exists in the built output, copied verbatim from public/', () => {
    expect(
      existsSync(WORKER),
      `${OUT}/sw.js is absent, so nothing a learner downloads could ever serve a stored lesson`,
    ).toBe(true);
  });

  it('is network-first: the network is tried before the store', () => {
    const source = readFileSync(WORKER, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const fetchAt = source.indexOf('await fetch(');
    const matchAt = source.indexOf('caches.match(');

    expect(fetchAt, 'the worker never calls the network').toBeGreaterThan(-1);
    expect(matchAt, 'the worker never reads its store').toBeGreaterThan(-1);
    expect(
      fetchAt,
      'the store is consulted before the network. That is cache-first, and it would let a learner ' +
        'WITH a connection read a superseded precaution — which three lessons in this course make ' +
        'a safety question, not a freshness one.',
    ).toBeLessThan(matchAt);
  });

  it('writes nothing that was not a successful response', () => {
    const source = readFileSync(WORKER, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const put = source.indexOf('.put(');
    const guard = source.indexOf('response.ok');

    expect(put, 'the worker never writes to its store').toBeGreaterThan(-1);
    expect(
      guard > -1 && guard < put,
      'a response is written without checking it succeeded. A stored error page would be served ' +
        'by the fallback forever.',
    ).toBe(true);
  });

  it('holds no storage key and no foreign host', () => {
    const source = readFileSync(WORKER, 'utf8');
    expect(source).not.toMatch(/crafts-course\.[a-z]/);
    expect(source.match(/https?:\/\/(?!schema|www\.w3)/g) ?? []).toEqual([]);
  });
});

describe('the reset leaves the stored lessons alone', () => {
  it('clearAllProgress never names the cache', () => {
    // FR-025a. Spec 011 put the photographs into the reset because they are the learner's and
    // cannot be retaken. A stored lesson is a copy of something anyone may fetch again: removing it
    // forgets nothing of theirs and only charges them the data a second time.
    const source = readFileSync('src/ui/lesson-progress.ts', 'utf8');
    expect(source).not.toMatch(/caches\b/);
    expect(source).not.toContain('crafts-course-v1');
  });
});

describe('the registration reaches a learner without markup', () => {
  it('examines pages before asserting anything about them', () => {
    expect(pages.length, 'no built page was found').toBeGreaterThan(100);
  });

  it('renders no stored-copy notice into the built bytes', () => {
    // Scoped to the notice's OWN region, by CSS-module class SUFFIX, because Next.js hashes the
    // name: a rendered notice carries something like "Ab3dEf_offlineNotice". A page-wide assertion
    // would be hostage to whatever the layout adds next and would be loosened by whoever hit it —
    // specs 010 and 011 each proved that.
    //
    // THE FIRST VERSION OF THIS ASSERTION WAS WRONG and named all 131 pages. It looked for
    // "serviceWorker.register" anywhere in the page, which appears in the SCRIPT PAYLOAD of every
    // page — that is how the component runs at all. The payload is not markup. The resolved
    // sentence is in the payload too, as a prop, and that is equally unavoidable. What must not
    // appear is a RENDERED element, and the hashed class is what identifies one.
    const leaking = pages.filter((page) =>
      /class="[^"]*_offlineNotice/.test(readFileSync(page, 'utf8')),
    );

    expect(
      leaking,
      leaking.length === 0
        ? ''
        : `these pages render the stored-copy notice before any learner is offline: ${leaking.join(', ')}`,
    ).toEqual([]);
  });

  it('does render the skip link, which is server-rendered on purpose', () => {
    // The counterpart that stops the assertion above passing vacuously: if CSS-module hashing or
    // the class-name convention changed, the regex above would match nothing and prove nothing.
    // The skip link uses the same stylesheet and the same hashing, and it MUST be in the markup.
    const withLink = pages.filter((page) =>
      /class="[^"]*_skipLink/.test(readFileSync(page, 'utf8')),
    );

    expect(
      withLink.length,
      'no page renders a hashed skipLink class, so the class-suffix assertions above are ' +
        'matching on a convention that no longer exists and prove nothing',
    ).toBeGreaterThan(100);
  });
});

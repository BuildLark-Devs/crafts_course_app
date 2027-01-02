import { readFileSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { resolveServedDir } from './built-output';

/**
 * What the built bytes can be made to say about accessibility — and no more.
 *
 * Every assertion here is about markup or a stylesheet rule. None of it establishes that anything
 * can be SEEN, that focus moves, or that a screen reader announces anything: jsdom does no layout,
 * no painting and no focus management, exactly as it does none for spec 008's 44 x 44 touch target
 * or spec 011's reduced photograph. Those live in the quickstart and in the honest table.
 */

const OUT = resolveServedDir();
const LOCALES = ['en', 'es'];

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
let stylesheets: readonly string[] = [];

beforeAll(async () => {
  const all = await walk(OUT);
  pages = all.filter((f) => f.endsWith('.html'));
  stylesheets = all.filter((f) => f.endsWith('.css'));
});

describe('the focus indicator reaches the built stylesheet', () => {
  it('examines something before asserting anything about it', () => {
    // The guard specs 008, 009, 010 and 011 each added before asserting a property. Without it,
    // every assertion below would pass by examining nothing.
    expect(stylesheets.length, 'no built stylesheet was found').toBeGreaterThan(0);
    expect(pages.length, 'no built page was found').toBeGreaterThan(0);
  });

  it('declares `:focus-visible` somewhere a learner will load', () => {
    const declaring = stylesheets.filter((sheet) =>
      readFileSync(sheet, 'utf8').includes(':focus-visible'),
    );

    expect(
      declaring.length,
      'no built stylesheet declares `:focus-visible`, so every control shows a keyboard learner ' +
        'only what the browser happens to draw',
    ).toBeGreaterThan(0);
  });

  it('removes no indicator without declaring a replacement', () => {
    // The built counterpart of scripts/check-focus-indicator.mjs. That script reads src/; this
    // reads what actually ships, because a build step could in principle rewrite a rule.
    const offenders: string[] = [];
    for (const sheet of stylesheets) {
      const css = readFileSync(sheet, 'utf8');
      for (const block of css.matchAll(/([^{}]*)\{([^{}]*)\}/g)) {
        const [, selector, body] = block;
        if (body === undefined || selector === undefined) continue;
        if (!/outline\s*:\s*(none|0)\s*(;|$)/.test(body)) continue;
        if (
          /box-shadow\s*:(?!\s*none\b)|border(-[a-z]+)?\s*:(?!\s*none\b)|outline\s*:(?!\s*(none|0)\b)/.test(
            body,
          )
        )
          continue;
        offenders.push(`${sheet}: ${selector.trim()}`);
      }
    }

    expect(offenders, offenders.join('; ')).toEqual([]);
  });

  it('declares no motion, so it claims no reduced-motion support', () => {
    // FR-011. There is nothing to reduce, and claiming to honour a preference there is no occasion
    // to honour is the unverifiable claim principle V forbids. The day motion arrives, this fails
    // and the media query becomes required — which is the point of asserting it now.
    const moving = stylesheets.filter((sheet) => {
      const css = readFileSync(sheet, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
      return /(^|[;{\s])(transition|animation)(-[a-z]+)?\s*:|@keyframes\b/.test(css);
    });

    if (moving.length > 0) {
      const honouring = stylesheets.some((sheet) =>
        readFileSync(sheet, 'utf8').includes('prefers-reduced-motion'),
      );
      expect(
        honouring,
        `${moving.join(', ')} declares motion and nothing honours prefers-reduced-motion`,
      ).toBe(true);
    } else {
      expect(moving).toEqual([]);
    }
  });
});

describe('the skip link and its target are paired on every page', () => {
  it('examines pages before asserting anything about them', () => {
    expect(pages.length, 'no built page was found').toBeGreaterThan(0);
  });

  it('gives every page that carries the link a target to reach', () => {
    // The link is rendered by TWO layouts; `id="main-content"` sits on the `<main>` of the EIGHT
    // pages that render one. Two decisions in two places — spec 008's margin-and-limits shape — and
    // here the unpaired failure is worse than a mismatch: a skip link pointing at nothing FOCUSES
    // NOTHING, so a learner presses a key, is told nothing, and is worse off than with no link at
    // all, because it looked like help.
    const orphaned = pages.filter((page) => {
      const html = readFileSync(page, 'utf8');
      return html.includes('href="#main-content"') && !html.includes('id="main-content"');
    });

    expect(
      orphaned,
      orphaned.length === 0
        ? ''
        : `these pages offer a skip link with nothing to skip to: ${orphaned.join(', ')}`,
    ).toEqual([]);
  });

  it('puts the link on every page this project renders, in both locales', () => {
    // 404.html and _not-found.html are generated by the framework, outside both root
    // layouts — they contain none of this project's markup, so neither layout can put a link on
    // them. Excluded BY NAME and stated here rather than silently filtered, because an exclusion
    // nobody can see is how a check stops checking.
    // The two framework pages sit outside both root layouts and are excluded BY NAME, which spec 015
    // refusal 11 established is the right shape: a pattern sweeps up pages nobody meant to exclude.
    // Spec 017 had to DERIVE the names from the directory rather than write them out, because the
    // names were the full paths `out/404.html` and `out/_not-found.html` and the directory moved. The
    // plan predicted this file needed no edit at all; it needed two, in the same one way.
    const FRAMEWORK_PAGES = [`${OUT}/404.html`, `${OUT}/_not-found.html`];
    const ours = pages.filter((page) => !FRAMEWORK_PAGES.includes(page));

    expect(ours.length, 'every page was excluded; nothing was examined').toBeGreaterThan(
      100,
    );

    const without = ours.filter(
      (page) => !readFileSync(page, 'utf8').includes('href="#main-content"'),
    );

    expect(
      without,
      without.length === 0 ? '' : `these pages have no skip link: ${without.join(', ')}`,
    ).toEqual([]);
  });
});

describe('no page skips a heading level', () => {
  it('descends without a gap, in both locales', () => {
    const offenders: string[] = [];
    for (const page of pages) {
      const levels = [...readFileSync(page, 'utf8').matchAll(/<h([1-6])\b/g)].map((m) =>
        Number(m[1]),
      );
      for (let i = 1; i < levels.length; i += 1) {
        const previous = levels[i - 1];
        const current = levels[i];
        if (previous === undefined || current === undefined) continue;
        if (current > previous + 1) {
          offenders.push(
            `${page}: h${previous} then h${current} (levels: ${levels.join(' ')})`,
          );
          break;
        }
      }
    }

    expect(offenders, offenders.join('; ')).toEqual([]);
  });
});

describe('photographs are deferred where a learner scrolls, and nowhere else', () => {
  it('defers on the designs page and the project page, in both locales', () => {
    const scrolling = pages.filter(
      (page) => page.endsWith('/designs.html') || page.endsWith('/project.html'),
    );

    // The guard before the property. Without it this passes by examining nothing.
    expect(scrolling.length, 'neither page kind was built').toBeGreaterThanOrEqual(4);

    const eager = scrolling.filter(
      (page) => !readFileSync(page, 'utf8').includes('loading="lazy"'),
    );
    expect(eager, eager.join(', ')).toEqual([]);
  });

  it('never defers a lesson step, because that picture is why the page exists', () => {
    const steps = pages.filter((page) => /\/step\/\d+\.html$/.test(page));
    expect(steps.length, 'no step page was built').toBeGreaterThan(90);

    const deferred = steps.filter((page) =>
      readFileSync(page, 'utf8').includes('loading="lazy"'),
    );
    expect(
      deferred,
      deferred.length === 0
        ? ''
        : `these step pages defer their one photograph: ${deferred.join(', ')}`,
    ).toEqual([]);
  });

  it('keeps explicit dimensions on every image everywhere', () => {
    // FR-018. Dimensions and deferral are INDEPENDENT: dimensions stop the layout moving as a
    // picture arrives, which is what spec 004 protected; deferral only delays the request. If lazy
    // loading had cost the dimensions, this is where it would show.
    const offenders: string[] = [];
    for (const page of pages) {
      for (const tag of readFileSync(page, 'utf8').match(/<img\b[^>]*>/g) ?? []) {
        if (!/\bwidth=/.test(tag) || !/\bheight=/.test(tag))
          offenders.push(`${page}: ${tag.slice(0, 70)}`);
      }
    }
    expect(offenders, offenders.slice(0, 3).join('; ')).toEqual([]);
  });
});

describe('every locale is built', () => {
  it('has pages in both', () => {
    for (const locale of LOCALES) {
      const inLocale = pages.filter(
        (p) => p.includes(`/${locale}/`) || p.endsWith(`/${locale}.html`),
      );
      expect(inLocale.length, `no page was built for ${locale}`).toBeGreaterThan(0);
    }
  });
});

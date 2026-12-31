import { readFileSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';

/**
 * What the built bytes can be made to say about accessibility — and no more.
 *
 * Every assertion here is about markup or a stylesheet rule. None of it establishes that anything
 * can be SEEN, that focus moves, or that a screen reader announces anything: jsdom does no layout,
 * no painting and no focus management, exactly as it does none for spec 008's 44 x 44 touch target
 * or spec 011's reduced photograph. Those live in the quickstart and in the honest table.
 */

const OUT = 'out';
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

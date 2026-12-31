import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { catalogueFor } from '../../src/content/messages/index';
import { createMessages, LOCALE_CODES } from '../../src/core/index';

/**
 * Where the navigation is and, more importantly, where it is not. Spec 014, FR-004 and FR-008.
 *
 * **This is the guarantee the whole of FR-008 rests on, and 304 of the 403 built pages depend on
 * it.** A navigation rendered in the localised layout would reach every page beneath it, because
 * App Router layouts nest and cannot be removed by a child. The decision to render it per page is
 * therefore only as good as this assertion: without it, the next person to "tidy up" by moving the
 * component into the layout would turn every gate green and ship a bar over the Next control on
 * every step of every lesson in both languages.
 *
 * It fails **naming the offending pages**, never with a count. Spec 012 rebuilt the storage-key
 * test for the same reason: a number tells you something is wrong and a name tells you what.
 *
 * Needs `npm run build`.
 */

const OUT = 'out';

function pages(): readonly string[] {
  const found: string[] = [];
  const walk = (directory: string): void => {
    for (const entry of readdirSync(directory)) {
      const full = join(directory, entry);
      if (statSync(full).isDirectory()) {
        walk(full);
      } else if (entry.endsWith('.html')) {
        found.push(relative(OUT, full).replaceAll('\\', '/'));
      }
    }
  };
  walk(OUT);
  return found;
}

/** The label is the catalogue's own, so a page carrying it is carrying this navigation. */
function labels(): readonly string[] {
  return LOCALE_CODES.map((locale) =>
    createMessages(locale, catalogueFor(locale)).t('nav.label'),
  );
}

function carriesNavigation(path: string): boolean {
  const markup = readFileSync(join(OUT, path), 'utf8');
  return labels().some((label) => markup.includes(`aria-label="${label}"`));
}

describe('the navigation reaches everywhere except a step', () => {
  it('is absent from every step page', () => {
    const offenders = pages()
      .filter((path) => path.includes('/step/'))
      .filter(carriesNavigation);
    expect(
      offenders,
      'step pages that now carry a navigation competing with the next control',
    ).toEqual([]);
  });

  it('is absent from the entry address, which has no locale to navigate within', () => {
    expect(carriesNavigation('index.html')).toBe(false);
  });

  it('is on every page that must carry it, naming any that lacks it', () => {
    const required = LOCALE_CODES.flatMap((locale) => [
      `${locale}.html`,
      `${locale}/designs.html`,
      `${locale}/workshop.html`,
      `${locale}/project.html`,
    ]);
    const lacking = required.filter((path) => !carriesNavigation(path));
    expect(lacking, 'pages that must offer a way out and do not').toEqual([]);
  });

  it('is on every lesson materials page and every checkpoint page', () => {
    const lacking = pages()
      .filter(
        (path) =>
          /^(en|es)\/lesson\/[^/]+\.html$/.test(path) ||
          /^(en|es)\/lesson\/[^/]+\/checkpoint\.html$/.test(path),
      )
      .filter((path) => !carriesNavigation(path));
    expect(lacking, 'lesson or checkpoint pages with no navigation').toEqual([]);
  });

  it('never points at an address that was not built', () => {
    const built = new Set(pages());
    const dead: string[] = [];
    for (const locale of LOCALE_CODES) {
      for (const target of [
        `${locale}.html`,
        `${locale}/designs.html`,
        `${locale}/workshop.html`,
        `${locale}/project.html`,
      ]) {
        if (!built.has(target)) {
          dead.push(target);
        }
      }
    }
    expect(dead, 'destinations the navigation offers and the build never made').toEqual(
      [],
    );
  });
});

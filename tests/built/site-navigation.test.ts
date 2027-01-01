import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { catalogueFor } from '../../src/content/messages/index';
import { createMessages, LOCALE_CODES } from '../../src/core/index';
import { resolveServedDir } from './built-output';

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

const OUT = resolveServedDir();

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

  /*
    Spec 016's twelve unit pages. THIS IS THE ONE EXISTING TEST THIS SPECIFICATION CHANGES, and
    the change is an ADDED assertion rather than an altered one: the required list above is
    untouched, and its four-destination count is untouched, because no destination was added.
    Matched by shape rather than listed, so a seventh unit is covered without an edit.
  */
  /*
    Spec 016, FR-036a to FR-036d. Four icons, each DIFFERENT from the other three.

    Asserting merely that four <svg> elements are present would pass if all four were the same
    drawing, which is the defect worth catching: an icon that does not distinguish its
    destination is decoration. The paths are compared to each other, so four copies of one
    shape fail and say so.

    WHETHER A HOUSE SAYS 'MY WORKSHOP' IS NOT CHECKED HERE AND CANNOT BE. That is quickstart
    scenario 8, the same question spec 015 asked of the application icon.
  */
  it('draws four distinct icons, in both languages', () => {
    for (const locale of LOCALE_CODES) {
      const markup = readFileSync(join(OUT, `${locale}.html`), 'utf8');
      const bar = markup.slice(markup.lastIndexOf('<nav aria-label'));
      const drawings = [...bar.matchAll(/<svg[\s\S]*?<\/svg>/g)].map((match) => match[0]);
      expect(drawings, `icons in the ${locale} navigation`).toHaveLength(4);
      expect(new Set(drawings).size, 'four icons that are not four drawings').toBe(4);
      for (const drawing of drawings) {
        // FR-036c: the icon takes the colour of the text beside it, so none is declared twice.
        expect(drawing).toContain('currentColor');
        // FR-036d: every destination already says its name in words.
        expect(drawing).toContain('aria-hidden');
      }
    }
  });

  it('is on every unit page', () => {
    const unitPages = pages().filter((path) => /^(en|es)\/unit\/[^/]+\.html$/.test(path));
    expect(unitPages.length, 'unit pages found in the build').toBeGreaterThan(0);
    const lacking = unitPages.filter((path) => !carriesNavigation(path));
    expect(lacking, 'unit pages with no navigation').toEqual([]);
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

  it('never precedes the skip link, which must still be the first thing Tab reaches', () => {
    // NOTHING ESTABLISHED THIS BEFORE SPEC 014. tests/built/accessibility.test.ts pairs the skip
    // link with its target -- spec 012 recorded that a link pointing at nothing focuses nothing --
    // but it says nothing about ORDER, and order is the whole of what a skip link is for. A
    // navigation reaching the tab order first would make the first key a learner presses land on
    // four destinations instead of the content, which is worse than having no skip link.
    const wrong: string[] = [];
    for (const path of pages()) {
      const html = readFileSync(join(OUT, path), 'utf8');
      const skip = html.indexOf('href="#main-content"');
      const nav = Math.min(
        ...labels()
          .map((label) => html.indexOf(`aria-label="${label}"`))
          .filter((at) => at >= 0),
      );
      if (Number.isFinite(nav) && skip >= 0 && nav < skip) {
        wrong.push(path);
      }
    }
    expect(wrong, 'pages where Tab reaches the navigation before the skip link').toEqual(
      [],
    );
  });

  it('offers FOUR destinations and not a fifth, so FR-013b ships nothing at all', () => {
    // **FR-013b reserves a place for "create your own designs" and ships NO MARKUP WHATSOEVER.**
    // Not a label, not a greyed tab, not a disabled control: a disabled control is still a control
    // a learner can see and be disappointed by, and a destination that leads nowhere is the defect
    // this whole contract is about. Nothing established this before it was written -- the honest
    // reading of FR-013b is that there is nothing to look for, so the only thing a check CAN count
    // is how many destinations are really there.
    const wrong: string[] = [];
    for (const path of pages()) {
      if (!carriesNavigation(path)) continue;
      const html = readFileSync(join(OUT, path), 'utf8');
      const at = labels()
        .map((label) => html.indexOf(`aria-label="${label}"`))
        .find((found) => found >= 0);
      if (at === undefined) continue;
      const bar = html.slice(at, html.indexOf('</nav>', at));
      const count = [...bar.matchAll(/<a[^>]+href="/g)].length;
      if (count !== 4) {
        wrong.push(`${path} offers ${count}`);
      }
    }
    expect(
      wrong,
      'pages whose navigation does not offer exactly four destinations',
    ).toEqual([]);
  });

  it('never points at an address that was not built', () => {
    // It reads the hrefs OUT OF THE NAVIGATION'S OWN MARKUP rather than checking a list written
    // here. A list written here would be a second copy of the four destinations, and a second copy
    // agrees with the first until somebody changes one of them -- which is precisely the day this
    // assertion is needed. A destination leading nowhere is the defect FR-013b exists to prevent
    // for a section that does not exist yet, and it is no better for one that does.
    const built = new Set(pages());
    const dead: string[] = [];
    for (const path of pages()) {
      const html = readFileSync(join(OUT, path), 'utf8');
      if (!carriesNavigation(path)) continue;
      // Scoped to the navigation's OWN element, not from the page's first aria-label. The first
      // version sliced from there and swept up spec 008's template download anchors on three
      // lesson pages, reporting ten .svg files as dead destinations. A whole page is the wrong
      // unit for a question about one component.
      const at = labels()
        .map((label) => html.indexOf(`aria-label="${label}"`))
        .find((found) => found >= 0);
      if (at === undefined) continue;
      const bar = html.slice(at, html.indexOf('</nav>', at));
      for (const [, href] of bar.matchAll(/<a[^>]+href="(\/[^"#]*)"/g)) {
        if (href === undefined) continue;
        const target = href === '/' ? 'index.html' : `${href.slice(1)}.html`;
        if (!built.has(target) && !built.has(`${href.slice(1)}/index.html`)) {
          dead.push(`${path} -> ${href}`);
        }
      }
    }
    expect(dead, 'destinations offered and never built').toEqual([]);
  });
});

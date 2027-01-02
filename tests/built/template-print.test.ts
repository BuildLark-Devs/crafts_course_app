import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { resolveServedDir } from './built-output';

/**
 * What the shipped stylesheet says about paper.
 *
 * Asserted on the built CSS rather than on the source, for the same reason the precaution order is
 * asserted on built pages: the source could be right while what a browser receives was wrong. Next
 * minifies and reorders, so this reads the bytes that actually go out.
 *
 * **What it cannot establish.** Nothing here measures a printed sheet. A browser's "fit to page", a
 * driver's own scaling and a printer's unprintable margin are all outside any gate, which is exactly
 * why every template carries a 100 mm square and why the course tells a learner to measure it
 * instead of telling them the sheet is to scale. This test checks that the stylesheet does not
 * *forfeit* true scale; it cannot check that true scale arrived.
 *
 * Needs `npm run build`. It fails rather than skips when the output is missing, because a check that
 * quietly examines nothing looks exactly like a real pass (spec 005).
 */

const STATIC_ROOT = join(resolveServedDir(), '_next', 'static');

/**
 * Every stylesheet the build emitted, joined.
 *
 * Found by walking rather than by naming a directory. Next puts them under `static/chunks` in this
 * version and has put them under `static/css` in others, and a test that hardcoded either would one
 * day scan nothing and pass — which is how a green gate comes to look exactly like a real one. If
 * the walk finds no stylesheet at all, that is a failure and it says so.
 */
function builtCss(): string {
  expect(
    existsSync(STATIC_ROOT),
    `${STATIC_ROOT} does not exist: run "npm run build" first.`,
  ).toBe(true);
  const found: string[] = [];
  const walk = (directory: string): void => {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith('.css')) found.push(readFileSync(path, 'utf8'));
    }
  };
  walk(STATIC_ROOT);
  expect(found.length, `no stylesheet was found under ${STATIC_ROOT}`).toBeGreaterThan(0);
  return found.join('\n');
}

describe('the print stylesheet', () => {
  const css = builtCss();

  it('declares a page rule at all', () => {
    expect(css).toContain('@page');
  });

  it('lets the paper be whatever is loaded', () => {
    // `size: auto`, and never a named paper size. Naming A4 makes the browser scale a Letter sheet
    // to fit it, which is precisely the failure this feature exists to prevent.
    expect(css).toMatch(/@page\s*\{[^}]*size:\s*auto/);
  });

  it('names no paper size anywhere', () => {
    // Checked over the whole stylesheet rather than inside the @page block: a `size: Letter` in any
    // other rule would do the same damage, and there is no legitimate reason for one to exist.
    expect(css).not.toMatch(/size:\s*(?:a4|letter|legal|a3|a5|tabloid)\b/i);
  });

  it('sets the margin the usable area was calculated from', () => {
    // 12.7 mm is where 184 x 254 comes from. A different margin here would silently make
    // R-TEMPLATE-TOO-LARGE's limits wrong, and nothing else would notice.
    expect(css).toMatch(/@page\s*\{[^}]*margin:\s*12\.7mm/);
  });
});

describe('a template on paper', () => {
  const css = builtCss();

  it('releases the drawing from the screen width cap', () => {
    // On screen the drawing is capped at `max-width: 100%` so it cannot overflow a phone. On paper
    // the container is the paper, and a drawing bounded by a proportion of anything is a drawing of
    // unknown size.
    expect(css).toMatch(/\.print-sheet img\{[^}]*max-width:none/);
  });

  it('puts one template on each sheet', () => {
    expect(css).toMatch(/\.print-sheet\{[^}]*break-after:page/);
  });
});

describe('every built page', () => {
  it('states its size in millimetres and never as a percentage', () => {
    // The inline style the component writes. A percentage reaching a page would mean the drawing had
    // become the size of its box, which is the one thing a template must never be.
    const pages: string[] = [];
    const walk = (directory: string): void => {
      for (const entry of readdirSync(directory, { withFileTypes: true })) {
        const path = join(directory, entry.name);
        if (entry.isDirectory()) walk(path);
        else if (entry.name.endsWith('.html')) pages.push(path);
      }
    };
    expect(
      existsSync(resolveServedDir()),
      'the served tree is absent: run "npm run build".',
    ).toBe(true);
    walk(resolveServedDir());
    expect(pages.length, 'no pages were built').toBeGreaterThan(0);

    const offenders: string[] = [];
    for (const page of pages) {
      const html = readFileSync(page, 'utf8');
      // Only inside a printable sheet: the rest of the course uses proportions freely and should.
      for (const sheet of html.matchAll(
        /class="[^"]*print-sheet[^"]*"[\s\S]{0,2000}?<\/section>/g,
      )) {
        if (/<img[^>]*style="[^"]*width:\s*\d+(?:\.\d+)?%/.test(sheet[0]))
          offenders.push(page);
      }
    }
    expect(offenders).toEqual([]);
  });
});

/**
 * Where a sheet sits in the bytes a learner's browser receives.
 *
 * **The fourth check, and it had to be written.** Breaking `stepBlocks` on purpose showed that
 * `tests/built/precaution-order.test.ts` does *not* fail when the template block moves above the
 * precaution — and it cannot, because it asserts that the precaution precedes the instruction, a
 * relation moving the template does not disturb. Six unit tests in the engine and the view did catch
 * it. So the built-byte half of FR-024 was missing, and this is it. The existing test stays
 * untouched: it protects a different thing and protects it well.
 *
 * Asserted on byte offsets, for the reason the precaution's own test gives: the component tree, the
 * accessibility tree and the engine are each checked in their own place, and each could be right
 * while the delivered page was wrong.
 */
describe('a printable sheet in a built step page', () => {
  function stepPages(): readonly { path: string; html: string }[] {
    const pages: { path: string; html: string }[] = [];
    const walk = (directory: string): void => {
      for (const entry of readdirSync(directory, { withFileTypes: true })) {
        const path = join(directory, entry.name);
        if (entry.isDirectory()) walk(path);
        else if (entry.name.endsWith('.html')) {
          const html = readFileSync(path, 'utf8');
          if (html.includes('print-sheet')) pages.push({ path, html });
        }
      }
    };
    expect(
      existsSync(resolveServedDir()),
      'the served tree is absent: run "npm run build".',
    ).toBe(true);
    walk(resolveServedDir());
    return pages;
  }

  const pages = stepPages();

  it('finds pages carrying a sheet at all', () => {
    // Without this the two assertions below would pass over an empty list, which is how a gate comes
    // to examine nothing and still look green (spec 005).
    expect(pages.length, 'no built page carries a printable sheet').toBeGreaterThan(0);
  });

  it('finds pages carrying BOTH a precaution and a sheet', () => {
    /*
     * The one that could silently examine nothing.
     *
     * Exactly one step in the course has both: the one that cuts a disc with a craft knife,
     * which is a blade hazard and also the step its outline is for. That is two built pages,
     * one per locale. If content ever changes so that no step has both, the assertion below
     * would pass over an empty list and look exactly like a real pass — spec 005's lesson,
     * and the reason `out/ NOT SCANNED` exists.
     *
     * So the coverage is asserted before the property is. If this fails, the next test
     * proves nothing, and somebody must look at why no step offers a sheet beside a warning.
     */
    const both = pages.filter(({ html }) => html.includes('precaution'));
    expect(
      both.length,
      'no built page carries a precaution and a sheet, so the next assertion examines nothing',
    ).toBeGreaterThan(0);
  });

  it('never places a sheet before a precaution on the same page', () => {
    const offenders: string[] = [];
    for (const { path, html } of pages) {
      const precaution = html.indexOf('precaution');
      if (precaution < 0) continue;
      const sheet = html.indexOf('print-sheet');
      if (sheet < precaution) offenders.push(path);
    }
    expect(
      offenders,
      'a sheet reached a learner before the warning about a blade',
    ).toEqual([]);
  });

  it('places the sheet before the instruction it belongs to', () => {
    const offenders: string[] = [];
    for (const { path, html } of pages) {
      const instruction = html.indexOf('instruction');
      if (instruction < 0) continue;
      const sheet = html.indexOf('print-sheet');
      if (sheet > instruction) offenders.push(path);
    }
    expect(offenders).toEqual([]);
  });
});

/**
 * That printing does not hide the thing being printed.
 *
 * **This test exists because a real browser found a blank page.** The first print rule hid every
 * direct child of `body` that was not `.print-root` — a class nothing ever carried — so it hid
 * `main`, and every sheet lives inside `main`. Every other gate was green: the stylesheet declared
 * `@page`, named no paper size, set the right margin, and released the drawing's width. None of
 * them asked whether the sheet would still be on the page.
 *
 * jsdom does no layout and no print media, so this cannot check a rendered page. What it can check
 * is that the rule is not written in a way that contradicts itself: whatever is hidden must be
 * expressed so that a sheet, its contents and its ancestors survive.
 */
describe('the print rule does not hide the sheet', () => {
  const css = builtCss();

  it('never hides an element merely for being a child of the body', () => {
    // The shape of the bug: `body > *:not(X)` where X is a class no ancestor carries. Any rule that
    // hides direct children of body by structure will hide `main` and everything in it.
    expect(css).not.toMatch(/body>\*:not\([^)]*\)\{[^}]*display:none/);
  });

  it('exempts a sheet, its contents and its ancestors from being hidden', () => {
    // `:has(.print-sheet)` is how "is an ancestor of a sheet" becomes expressible. Without it, no
    // selector that hides by descent can spare the wrapper the sheet sits in.
    const hidesInPrint = css.includes('display:none');
    expect(hidesInPrint, 'the print rule hides nothing at all').toBe(true);
    expect(css).toContain(':has(.print-sheet)');
    expect(css).toContain(':not(.print-sheet)');
  });

  it('keeps a sheet out of no-print territory on every built page', () => {
    // The other half, on the pages themselves: a sheet must never sit inside something marked
    // `data-print="omit"`, which is how the scale text is kept off the paper.
    const pages: string[] = [];
    const walk = (directory: string): void => {
      for (const entry of readdirSync(directory, { withFileTypes: true })) {
        const path = join(directory, entry.name);
        if (entry.isDirectory()) walk(path);
        else if (entry.name.endsWith('.html')) pages.push(path);
      }
    };
    walk(resolveServedDir());
    const offenders: string[] = [];
    for (const page of pages) {
      const html = readFileSync(page, 'utf8');
      for (const omitted of html.matchAll(/data-print="omit"[\s\S]{0,4000}?<\/div>/g)) {
        if (omitted[0].includes('print-sheet')) offenders.push(page);
      }
    }
    expect(offenders).toEqual([]);
  });
});

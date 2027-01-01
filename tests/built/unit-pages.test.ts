import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { content } from '../../src/app/content';
import { EN_MESSAGES } from '../../src/content/messages/en';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { LOCALE_CODES, type LocaleCode, localise } from '../../src/core/index';
import { resolveServedDir } from './built-output';

/**
 * The unit pages this specification adds. Spec 016, FR-014a to FR-014d.
 *
 * **Twelve pages, and the number is derived rather than written down.** Six units is what the
 * course declares today; a literal would have to be raised the day a seventh arrives, and spec 013
 * recorded six times that such a raise cannot be told apart from one that hides a page gone
 * missing.
 *
 * **The assertion that no lesson address moved lives in `built-pages.test.ts` and not here**, where
 * it has been since spec 004: that file walks `out/{locale}/lesson` and `out/{locale}.html` only,
 * so a page outside `lesson/` leaves its formula alone, and an UNCHANGED formula is what proves no
 * existing address moved. This file asserts the new pages exist; that one asserts the old ones did
 * not move. Putting both here would have made one test the only witness to both.
 */

const OUT = resolveServedDir();
const CATALOGUES: Record<LocaleCode, Record<string, string>> = {
  en: EN_MESSAGES,
  es: ES_MESSAGES,
};

const units = content.course.units;

function unitPage(locale: LocaleCode, unitId: string): string {
  const path = join(OUT, locale, 'unit', `${unitId}.html`);
  if (!existsSync(path)) throw new Error(`no unit page was emitted at ${path}`);
  return readFileSync(path, 'utf8');
}

describe('every unit has a page, in both languages', () => {
  it('emitted one page per unit per locale, naming any that is missing', () => {
    const missing: string[] = [];
    for (const locale of LOCALE_CODES) {
      for (const unit of units) {
        const path = join(OUT, locale, 'unit', `${unit.id}.html`);
        if (!existsSync(path)) missing.push(path);
      }
    }
    expect(missing, 'unit pages the build did not emit').toEqual([]);
    expect(units.length * LOCALE_CODES.length).toBe(units.length * 2);
  });

  it('carries the unit\u2019s own name, in that page\u2019s language', () => {
    for (const locale of LOCALE_CODES) {
      for (const unit of units) {
        expect(unitPage(locale, unit.id)).toContain(localise(unit.title, locale));
      }
    }
  });

  it('links to every lesson the unit holds, and to no lesson it does not', () => {
    for (const locale of LOCALE_CODES) {
      for (const unit of units) {
        const markup = unitPage(locale, unit.id);
        const linked = [...markup.matchAll(/href="\/(?:en|es)\/lesson\/([^"/]+)"/g)].map(
          (match) => match[1],
        );
        expect([...new Set(linked)].sort()).toEqual(
          unit.lessons.map((lesson) => lesson.id).sort(),
        );
      }
    }
  });

  /*
    FR-014b. The installed application has no browser back button, so a unit page with no way
    back strands a learner on it.

    SCOPED TO <main>, BECAUSE THE FIRST VERSION OF THIS ASSERTION COULD NOT FAIL. It searched
    the whole page for `href="/es"` and found it -- in the NAVIGATION BAR, whose first
    destination is the course. Contract C3's refusal 6 deleted the back link outright and the
    entire gate stayed green at 457 tests. The assertion was passing on a link it was not
    about, and `no-dead-ends.test.ts` passes for the same reason: the navigation is a way out.

    A learner was never going to be stranded, then. What was not held is the thing FR-014b
    actually asks for: a way back that is part of the page rather than part of the furniture,
    where a learner reading the unit's name will look for it.
  */
  it('carries a link back to the course INSIDE the page, naming any that does not', () => {
    const lacking: string[] = [];
    for (const locale of LOCALE_CODES) {
      for (const unit of units) {
        const markup = unitPage(locale, unit.id);
        const main = markup.slice(markup.indexOf('<main'), markup.indexOf('</main>'));
        if (!main.includes(`href="/${locale}"`)) {
          lacking.push(`${locale}/unit/${unit.id}.html`);
        }
      }
    }
    expect(lacking, 'unit pages whose own content offers no way back').toEqual([]);
  });

  it('reads as a place to start rather than as an empty result', () => {
    for (const locale of LOCALE_CODES) {
      const invitation = CATALOGUES[locale]['courseUnit.notBegunYet'];
      expect(invitation).toBeTruthy();
      for (const unit of units) {
        expect(unitPage(locale, unit.id)).toContain(invitation);
      }
    }
  });

  /*
    A figure a learner has not got renders as NOTHING, not as an empty shape (FR-008). This
    project has had to learn that four times: spec 009 put such a derivation into `src/app`,
    which runs before any learner exists, and shipped a flag false for everyone forever.

    SCOPED BY CSS-MODULE CLASS SUFFIX, BECAUSE THE FIRST VERSION OF THIS ASSERTION FAILED ON
    EVERY UNIT PAGE AND THE CODE WAS CORRECT. It searched the file for the catalogue's own word
    -- `Terminada` -- and found it, not in the markup but in the script payload, where it sits
    as `"finishedLabel":"Terminada"` because the component is HANDED that string as a prop. The
    payload is not markup, and nothing a learner can see carried the word. This is the third
    time here: spec 012 recorded the same shape when an after-mount assertion named all 131
    pages over `serviceWorker.register`, and spec 014 recorded it again. Next.js hashes the
    class name, so the suffix is what can be matched.
  */
  it('shows no progress figure in the pre-rendered markup', () => {
    const showing: string[] = [];
    for (const locale of LOCALE_CODES) {
      for (const unit of units) {
        const markup = unitPage(locale, unit.id);
        const body = markup.slice(markup.indexOf('<main'), markup.indexOf('</main>'));
        if (/class="[^"]*_finished\b/.test(body)) {
          showing.push(`${locale}/unit/${unit.id}.html`);
        }
      }
    }
    expect(showing, 'unit pages claiming a figure before any device answered').toEqual(
      [],
    );
  });
});

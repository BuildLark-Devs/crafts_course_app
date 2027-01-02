import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { content } from '../../src/app/content';
import { EN_MESSAGES } from '../../src/content/messages/en';
import { ES_MESSAGES } from '../../src/content/messages/es';
import {
  LOCALE_CODES,
  type LocaleCode,
  localise,
  otherLocale,
} from '../../src/core/index';
import { resolveServedDir } from './built-output';

/**
 * What the build actually emitted.
 *
 * SC-009 says no page shows one language and then replaces it with the other. That is a flash,
 * which is awkward to observe and easy to assert falsely: a fast machine passes what a slow one
 * fails. What causes the flash is text arriving after the first paint, and in a pre-rendered site
 * that is visible in the file. If the right words are already in the HTML, there is nothing left
 * for client code to replace (research D7).
 *
 * These tests need `npm run build` to have run, so they are excluded from the default test run and
 * have their own gate, `npm run check:built`. They fail rather than skip when the output is
 * missing, because a test that quietly does nothing is worse than no test.
 */

const OUT = resolveServedDir();
const CATALOGUES = { en: EN_MESSAGES, es: ES_MESSAGES } as const;

/**
 * What a learner reads.
 *
 * Scripts carry serialised props and framework identifiers, not prose. The document title carries
 * the application's own name, which is deliberately the same in both languages: it is not interface
 * text that was forgotten in translation, and it cannot be, because there is nothing to translate it
 * from. Spec 009 found this the hard way — adding an English label whose whole value is the word
 * "Craft" made this test report the title "Crafts Course App" as English leaking into the Spanish
 * page. The right answer is not to reword the label until the substring stops matching, which would
 * let the application's name dictate the interface's vocabulary; it is to stop scanning a string
 * that is the same in both languages by design.
 *
 * This is the third class of false positive recorded here, after serialised prop names. Each was
 * found by the test firing on something real and harmless, and each narrowing is written down rather
 * than silently applied, because every one of them is also a place this test now cannot look.
 */
function withoutScripts(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<title>[\s\S]*?<\/title>/g, '');
}

function pageFor(locale: LocaleCode): string {
  const path = join(OUT, `${locale}.html`);
  expect(
    existsSync(path),
    `${path} is missing. Run "npm run build" first, or use "npm run check:built".`,
  ).toBe(true);
  return readFileSync(path, 'utf8');
}

describe('every page exists in both languages', () => {
  it('builds the same number of pages under each locale', () => {
    expect(existsSync(OUT), `${OUT} is missing. Run "npm run build" first.`).toBe(true);

    // Today each locale has one page. The point of counting rather than naming is that the day a
    // second page arrives, a locale that did not get it fails here.
    const counts = LOCALE_CODES.map((locale) => {
      const nested = join(OUT, locale);
      const flat = join(OUT, `${locale}.html`);
      const pages = existsSync(nested)
        ? readdirSync(nested).filter((entry) => entry.endsWith('.html')).length
        : 0;
      return pages + (existsSync(flat) ? 1 : 0);
    });

    expect(new Set(counts).size, `pages per locale: ${counts.join(' and ')}`).toBe(1);
    expect(counts[0]).toBeGreaterThan(0);
  });
});

describe('each page declares the language of its own text', () => {
  it.each(LOCALE_CODES)('%s declares that language', (locale) => {
    expect(pageFor(locale)).toContain(`<html lang="${locale}"`);
  });
});

describe('each page already carries its own language and not the other', () => {
  it.each(LOCALE_CODES)('%s carries its own words', (locale) => {
    const html = pageFor(locale);
    expect(html).toContain(localise(content.course.title, locale));
    expect(html).toContain(CATALOGUES[locale]['course.unitsHeading']);
  });

  it.each(LOCALE_CODES)('%s carries none of the other language', (locale) => {
    const html = pageFor(locale);
    const markup = withoutScripts(html);
    const other = otherLocale(locale);
    const ownValues: readonly string[] = Object.values(CATALOGUES[locale]);

    for (const value of Object.values(CATALOGUES[other])) {
      // A value identical in both languages proves nothing either way.
      if (ownValues.includes(value)) continue;

      // A sentence is checked against the whole file, scripts included: if the other language's
      // prose is shipped at all, client code could swap it in, which is the flash SC-009 forbids.
      //
      // A single word is checked against the markup only. "Language" is a value in the English
      // catalogue and also a substring of a prop name this page passes to a client component,
      // which Next.js serialises into the page data. Matching it against serialised props reports
      // the framework's own identifiers as leaked interface text, which is what the first run of
      // this test did. What a learner reads is the markup.
      const haystack = value.includes(' ') ? html : markup;
      expect(
        haystack,
        `"${value}" from "${other}" is in the built "${locale}" page`,
      ).not.toContain(value);
    }
  });
});

describe('the address that states no locale carries no course text', () => {
  it('offers the choice and nothing of the course', () => {
    const html = readFileSync(join(OUT, 'index.html'), 'utf8');

    for (const locale of LOCALE_CODES) {
      expect(html, `the entry page should offer "${locale}"`).toContain(
        CATALOGUES[locale]['root.chooseLanguage'],
      );
      expect(
        html,
        `the entry page must not show the course title in "${locale}" before it has decided`,
      ).not.toContain(localise(content.course.title, locale));
      expect(html).not.toContain(localise(content.course.description, locale));
    }
  });
});

/**
 * How many pages there should be.
 *
 * SC-010 states it as a formula so the build can be checked against it rather than eyeballed:
 * 2 × (1 + 2 × lessons + steps), being both locales times the course page, one materials page and
 * one checkpoint page per lesson, and one page per step. Added by spec 004 (T063, T064).
 *
 * **The second `lessons` term is spec 010's**, which made `Lesson.checkpoint` required and gave
 * every lesson a checkpoint page. The formula is deliberately still a formula and not a number: a
 * count written as 108 would have been "corrected" to 120 by whoever next hit this, with nothing
 * saying which pages the extra twelve were. Spec 004's own assertion below — which pages, not how
 * many — is untouched, and the assertion that no checkpoint lives inside a step segment is in
 * `tests/built/checkpoint-pages.test.ts`.
 */
describe('the build emitted a page for everything and nothing more', () => {
  const lessons = content.course.units.flatMap((unit) => unit.lessons);
  const steps = lessons.reduce((total, lesson) => total + lesson.steps.length, 0);

  it('emitted 2 × (1 + 2 × lessons + steps) localised pages', () => {
    const expected = 2 * (1 + 2 * lessons.length + steps);
    const found: string[] = [];
    for (const locale of LOCALE_CODES) {
      const walk = (directory: string): void => {
        for (const entry of readdirSync(directory, { withFileTypes: true })) {
          const path = join(directory, entry.name);
          if (entry.isDirectory()) walk(path);
          else if (entry.name.endsWith('.html')) found.push(path);
        }
      };
      // The locale's own page is a sibling file, not a directory, so it is counted separately.
      found.push(join(OUT, `${locale}.html`));
      walk(join(OUT, locale, 'lesson'));
    }
    expect(found, `pages found:\n${found.join('\n')}`).toHaveLength(expected);
  });

  it('emitted each lesson’s materials page and each of its steps, in both locales', () => {
    // The count above could be satisfied by the wrong pages; this says which pages.
    for (const locale of LOCALE_CODES) {
      for (const lesson of lessons) {
        expect(existsSync(join(OUT, locale, 'lesson', `${lesson.id}.html`))).toBe(true);
        for (const step of lesson.steps) {
          expect(
            existsSync(
              join(OUT, locale, 'lesson', lesson.id, 'step', `${step.position}.html`),
            ),
          ).toBe(true);
        }
      }
    }
  });
});

describe('every asset the content references', () => {
  /**
   * The last link in the chain.
   *
   * The validator proves content names only declared assets; this proves a declared asset is in the
   * built output at the path the manifest states. Between them, a reference a learner cannot resolve
   * cannot reach a learner. Neither check alone establishes that: the manifest could declare a path
   * the export does not produce, which is exactly what this catches.
   */
  for (const entry of content.assets) {
    it(`${entry.id} is in the built output at ${entry.file}`, () => {
      const served = join(OUT, entry.file);
      expect(existsSync(served), `${served} is not in the build`).toBe(true);
      expect(readFileSync(served).byteLength).toBe(entry.bytes);
    });
  }
});

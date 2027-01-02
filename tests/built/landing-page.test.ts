/**
 * The landing page is the only page a stranger sees, and principle VI's anti-urgency clause stops
 * being theoretical on it. Spec 017, FR-008 to FR-018.
 *
 * What these CAN establish: that both halves exist in their own language, that the page carries
 * what a buyer must be told before paying, that no figure on it came from a string, and that none
 * of the six shapes principle VI forbids is present. What they CANNOT: whether the prose is
 * persuasive, whether a buyer will pay having seen no lesson (honest row 11), or whether the two
 * halves say the same thing — that is prose in two languages and no gate here reads either.
 */

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { EN_MESSAGES } from '../../src/content/messages/en';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { content } from '../../src/app/content';
import { LOCALE_CODES } from '../../src/core/index';
import { resolveServedDir } from './built-output';

const OUT = resolveServedDir();
const CATALOGUES = { en: EN_MESSAGES, es: ES_MESSAGES } as const;

function landing(locale: string): string {
  const path = join(OUT, locale, 'welcome.html');
  expect(existsSync(path), `${path} is not in the build`).toBe(true);
  return readFileSync(path, 'utf8');
}

/** Only what a learner can see. A string handed to a client component is in the script payload. */
function visible(html: string): string {
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  expect(main.length, 'the landing page has no <main>').toBeGreaterThan(0);
  return main;
}

describe('the page exists in both languages and neither is the other', () => {
  it.each(LOCALE_CODES)('is built for %s', (locale) => {
    expect(visible(landing(locale)).length).toBeGreaterThan(0);
  });

  it('says different words in each, which is what "not a translation" looks like from here', () => {
    // This cannot tell a written-for-this-reader half from a machine translation. What it refuses
    // is the one state that needs no judgement: the same bytes under two locales.
    expect(visible(landing('en'))).not.toBe(visible(landing('es')));
  });
});

describe('what a buyer must be told before paying · FR-010 to FR-012b, FR-045e, FR-077', () => {
  const REQUIRED = [
    'welcome.price',
    'welcome.buys',
    'welcome.notBuys',
    'welcome.withdrawal',
    'welcome.oneSession',
    'welcome.sharingLimit',
    'welcome.addressHolds',
    'welcome.removal',
  ] as const;

  it.each(LOCALE_CODES)('carries every one of them in %s', (locale) => {
    const seen = visible(landing(locale));
    for (const key of REQUIRED) {
      const sentence = CATALOGUES[locale][key];
      // The first forty characters, because the built markup escapes entities and wraps.
      const opening = sentence
        .slice(0, 40)
        .replace(/&/g, '&amp;')
        .replace(/'/g, '&#x27;');
      expect(seen, `${locale} landing page is missing ${key}`).toContain(opening);
    }
  });

  it.each(LOCALE_CODES)('says in %s that a record of the purchase is kept', (locale) => {
    // FR-045e. Keeping something after a person asked to be forgotten is exactly what must be said
    // plainly rather than buried, so the sentence that says it is asserted by itself.
    expect(visible(landing(locale))).toContain(
      CATALOGUES[locale]['welcome.removal'].slice(0, 40).replace(/'/g, '&#x27;'),
    );
  });
});

describe('NO FIGURE CAME FROM A STRING, except the price', () => {
  const lessons = content.course.units.flatMap((unit) => unit.lessons);

  it.each(LOCALE_CODES)('counts the lessons from the content in %s', (locale) => {
    // The guard that makes this non-vacuous: the figure must actually be on the page. A derivation
    // that rendered nothing would satisfy "no stale figure" by showing no figure.
    expect(visible(landing(locale))).toContain(String(lessons.length));
    expect(visible(landing(locale))).toContain(
      String(content.catalogue.decorations.length),
    );
  });

  it('writes no count into either catalogue', () => {
    // Every welcome.* string except the price is free of digits, so none can go stale when a
    // lesson is added. check-claims.mjs counts a digit in learner-facing text as a claim about the
    // world and cannot see these catalogues at all; this is what stands in for it.
    for (const locale of LOCALE_CODES) {
      for (const [key, value] of Object.entries(CATALOGUES[locale])) {
        if (!key.startsWith('welcome.')) continue;
        if (key === 'welcome.price') continue;
        // `{count}` is the plural layer's own placeholder, filled from the content.
        const withoutTemplate = value.replace(/\{count\}/g, '');
        //
        // A DIGIT AFTER A LETTER IS PART OF A NAME, NOT A COUNT. The first version of this
        // refused any digit and caught `A4`, which is a paper size — the NINTH time in this
        // project that a check could not tell an ordinary name from the thing it is looking
        // for. What a count looks like is a digit standing on its own.
        expect(
          withoutTemplate,
          `${locale} ${key} writes a figure into a string`,
        ).not.toMatch(/(^|[^A-Za-z])\d/);
      }
    }
  });
});

describe('none of the six shapes principle VI forbids · FR-013 to FR-016', () => {
  const FORBIDDEN = [
    { pattern: /countdown|cuenta\s+atr/i, what: 'a countdown' },
    { pattern: /<time\b[^>]*datetime/i, what: 'a machine-readable deadline' },
    {
      pattern: /only\s+\d+\s+left|quedan\s+s[oó]lo|plazas?\s+limitad/i,
      what: 'invented scarcity',
    },
    {
      pattern: /<del\b|text-decoration:\s*line-through|<s>/i,
      what: 'a struck-through price',
    },
    {
      pattern: /★|⭐|\b\d+(\.\d)?\s*\/\s*5\b|reviews?\b|rese[ñn]as?\b/i,
      what: 'a review count',
    },
    {
      pattern: /gana\s+dinero|earn\s+money|income|ingresos\s+extra/i,
      what: 'a promise of income',
    },
  ] as const;

  it.each(LOCALE_CODES)('carries none of them in %s', (locale) => {
    const seen = visible(landing(locale));
    for (const { pattern, what } of FORBIDDEN) {
      expect(pattern.test(seen), `the ${locale} landing page shows ${what}`).toBe(false);
    }
  });

  it.each(LOCALE_CODES)('names no testimonial and no buyer in %s', (locale) => {
    // An unverifiable testimonial is the cheapest thing to add to a sales page and the one this
    // course can never have, because nobody has bought it.
    expect(/testimoni|"[^"]{40,}"\s*—|blockquote/i.test(visible(landing(locale)))).toBe(
      false,
    );
  });
});

describe('it leads nowhere it cannot go · FR-013b', () => {
  it.each(LOCALE_CODES)('carries no site navigation in %s', (locale) => {
    // All four hub destinations are behind the gate. A signed-out learner meeting four controls
    // that refuse them is the dead-destination defect spec 014 and spec 016 both refused.
    //
    // IT LOOKS FOR A `<nav`, NOT FOR `aria-label`. The first version refused `aria-label` and
    // failed on this page's own six sections, because `aria-labelledby` CONTAINS IT as a
    // substring. A landmark is what a navigation is; an attribute is not.
    expect(visible(landing(locale)), 'the landing page carries a navigation').not.toMatch(
      /<nav\b/,
    );
  });

  it.each(LOCALE_CODES)('links no lesson and no design page in %s', (locale) => {
    const seen = visible(landing(locale));
    expect(seen, 'the landing page links a gated lesson').not.toMatch(
      /href="\/[a-z]{2}\/lesson\//,
    );
    expect(seen, 'the landing page links the gated library').not.toMatch(
      /href="\/[a-z]{2}\/designs/,
    );
  });

  it.each(LOCALE_CODES)(
    'shows pictures the course owns, with alternative text, in %s',
    (locale) => {
      const images = [...visible(landing(locale)).matchAll(/<img\b[^>]*>/g)].map(
        (m) => m[0],
      );
      expect(
        images.length,
        'the landing page shows no work the course produces',
      ).toBeGreaterThan(0);
      for (const image of images) {
        expect(image, 'a landing-page picture has no alternative text').toMatch(
          /\balt="[^"]+"/,
        );
        expect(image, 'a landing-page picture is not an asset this course ships').toMatch(
          /src="\/assets\//,
        );
      }
    },
  );
});

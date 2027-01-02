import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { catalogue } from '../../src/content/index';
import { EN_MESSAGES } from '../../src/content/messages/en';
import { ES_MESSAGES } from '../../src/content/messages/es';
import type { LocaleCode } from '../../src/core/index';
import { LOCALE_CODES } from '../../src/core/index';
import { resolveServedDir } from './built-output';

const OUT = join(process.cwd(), resolveServedDir());
const CATALOGUES = { en: EN_MESSAGES, es: ES_MESSAGES } as const;

function designsPage(locale: LocaleCode): string {
  const path = join(OUT, locale, 'designs.html');
  expect(
    existsSync(path),
    `${path} is missing. Run "npm run build" first, or use "npm run check:built".`,
  ).toBe(true);
  return readFileSync(path, 'utf8');
}

function markup(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<title>[\s\S]*?<\/title>/g, '');
}

describe('the library is built in both languages', () => {
  it.each(LOCALE_CODES)('%s has a designs page carrying its own words', (locale) => {
    expect(markup(designsPage(locale))).toContain(CATALOGUES[locale]['designs.title']);
  });

  it.each(LOCALE_CODES)('%s has a page per occasion some design declares', (locale) => {
    // birthday and wedding are both referenced today. The occasion nothing references is the case
    // that cannot be tested here at all — see tests/unit/design-occasions.test.ts, which uses a
    // fixture precisely because the real content cannot exhibit it (research D4).
    for (const occasion of ['birthday', 'wedding']) {
      expect(
        existsSync(join(OUT, locale, 'designs', 'occasion', `${occasion}.html`)),
      ).toBe(true);
    }
  });

  /**
   * **Neither language's prose reaches the other's library page.**
   *
   * The spec 003 test that checks this covers `out/<locale>.html` and nothing else, so until this
   * existed the library's own pages — which carry twelve new strings — were scanned by nothing.
   * Found while confirming that a narrowing of that test had not disabled it.
   */
  it.each(LOCALE_CODES)('%s carries none of the other language', (locale) => {
    const html = designsPage(locale);
    const own: readonly string[] = Object.values(CATALOGUES[locale]);
    const other = locale === 'en' ? 'es' : 'en';

    for (const value of Object.values(CATALOGUES[other])) {
      if (own.includes(value)) continue;
      const haystack = value.includes(' ') ? html : markup(html);
      expect(
        haystack,
        `"${value}" from "${other}" is on the built "${locale}" library`,
      ).not.toContain(value);
    }
  });
});

describe('a learner with no scripts gets the whole library and no dead control', () => {
  /**
   * **This is the load-bearing half of FR-017 and the reason the controls render after mount.**
   *
   * Filtering is client-side work over data already on the page, because this course navigates with
   * plain anchors and a filter as an address would mean a pre-rendered page per combination. So with
   * scripts off the filter state can never change — and a control a learner can click that does
   * nothing is worse than no control at all.
   *
   * A `<select>` in the built bytes is a control a learner without scripts can click. Its absence
   * here is the whole guarantee. T066 confirmed this fails when the controls are rendered the
   * ordinary way, which is the only way to know the assertion is load-bearing rather than decorative.
   */
  it.each(LOCALE_CODES)('%s ships no filter control in its markup', (locale) => {
    const visible = markup(designsPage(locale));
    expect(visible).not.toContain('<select');
    expect(visible).not.toContain(CATALOGUES[locale]['designs.filterCraft']);
    expect(visible).not.toContain(CATALOGUES[locale]['designs.clearFilters']);
  });

  it.each(LOCALE_CODES)('%s claims nothing about what the learner has made', (locale) => {
    /*
     * The built page is made before any learner exists, so a mark in its markup could only be a
     * guess. This is also the evidence for the deviation from research D8 recorded in the plan:
     * deriving the mark in `src/app` put the label six times into the script payload and never once
     * into the markup, because there is no storage to read at build time.
     */
    expect(markup(designsPage(locale))).not.toContain(CATALOGUES[locale]['designs.made']);
  });

  it.each(LOCALE_CODES)('%s ships every design, unnarrowed', (locale) => {
    // The coverage guard before the property: a page with no designs would satisfy "no dead control"
    // perfectly and would also be useless. The figure is what the catalogue declares, derived rather
    // than written out: it was 6 and spec 013 made it 45.
    const visible = markup(designsPage(locale));
    const pictures = visible.match(/-design\.webp/g) ?? [];
    expect(
      new Set(pictures).size,
      'the built library shows fewer designs than exist',
    ).toBe(1);
    expect((visible.match(/<img/g) ?? []).length).toBe(catalogue.decorations.length);
  });
});

/**
 * The six occasion pages are still reachable. Spec 016, FR-026.
 *
 * **ADDED BECAUSE A REFUSAL DID NOT FAIL.** Contract C2's refusal 5 turned an occasion link into
 * a `<button>` -- which builds the six occasion pages and then links to none of them -- and the
 * entire gate stayed green at 455 tests. Nothing in this repository refused it.
 *
 * That is the fourth time a guarantee this project believed it had was held by nothing: spec 014
 * found two in one refusal (a second direct reader of `localStorage`, and a storage key
 * `STORAGE_KEYS` never declared), and spec 015 found that nothing refused push.
 *
 * Why nothing caught it is worth knowing rather than guessing. `site-navigation.test.ts` has a
 * dead-destination assertion, but spec 014 deliberately narrowed it to the navigation's own
 * markup after its first version swept up spec 008's template downloads -- a whole page being the
 * wrong unit for a question about one component. So it never looked here. And the assertions
 * above this one ask what must be ABSENT from the markup, never what must be present.
 *
 * Shaped as *every occasion that has a page is linked*, not as a count: a literal six would have
 * to be raised the day a seventh occasion gets designs, and spec 013 recorded six times that such
 * a raise cannot be told apart from one that hides a link gone missing.
 */
describe('the designs page leads to every occasion that has a page', () => {
  it.each(LOCALE_CODES)('%s links each occasion page as a real link', (locale) => {
    const markup = designsPage(locale);
    const built = catalogue.occasions
      .map((occasion) => occasion.id)
      .filter((id) => existsSync(join(OUT, locale, 'designs', 'occasion', `${id}.html`)));

    expect(
      built.length,
      'occasion pages the build emitted for this locale',
    ).toBeGreaterThan(0);

    const unlinked = built.filter(
      (id) => !markup.includes(`href="/${locale}/designs/occasion/${id}"`),
    );
    expect(unlinked, 'occasion pages that were built and that nothing links to').toEqual(
      [],
    );
  });
});

/**
 * Every chip beside the occasions leads somewhere. Spec 016, FR-026a and FR-045.
 *
 * **ADDED BECAUSE A REFUSAL DID NOT FAIL, AND THIS IS THE SECOND ONE IN THIS SPECIFICATION.**
 * Contract C2's refusal 4 put an *all* chip in the occasion row -- a control that ships in the
 * markup and leads nowhere, which the approved mockup draws and which FR-026a refuses -- and the
 * gate stayed green at 457 tests.
 *
 * Nothing looked. `site-navigation.test.ts` has a dead-destination assertion, but spec 014
 * narrowed it to the navigation's own markup after its first version swept up spec 008's template
 * downloads. The assertion above asks that every built occasion page IS linked; it cannot see a
 * chip that is not a link at all.
 *
 * Only the occasion row reaches the built markup, because the craft and difficulty chips render
 * after mount, so matching `chip-row` in the built bytes matches exactly the row this is about.
 * If that ever stops being true, the first expectation fails rather than this passing vacuously.
 */
describe('no chip beside the occasions leads nowhere', () => {
  it.each(LOCALE_CODES)('%s ships only real links in its chip row', (locale) => {
    const markup = designsPage(locale);
    const rows = [
      ...markup.matchAll(/<ul[^>]*class="[^"]*chip-row[^"]*"[\s\S]*?<\/ul>/g),
    ].map((match) => match[0]);
    expect(
      rows,
      'chip rows in the built markup: only the occasions ship one',
    ).toHaveLength(1);

    const row = rows[0] ?? '';
    const chips = [...row.matchAll(/<(a|button|span)\b[^>]*class="[^"]*\bchip\b/g)].map(
      (match) => match[1],
    );
    expect(chips.length, 'chips in the occasion row').toBeGreaterThan(0);
    expect(
      chips.filter((tag) => tag !== 'a'),
      'chips in the occasion row that are not links, so they lead nowhere',
    ).toEqual([]);
  });
});

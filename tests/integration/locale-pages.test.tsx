import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LocalisedLayout from '../../src/app/(localised)/[locale]/layout';
import LocalisedHomePage from '../../src/app/(localised)/[locale]/page';
import { content } from '../../src/app/content';
import { EN_MESSAGES } from '../../src/content/messages/en';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { type LocaleCode, localise, otherLocale } from '../../src/core/index';

/**
 * What a learner reading one language actually sees.
 *
 * This replaces the spec 001 placeholder-page test, which asserted against a page that no longer
 * exists: every page now states its locale in its address.
 */

const CATALOGUES = { en: EN_MESSAGES, es: ES_MESSAGES } as const;

async function renderAt(locale: LocaleCode): Promise<string> {
  const element = await LocalisedHomePage({ params: Promise.resolve({ locale }) });
  const { container } = render(element);
  return container.textContent ?? '';
}

describe('a page shows one language throughout', () => {
  it.each(['en', 'es'] as const)('renders the course in %s', async (locale) => {
    await renderAt(locale);
    expect(
      screen.getByRole('heading', {
        name: localise(content.course.title, locale),
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: CATALOGUES[locale]['course.lessonsHeading'],
        level: 2,
      }),
    ).toBeInTheDocument();
  });

  it.each(['en', 'es'] as const)(
    'shows no string from the other locale on the %s page',
    async (locale) => {
      const text = await renderAt(locale);
      const other = otherLocale(locale);

      // Interface strings from the other catalogue, and course text from the other half. A page
      // that showed either would be the patchwork user story 1 exists to prevent.
      const ownValues: readonly string[] = Object.values(CATALOGUES[locale]);
      const foreign: readonly string[] = [
        ...Object.values(CATALOGUES[other]),
        localise(content.course.title, other),
        localise(content.course.description, other),
      ];

      for (const value of foreign) {
        // A value identical in both languages is not evidence of a leak, so skip those.
        const sameInBoth =
          ownValues.includes(value) || localise(content.course.title, locale) === value;
        if (sameInBoth) continue;
        expect(
          text,
          `found "${value}" from "${other}" on the "${locale}" page`,
        ).not.toContain(value);
      }
    },
  );
});

describe('the document language matches the text on the page', () => {
  it.each([
    ['en', 'en'],
    ['es', 'es'],
  ] as const)('declares lang="%s" for the %s segment', async (locale, expected) => {
    const tree = (await LocalisedLayout({
      children: null,
      params: Promise.resolve({ locale }),
    })) as { readonly props: { readonly lang: string } };
    expect(tree.props.lang).toBe(expected);
  });

  it('refuses a segment that is not one of the two locales', async () => {
    // dynamicParams is false so this cannot be requested, and the guard says so rather than
    // rendering a page in no language at all.
    await expect(
      LocalisedLayout({ children: null, params: Promise.resolve({ locale: 'fr' }) }),
    ).rejects.toThrow('fr');
  });
});

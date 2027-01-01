import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { pathInOtherLocale } from '../../src/app/(localised)/[locale]/switcher';
import {
  LanguageSwitcher,
  readStoredLocale,
  resolveEntryLocale,
} from '../../src/ui/index';

/**
 * Switching keeps your place, the choice survives, and the address always wins.
 */

describe('switching lands on the same place in the other language', () => {
  it.each([
    ['/en', 'es', '/es'],
    ['/es', 'en', '/en'],
    ['/en/getting-started/fondant-disc', 'es', '/es/getting-started/fondant-disc'],
    ['/es/getting-started/fondant-disc', 'en', '/en/getting-started/fondant-disc'],
  ] as const)('%s in %s becomes %s', (pathname, other, expected) => {
    // Back to the home page would be the easy implementation and the wrong one: a learner
    // part-way through the course would lose their place for changing language (FR-013).
    expect(pathInOtherLocale(pathname, other)).toBe(expected);
  });
});

describe('the switcher stores the choice and decides nothing', () => {
  beforeEach(() => {
    globalThis.localStorage.clear();
  });

  it('stores the chosen language when the learner uses it', () => {
    render(
      <LanguageSwitcher
        current="es"
        currentName="Español"
        other="en"
        otherName="English"
        otherDocumentLanguage="en"
        otherHref="/en"
        label="Cambiar de idioma"
      />,
    );

    // fireEvent rather than user-event: adding a package for one click is not a reason to add a
    // package, and this spec adds none.
    fireEvent.click(screen.getByRole('link', { name: 'English' }));
    expect(readStoredLocale()).toBe('en');
  });

  it('names the other language in that language, and marks it as that language', () => {
    render(
      <LanguageSwitcher
        current="es"
        currentName="Español"
        other="en"
        otherName="English"
        otherDocumentLanguage="en"
        otherHref="/en"
        label="Cambiar de idioma"
      />,
    );

    const link = screen.getByRole('link', { name: 'English' });
    // A screen reader should pronounce "English" as English even on a page declared Spanish.
    expect(link).toHaveAttribute('lang', 'en');
    expect(link).toHaveAttribute('href', '/en');
  });
});

describe('a stored choice never overrides an address that states a locale', () => {
  beforeEach(() => {
    globalThis.localStorage.clear();
  });

  it('is consulted only where no locale is stated', () => {
    // The stored choice is an input to the entry address and to nothing else. Every other page
    // takes its locale from its own address, which is why a shared link opens what it shows.
    globalThis.localStorage.setItem('crafts-course.locale', 'en');
    expect(resolveEntryLocale(readStoredLocale(), ['es-CO', 'es'])).toBe('en');
  });

  it('falls to the browser preference when nothing is stored', () => {
    expect(resolveEntryLocale(undefined, ['es-CO', 'es'])).toBe('es');
    expect(resolveEntryLocale(undefined, ['en-GB'])).toBe('en');
  });

  it('falls to the default when the browser prefers neither language', () => {
    expect(resolveEntryLocale(undefined, ['fr-FR', 'de'])).toBe('es');
  });
});

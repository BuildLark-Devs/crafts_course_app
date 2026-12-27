'use client';

import type { ReactElement } from 'react';
import type { LocaleCode } from '../core/index';
import { storeLocale } from './locale-choice';

/**
 * The language switcher.
 *
 * It is given the current locale, the other one, its name, where it leads and the words for the
 * control. It decides nothing: not which locales exist, not which language the page is in, and not
 * where the other language's copy of this page lives (contract C4).
 *
 * It is a real link, so it works before anything runs and can be opened in a new tab. Storing the
 * choice happens on the way out; a learner whose browser refuses storage still changes language,
 * because the address is what carries the locale (FR-012, FR-015).
 *
 * `src/ui` may not import `src/content`, so the words arrive as props already resolved from one
 * catalogue. This component never sees a catalogue at all.
 */
export interface LanguageSwitcherProps {
  readonly current: LocaleCode;
  readonly other: LocaleCode;
  /** The other language's name, in that language: a reader looking for it recognises it. */
  readonly otherName: string;
  readonly otherDocumentLanguage: string;
  readonly otherHref: string;
  /** A whole phrase from the current locale's catalogue, never assembled here. */
  readonly label: string;
}

export function LanguageSwitcher({
  current,
  other,
  otherName,
  otherDocumentLanguage,
  otherHref,
  label,
}: LanguageSwitcherProps): ReactElement {
  return (
    <nav aria-label={label} data-current-locale={current}>
      <a
        href={otherHref}
        hrefLang={otherDocumentLanguage}
        lang={otherDocumentLanguage}
        onClick={() => {
          storeLocale(other);
        }}
      >
        {otherName}
      </a>
    </nav>
  );
}

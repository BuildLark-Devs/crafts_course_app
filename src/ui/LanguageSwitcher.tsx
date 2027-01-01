'use client';

import type { ReactElement } from 'react';
import type { LocaleCode } from '../core/index';
import { storeLocale } from './locale-choice';
import styles from './player.module.css';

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
import styles from './player.module.css';
 * catalogue. This component never sees a catalogue at all.
 */
/*
  The shared touch class was added by spec 004. FR-004's minimum is about every control a learner
  taps with fondant on their fingers, and this one is on every page of the player: at 375 pixels it
  measured 53 by 22, which the manual check in quickstart §7 found on its first run. No gate had
  caught it, because the touch-target test rendered only the player's own navigation. It now renders
  this too.
*/
export interface LanguageSwitcherProps {
  readonly current: LocaleCode;
  readonly other: LocaleCode;
  /** The other language's name, in that language: a reader looking for it recognises it. */
  /** This page’s own language, named in itself. Spec 016, FR-036. */
  readonly currentName: string;
  readonly otherName: string;
  readonly otherDocumentLanguage: string;
  readonly otherHref: string;
  /** A whole phrase from the current locale's catalogue, never assembled here. */
  readonly label: string;
}

export function LanguageSwitcher({
  current,
  currentName,
  other,
  otherName,
  otherDocumentLanguage,
  otherHref,
  label,
}: LanguageSwitcherProps): ReactElement {
  return (
    /*
      Spec 016, FR-036: BOTH languages are shown and the current one is marked, where this used
      to offer only the other one as a bare link. A learner who does not read the language they
      landed in could not tell that `English` was a control rather than a word on the page.

      The current one is a <span> and not a disabled link: a control that is present and does
      nothing is the defect this project refuses most often, and a link to the page you are
      already on is exactly that. `aria-current` and the weight carry which one is live, so it
      is never colour alone.
    */
    <nav aria-label={label} className={styles.pill} data-current-locale={current}>
      <span aria-current="true" className={styles.here} lang={current}>
        {currentName}
      </span>
      <span aria-hidden="true" className={styles.divider}>
        {'\u00b7'}
      </span>
      <a
        className={styles.control}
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

'use client';

import { useEffect } from 'react';
import { catalogueFor } from '../../content/messages/index';
import { createMessages, LOCALES } from '../../core/index';
import { readStoredLocale, resolveEntryLocale } from '../../ui/index';

/**
 * The one address that states no locale.
 *
 * This is the only place where FR-016 and FR-017 could have collided: a first-time visitor is to be
 * given the language their browser prefers, there is no server to ask, and no learner may see text
 * in one language replaced by the other. The resolution is that this page carries **no course text
 * at all**. There is nothing here to show in the wrong language while it decides, so the decision
 * cannot be visible as a flash.
 *
 * What it does show is the choice itself, in both languages at once, each marked with its own
 * `lang`. That is not a half-translated page: a language-selection prompt belongs in every language
 * it offers, and a screen reader should pronounce "English" as English.
 *
 * The links are the page for anyone without scripting, and they are real links rather than
 * buttons, so they work before anything runs (T034).
 */
export default function EntryPage() {
  useEffect(() => {
    const locale = resolveEntryLocale(readStoredLocale(), navigator.languages);
    window.location.replace(`/${locale}/`);
  }, []);

  return (
    <main id="main-content">
      {LOCALES.map((locale) => {
        const messages = createMessages(locale.code, catalogueFor(locale.code));
        return (
          <p key={locale.code} lang={locale.documentLanguage}>
            <a href={`/${locale.code}/`}>{locale.name}</a>
            {/* The prompt is a whole sentence from this locale's own catalogue, never assembled. */}
            <span>{messages.t('root.chooseLanguage')}</span>
          </p>
        );
      })}
    </main>
  );
}

'use client';

import { useEffect } from 'react';
import { readStoredLocale, resolveEntryLocale } from './locale-choice';

/**
 * Sends a returning learner to the language they last read. Renders NOTHING.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * IT EXISTS BECAUSE THE ENTRY PAGE SHIPPED BOTH CATALOGUES TO EVERY BROWSER.
 *
 * `src/app/(entry)/page.tsx` was a `'use client'` component that called `catalogueFor` for BOTH
 * locales, to render two links and two short sentences. That pulled both complete message
 * catalogues into the shared client bundle — **202 keys twice, about 30 KB** — and it had been
 * there since the i18n layer was built.
 *
 * Spec 012 went looking for a reduction, measured the spread across the application at 8 KB and
 * concluded that "the only way to make that number fall would be to change what is measured".
 * **It did not notice that a catalogue was in there**, because the chunk it examined was searched
 * for a storage key and not for a sentence. Spec 017 found it by grepping a chunk for a line of the
 * landing page's own prose and finding a spec 014 string beside it.
 *
 * The rule this restores is one this project has written down four times, in specs 004, 009, 010
 * and 011: **a client component takes plain values only.** The links, the language names and the
 * prompts are resolved on the server now; the only thing left that genuinely needs a browser is
 * reading what the learner last chose, and that is this.
 *
 * It renders `null` rather than a fragment, because there is nothing to render and a wrapper would
 * be a thing somebody later styles.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */
export function EntryRedirect(): null {
  useEffect(() => {
    const locale = resolveEntryLocale(readStoredLocale(), navigator.languages);
    window.location.replace(`/${locale}/`);
  }, []);

  return null;
}

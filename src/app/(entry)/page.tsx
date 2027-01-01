import type { ReactElement } from 'react';
import { catalogueFor } from '../../content/messages/index';
import { createMessages, LOCALES } from '../../core/index';
import { EntryRedirect } from '../../ui/index';

/**
 * The entry address: it asks which language, and declares none itself.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * IT IS A SERVER COMPONENT AGAIN, AND THAT IS WORTH ABOUT 30 KB OF EVERY PAGE'S JAVASCRIPT.
 *
 * It used to be `'use client'` and call `catalogueFor` for BOTH locales, which put both complete
 * catalogues — 202 keys twice — into the shared client bundle, to render two links and two short
 * sentences. `src/ui/EntryRedirect.tsx` records how that was found and why it had survived a
 * performance investigation.
 *
 * The links are the page for anyone without scripting, and they are real links rather than
 * buttons, so they work before anything runs (spec 015, T034). That is unchanged: what moved is
 * WHERE the sentences are resolved, not whether they are there.
 *
 * It links no manifest, which spec 015 decided deliberately and `tests/built/manifest.test.ts`
 * asserts: this page declares no locale and exists to ask which language, so pointing it at either
 * manifest would pick a language for a learner on the one page whose purpose is not to.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */
export default function EntryPage(): ReactElement {
  return (
    <main id="main-content">
      <EntryRedirect />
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

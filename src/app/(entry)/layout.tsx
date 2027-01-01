import '../global.css';
import type { Metadata } from 'next';
import type { ReactElement, ReactNode } from 'react';
import { catalogueFor } from '../../content/messages/index';
import { createMessages, DEFAULT_LOCALE, localeOf } from '../../core/index';
import { APPLE_TOUCH_ICON } from '../manifest-values';
import { ServiceWorkerRegistration, SkipLink } from '../../ui/index';

/**
 * The root layout for the one address that states no locale.
 *
 * Its declared language is the default locale, because that is the language of the prompt it shows
 * first. The page itself marks each language's own text with its own `lang`, which is what makes a
 * language-selection page correct to a screen reader: the word "English" should be pronounced as
 * English even on a page declared Spanish.
 */

/**
 * The title in the default locale, and the Apple icon. **No manifest link, deliberately.**
 *
 * Spec 015, FR-007a. This address declares no locale and exists to ask which language. Pointing
 * it at either manifest would pick a language for a learner on the one page whose whole purpose
 * is not to — and linking one here is the reflex, which is why the absence is written down
 * rather than left to be noticed. Installing is something a learner does once they have chosen.
 *
 * The Apple icon IS declared, because iOS reads whatever page it is looking at and a learner may
 * add this one to a home screen whatever this project intends.
 */
export const metadata: Metadata = {
  title: createMessages(DEFAULT_LOCALE, catalogueFor(DEFAULT_LOCALE)).t('app.title'),
  icons: { apple: APPLE_TOUCH_ICON },
};

export default function EntryLayout({
  children,
}: Readonly<{ children: ReactNode }>): ReactElement {
  return (
    <html lang={localeOf(DEFAULT_LOCALE).documentLanguage}>
      <body>
        <SkipLink
          label={createMessages(DEFAULT_LOCALE, catalogueFor(DEFAULT_LOCALE)).t(
            'a11y.skipToContent',
          )}
        />
        <ServiceWorkerRegistration />
        {children}
      </body>
    </html>
  );
}

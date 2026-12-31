import '../global.css';
import type { Metadata } from 'next';
import type { ReactElement, ReactNode } from 'react';
import { catalogueFor } from '../../content/messages/index';
import { createMessages, DEFAULT_LOCALE, localeOf } from '../../core/index';
import { ServiceWorkerRegistration, SkipLink } from '../../ui/index';

/**
 * The root layout for the one address that states no locale.
 *
 * Its declared language is the default locale, because that is the language of the prompt it shows
 * first. The page itself marks each language's own text with its own `lang`, which is what makes a
 * language-selection page correct to a screen reader: the word "English" should be pronounced as
 * English even on a page declared Spanish.
 */

export const metadata: Metadata = {
  title: 'Crafts Course App',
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

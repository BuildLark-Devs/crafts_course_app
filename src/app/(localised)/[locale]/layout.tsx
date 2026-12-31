import '../../global.css';
import type { Metadata } from 'next';
import type { ReactElement, ReactNode } from 'react';
import { catalogueFor } from '../../../content/messages/index';
import {
  createMessages,
  isLocaleCode,
  type LocaleCode,
  localeOf,
  otherLocale,
} from '../../../core/index';
import { OfflineNotice, ServiceWorkerRegistration, SkipLink } from '../../../ui/index';
import Switcher from './switcher';

/**
 * The root layout for every page that states its locale.
 *
 * There are two root layouts in this application, which is why this one sits inside a route group.
 * Next.js allows exactly one `<html>` element per tree, and the document language has to be the
 * locale of the text on the page (FR-018). A single root layout could not vary it, and setting it
 * from the browser after the page appeared is the flash FR-017 forbids. Two trees, each declaring
 * its own language in the file that is built, is what satisfies both.
 */

export const metadata: Metadata = {
  title: 'Crafts Course App',
};

/** Both locales, so every page under this segment is built twice as files (FR-011). */
export function generateStaticParams(): readonly { locale: LocaleCode }[] {
  return [{ locale: 'es' }, { locale: 'en' }];
}

/** Anything that is not one of the two locales is not a page. */
export const dynamicParams = false;

export default async function LocalisedLayout({
  children,
  params,
}: Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>): Promise<ReactElement> {
  const { locale } = await params;
  if (!isLocaleCode(locale)) {
    throw new Error(
      `unreachable: dynamicParams is false, so "${locale}" cannot be requested`,
    );
  }

  // One catalogue, for this page's language. The words for the switcher are resolved here because
  // `src/ui` may not import `src/content`, so the component receives strings and never a catalogue.
  const messages = createMessages(locale, catalogueFor(locale));
  const other = otherLocale(locale);

  return (
    <html lang={localeOf(locale).documentLanguage}>
      <body>
        {/* Before the switcher: the whole point is that Tab reaches it first. */}
        <SkipLink label={messages.t('a11y.skipToContent')} />
        <ServiceWorkerRegistration />
        <OfflineNotice storedCopy={messages.t('offline.storedCopy')} />
        <Switcher
          current={locale}
          other={other}
          otherName={localeOf(other).name}
          otherDocumentLanguage={localeOf(other).documentLanguage}
          label={messages.t('switcher.changeLanguage')}
        />
        {children}
      </body>
    </html>
  );
}

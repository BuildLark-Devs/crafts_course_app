import type { ReactElement } from 'react';
import { catalogueFor } from '../../../../content/messages/index';
import { createMessages, isLocaleCode, LOCALE_CODES } from '../../../../core/index';
import { SiteNavigation } from '../../../../ui/index';
import { content } from '../../../content';
import { navigationDestinations } from '../../../navigation';

/**
 * The learner's own workshop. Spec 014.
 *
 * **It ships in phase 2, with the navigation, and not in phase 3 with its contents.** A navigation
 * carrying four destinations one of which is not built is a control that leads nowhere, which is
 * exactly what FR-013b forbids elsewhere and would be no better here. This page exists and says
 * what it is for; phase 3 fills it.
 *
 * `generateStaticParams` enumerates the locales and nothing else, for the same reason the final
 * project does: there is one workshop and nothing to name in the path.
 */
export function generateStaticParams(): Array<{ locale: string }> {
  return LOCALE_CODES.map((locale) => ({ locale }));
}

export default async function WorkshopPage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>): Promise<ReactElement> {
  const { locale } = await params;
  if (!isLocaleCode(locale)) {
    throw new Error(
      `unreachable: dynamicParams is false, so "${locale}" cannot be requested`,
    );
  }
  void content;
  const messages = createMessages(locale, catalogueFor(locale));

  return (
    <>
      <main id="main-content">
        <h1>{messages.t('workshop.heading')}</h1>
        <p>{messages.t('workshop.intro')}</p>
      </main>
      <SiteNavigation
        currentLabel={messages.t('nav.current')}
        destinations={navigationDestinations(locale, messages, 'workshop')}
        label={messages.t('nav.label')}
      />
    </>
  );
}

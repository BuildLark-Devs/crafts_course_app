import type { ReactElement } from 'react';
import { catalogueFor } from '../../../../content/messages/index';
import { createMessages, isLocaleCode, LOCALE_CODES } from '../../../../core/index';
import { MomentumPanel, PersonalGallery, SiteNavigation } from '../../../../ui/index';
import { content } from '../../../content';
import { galleryStrings } from '../../../final-project';
import { momentumLabels, momentumLessons } from '../../../momentum';
import { navigationDestinations } from '../../../navigation';

/**
 * The learner's own workshop. Spec 014.
 *
 * **Everything on this page rises and nothing on it falls.** Steps taken, lessons finished, pieces
 * you can make, your own photographs: none of them can decrease through inactivity, because none of
 * them is a function of time. There is no clock anywhere in any record this page reads, and spec
 * 007's FR-006 forbids adding one.
 *
 * **It reads three records and writes none.** `crafts-course.progress.v2` is spec 007's,
 * `crafts-course.checkpoints.v1` is spec 010's, `crafts-course.gallery.v1` is spec 011's. The
 * gallery MOVED PAGE and its record did not move: its key, its reader, its writer, its clearer and
 * its tests are untouched, and `/{locale}/project` still exists.
 *
 * `generateStaticParams` enumerates the locales and nothing else: there is one workshop.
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
        {/*
          The catalogue's half is resolved here into plain values; the learner's half is read in the
          browser after mount. Spec 009 put a derivation needing both into this layer, which runs
          before any learner exists, and the label was false for everyone forever.
        */}
        <MomentumPanel
          labels={momentumLabels(messages)}
          lessons={momentumLessons(locale)}
        />
        <PersonalGallery strings={galleryStrings(messages)} />
      </main>
      <SiteNavigation
        currentLabel={messages.t('nav.current')}
        destinations={navigationDestinations(locale, messages, 'workshop')}
        label={messages.t('nav.label')}
      />
    </>
  );
}

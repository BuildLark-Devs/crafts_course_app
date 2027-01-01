import type { ReactElement } from 'react';
import { catalogue } from '../../../../content/index';
import { catalogueFor } from '../../../../content/messages/index';
import {
  createMessages,
  isLocaleCode,
  LOCALE_CODES,
  localise,
} from '../../../../core/index';
import { DesignLibrary, SiteNavigation } from '../../../../ui/index';
import { occasionAddress } from '../../../addresses';
import { content } from '../../../content';
import { cardsFor, filterOptions, occasionsWithDesigns } from '../../../designs';
import { navigationDestinations } from '../../../navigation';

/**
 * Everything the course teaches, in one place.
 *
 * Importing `../../../content` is what puts validation into the build graph (spec 003, T032). The
 * engine decides which designs exist and in what order; this page resolves their strings and their
 * addresses, because `src/app` owns addresses and is the only layer that may read the content.
 */
export function generateStaticParams(): Array<{ locale: string }> {
  return LOCALE_CODES.map((locale) => ({ locale }));
}

export default async function DesignsPage({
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
  const cards = cardsFor(locale, messages);
  const { crafts, difficulties } = filterOptions(cards);

  return (
    <>
      <main id="main-content">
        <h1>{messages.t('designs.title')}</h1>
        <p>{messages.t('designs.intro')}</p>
        {/*
        An occasion gets an address of its own because it is the one narrowing a learner arrives
        with already in mind — "something for a wedding" — and an address can be bookmarked, shared
        and pre-rendered. Craft and difficulty narrow the page in the browser instead.
      */}
        <ul>
          {occasionsWithDesigns().map((occasion) => (
            <li key={occasion}>
              <a href={occasionAddress(locale, occasion)}>
                {messages.t('designs.forOccasion', {
                  occasion: localise(
                    catalogue.occasions.find((candidate) => candidate.id === occasion)
                      ?.name ?? {
                      en: occasion,
                      es: occasion,
                    },
                    locale,
                  ),
                })}
              </a>
            </li>
          ))}
        </ul>
        <DesignLibrary
          anyLabel={messages.t('designs.filterAny')}
          clearLabel={messages.t('designs.clearFilters')}
          craftFilterLabel={messages.t('designs.filterCraft')}
          crafts={crafts}
          designs={cards}
          difficulties={difficulties}
          difficultyFilterLabel={messages.t('designs.filterDifficulty')}
          noMatchesTemplate={messages.t('designs.noMatches', {
            craft: '{craft}',
            difficulty: '{difficulty}',
          })}
        />
      </main>
      {/*
        Rendered here and not in the layout: layouts nest and cannot be removed by a child, so a
        navigation in the localised layout would reach all 304 step pages FR-008 excludes.
      */}
      <SiteNavigation
        currentLabel={messages.t('nav.current')}
        destinations={navigationDestinations(locale, messages, 'designs')}
        label={messages.t('nav.label')}
      />
    </>
  );
}

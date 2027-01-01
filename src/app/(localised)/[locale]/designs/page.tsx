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
        {/*
          Spec 016, FR-026 and FR-026a: shaped as chips and still ORDINARY LINKS. They ship in
          the built markup and work with no scripts at all, which is the opposite of the craft
          and difficulty chips further down -- those render only after mount, because a filter
          that cannot filter is worse than no filter. The two look alike and are not alike.

          There is NO 'all' chip, although the approved mockup draws one. `Todas` is a filter
          state and these are destinations; there is no page for it to lead to, and a chip that
          leads nowhere is the dead-destination defect FR-045 exists to prevent. This is the one
          place this specification knowingly departs from a mockup, and it was written into the
          specification before it was built rather than discovered afterwards.
        */}
        <ul className="chip-row">
          {occasionsWithDesigns().map((occasion) => (
            <li key={occasion}>
              <a className="chip" href={occasionAddress(locale, occasion)}>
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

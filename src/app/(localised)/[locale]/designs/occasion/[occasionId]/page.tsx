import type { ReactElement } from 'react';
import { catalogue } from '../../../../../../content/index';
import { catalogueFor } from '../../../../../../content/messages/index';
import {
  createMessages,
  isLocaleCode,
  LOCALE_CODES,
  localise,
} from '../../../../../../core/index';
import { DesignLibrary, SiteNavigation } from '../../../../../../ui/index';
import { designsAddress } from '../../../../../addresses';
import { content } from '../../../../../content';
import { cardsFor, filterOptions, occasionsWithDesigns } from '../../../../../designs';
import { navigationDestinations } from '../../../../../navigation';

/**
 * The designs that suit one occasion.
 *
 * **`generateStaticParams` enumerates the occasions some design declares, not the occasions the
 * catalogue declares.** An occasion nothing references gets no page and is offered nowhere, which is
 * contract C5's refusal 7. It cannot be tested against the real content — every declared occasion is
 * referenced today, so such a test would examine nothing — so it is tested against a fixture
 * (research D4).
 *
 * The address carries no unit segment, for the reason spec 004 settled: an occasion identifier is
 * unique within its kind, and a segment above it would break every bookmark when anything moves.
 */
export function generateStaticParams(): Array<{ locale: string; occasionId: string }> {
  return LOCALE_CODES.flatMap((locale) =>
    occasionsWithDesigns().map((occasionId) => ({ locale, occasionId })),
  );
}

export default async function OccasionPage({
  params,
}: Readonly<{
  params: Promise<{ locale: string; occasionId: string }>;
}>): Promise<ReactElement> {
  const { locale, occasionId } = await params;
  if (!isLocaleCode(locale)) {
    throw new Error(
      `unreachable: dynamicParams is false, so "${locale}" cannot be requested`,
    );
  }
  void content;
  const messages = createMessages(locale, catalogueFor(locale));
  const occasion = catalogue.occasions.find((candidate) => candidate.id === occasionId);
  if (occasion === undefined) {
    throw new Error(
      `unreachable: generateStaticParams enumerates occasions, not "${occasionId}"`,
    );
  }
  const cards = cardsFor(locale, messages, occasionId);
  const { crafts, difficulties } = filterOptions(cards);

  return (
    <>
      <main id="main-content">
        <h1>
          {messages.t('designs.forOccasion', {
            occasion: localise(occasion.name, locale),
          })}
        </h1>
        {/* The way back to the whole library. Narrowing a learner cannot undo is a trap. */}
        <a href={designsAddress(locale)}>{messages.t('designs.title')}</a>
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

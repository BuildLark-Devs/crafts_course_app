import type { ReactElement } from 'react';
import { catalogueFor } from '../../../../content/messages/index';
import { createMessages, isLocaleCode, LOCALE_CODES } from '../../../../core/index';
import { BuyAccess, GateNotice } from '../../../../ui/index';
import { REFUSAL_PARAMETER } from '../../../../proxy';
import { purchaseConfigured } from '../../../../access/index';
import { content } from '../../../content';
import { cardsFor } from '../../../designs';
import { gateSentences } from '../../../gate';

/**
 * The landing page: the only page a stranger sees, and the one page this course has never had.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * NO FIGURE ON THIS PAGE IS WRITTEN IN A STRING, EXCEPT THE PRICE.
 *
 * How many lessons, designs and printable sheets the course holds is COUNTED from the content here
 * and pluralised through the i18n layer, the way `ProgressSummary` and spec 014's resume card do.
 * Three consequences, all of them the point: a sentence saying how many lessons there are cannot go
 * stale when a lesson is added; nobody has to remember to change it; and `check-claims.mjs`, which
 * counts a digit in learner-facing text as a claim about the world, has nothing here to count.
 *
 * The price is the exception, and it is deliberate: the maintainer settled that it is CONTENT and
 * not configuration, so it is a reviewed sentence in both catalogues. It is paired with
 * `PRICE_IN_CENTAVOS` by `tests/unit/price-agreement.test.ts`, because a page saying one figure
 * while the form charges another is the defect that pairing exists to make impossible.
 *
 * IT CARRIES NO SITE NAVIGATION, DELIBERATELY. All four of the hub's destinations are behind the
 * gate, so a signed-out learner would meet four controls that refuse them — the dead-destination
 * defect spec 014's FR-045 and spec 016's two new assertions exist to prevent.
 *
 * AND IT CARRIES NO WAY TO PAY YET, WHICH IS THE SAME REASONING. Phase 4 shipped the workshop page
 * in the same phase as the navigation that points at it, because a control leading to a page that
 * does not exist is worse than no control. The one buy control arrives in phase 7 with the checkout
 * it leads to; T061 is recorded as landing there rather than here.
 *
 * It works with no scripts (FR-018). Everything a stranger needs in order to decide is in the
 * pre-rendered bytes; `GateNotice` adds a sentence for somebody who was refused, and adds nothing
 * at all when scripts do not run.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */
export function generateStaticParams(): Array<{ locale: string }> {
  return LOCALE_CODES.map((locale) => ({ locale }));
}

/**
 * How many pictures the landing page shows.
 *
 * Six, from the front of the catalogue. Not all forty-five: the library itself is behind the gate,
 * and a landing page that showed every piece would be the library with the lessons removed.
 */
const PICTURES = 6;

export default async function WelcomePage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>): Promise<ReactElement> {
  const { locale } = await params;
  if (!isLocaleCode(locale)) {
    throw new Error(
      `unreachable: dynamicParams is false, so "${locale}" cannot be requested`,
    );
  }
  const messages = createMessages(locale, catalogueFor(locale));

  const lessons = content.course.units.flatMap((unit) => unit.lessons);
  const cards = cardsFor(locale, messages);
  const pictures = cards.slice(0, PICTURES);

  return (
    <main id="main-content">
      <GateNotice parameter={REFUSAL_PARAMETER} sentences={gateSentences(messages)} />

      <h1>{messages.t('welcome.heading')}</h1>
      <p>{messages.t('welcome.intro')}</p>
      <p>{messages.t('welcome.teaches')}</p>

      <section aria-labelledby="see-heading">
        <h2 id="see-heading">{messages.t('welcome.seeHeading')}</h2>
        <p>{messages.t('welcome.seeBody')}</p>
        <ul className="card-grid">
          {pictures.map((card) => (
            <li className="card" key={card.id}>
              {/*
               * No name, no craft, no difficulty and NO LINK. A design card in the library carries
               * all four and links to the lesson that teaches it; here the lesson is behind the
               * gate, and a public card pointing at a gated lesson is the dead-destination defect
               * spec 014 refused. What a stranger gets is the photograph and its alternative text,
               * which is what the clarification answer settled: behind the door, but the landing
               * page shows photographs.
               */}
              <img
                alt={card.imageAlt}
                height={card.imageHeight}
                loading="lazy"
                src={card.imageSrc}
                width={card.imageWidth}
              />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="inside-heading">
        <h2 id="inside-heading">{messages.t('welcome.insideHeading')}</h2>
        <ul>
          <li>{messages.count('welcome.lessonsInside', lessons.length)}</li>
          <li>
            {messages.count(
              'welcome.designsInside',
              content.catalogue.decorations.length,
            )}
          </li>
          <li>
            {messages.count(
              'welcome.templatesInside',
              content.catalogue.templates.length,
            )}
          </li>
          <li>{messages.t('welcome.checkpointsInside')}</li>
          <li>{messages.t('welcome.projectInside')}</li>
          <li>{messages.t('welcome.galleryInside')}</li>
          <li>{messages.t('welcome.offlineInside')}</li>
          <li>{messages.t('welcome.bilingualInside')}</li>
        </ul>
      </section>

      <section aria-labelledby="price-heading" className="panel">
        <h2 id="price-heading">{messages.t('welcome.priceHeading')}</h2>
        <p className="price">{messages.t('welcome.price')}</p>
        <p>{messages.t('welcome.buys')}</p>
        <h3>{messages.t('welcome.notBuysHeading')}</h3>
        <p>{messages.t('welcome.notBuys')}</p>
        {/*
          EXACTLY ONE WAY TO PROCEED. FR-017: a page with two buy buttons has started
          persuading, and this is the page where principle VI stops being theoretical. It sits
          inside the price panel, beside what the payment buys and what it does not, because a
          control placed away from those would be asking for a decision without them.

          When the credentials are absent the control is replaced by a sentence rather than
          rendered and broken. FR-055 forbids implying a capability that is not there, and a
          button that fails when pressed is exactly that.
        */}
        {purchaseConfigured() ? (
          <BuyAccess label={messages.t('buy.action')} locale={locale} />
        ) : (
          <p>{messages.t('buy.notAvailable')}</p>
        )}
      </section>

      <section aria-labelledby="withdrawal-heading">
        <h2 id="withdrawal-heading">{messages.t('welcome.withdrawalHeading')}</h2>
        <p>{messages.t('welcome.withdrawal')}</p>
      </section>

      <section aria-labelledby="session-heading">
        <h2 id="session-heading">{messages.t('welcome.oneSessionHeading')}</h2>
        <p>{messages.t('welcome.oneSession')}</p>
        <p>{messages.t('welcome.sharingLimit')}</p>
      </section>

      <section aria-labelledby="address-heading">
        <h2 id="address-heading">{messages.t('welcome.addressHeading')}</h2>
        <p>{messages.t('welcome.addressHolds')}</p>
        <p>{messages.t('welcome.removal')}</p>
      </section>

      <p>
        <a href={`/${locale}/sign-in`}>{messages.t('welcome.signInLink')}</a>
      </p>
    </main>
  );
}

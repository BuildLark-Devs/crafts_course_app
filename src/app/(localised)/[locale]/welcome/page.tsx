import type { ReactElement } from 'react';
import { catalogueFor } from '../../../../content/messages/index';
import { createMessages, isLocaleCode, LOCALE_CODES } from '../../../../core/index';
import { GateNotice } from '../../../../ui/index';
import { REFUSAL_PARAMETER } from '../../../../proxy';
import { gateSentences } from '../../../gate';

/**
 * The landing page: the only page a stranger sees, and the one page this course has never had.
 *
 * **It carries no site navigation, deliberately.** All four of the hub's destinations are behind
 * the gate, so a signed-out learner would meet four controls that refuse them — which is the
 * dead-destination defect spec 014's FR-045 and spec 016's two new assertions exist to prevent. A
 * page that leads nowhere it can actually go is worse than a page with one link.
 *
 * **It works with no scripts** (FR-018). Everything a stranger needs to decide is in the
 * pre-rendered bytes; `GateNotice` adds a sentence for the rarer case of somebody who was refused,
 * and adds nothing at all when scripts do not run.
 *
 * What it SAYS — the price, what the payment buys, what it does not, the withdrawal period, the
 * single-session rule and what removal keeps — is phase 6. This phase builds the page the gate
 * refuses people to, because a gate that refused somebody to a page that did not exist would be a
 * door opening onto nothing.
 */
export function generateStaticParams(): Array<{ locale: string }> {
  return LOCALE_CODES.map((locale) => ({ locale }));
}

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

  return (
    <main id="main-content">
      <GateNotice parameter={REFUSAL_PARAMETER} sentences={gateSentences(messages)} />
      <h1>{messages.t('welcome.heading')}</h1>
      <p>{messages.t('welcome.intro')}</p>
      <p>
        <a href={`/${locale}/sign-in`}>{messages.t('welcome.signInLink')}</a>
      </p>
    </main>
  );
}

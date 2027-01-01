import type { ReactElement } from 'react';
import { catalogueFor } from '../../../../content/messages/index';
import { createMessages, isLocaleCode, LOCALE_CODES } from '../../../../core/index';
import { GateNotice } from '../../../../ui/index';
import { SIGN_IN_OUTCOME, signInSentences } from '../../../gate';

/**
 * Where a code is typed. Two plain forms, and NO JAVASCRIPT ANYWHERE.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * WHY PLAIN FORMS RATHER THAN THE OBVIOUS CLIENT COMPONENT.
 *
 * This is the page standing between somebody who has paid and the course they paid for. A learner
 * whose scripts have not loaded, or have failed, must still be able to get in — and a `<form>`
 * posting to a route handler needs nothing but HTML. Every other interactive thing in this course
 * is a convenience; this one is the door.
 *
 * It also settles FR-040 structurally. The handler answers the same whether or not an address has
 * bought the course, so the sign-in page cannot be used to ask who owns it, and there is no
 * branch here that could leak the difference.
 *
 * **The code works on any device.** That sentence is on the page because it is the whole reason the
 * email carries a code and not only a link: the maintainer chose it so a learner can read it on a
 * phone and type it on the tablet propped beside the worktop.
 *
 * `<form>` and `action=` are refused in `src/` by `check-no-exfiltration.mjs`. This file is pinned
 * there BY FILE AND BY COUNT, the shape spec 011 invented for `download` in `TemplateSheet.tsx`.
 * The count is the half that matters: a second form inside a pinned file passes the file check
 * alone.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */
export function generateStaticParams(): Array<{ locale: string }> {
  return LOCALE_CODES.map((locale) => ({ locale }));
}

export default async function SignInPage({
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
      <GateNotice parameter={SIGN_IN_OUTCOME} sentences={signInSentences(messages)} />
      <h1>{messages.t('signIn.heading')}</h1>
      <p>{messages.t('signIn.intro')}</p>

      <form action="/api/sign-in" method="post">
        <input name="locale" type="hidden" value={locale} />
        <label htmlFor="sign-in-address">{messages.t('signIn.addressLabel')}</label>
        <input
          autoComplete="email"
          id="sign-in-address"
          name="address"
          required
          type="email"
        />
        <button type="submit">{messages.t('signIn.sendCode')}</button>
      </form>

      <form action="/api/sign-in" method="post">
        <input name="locale" type="hidden" value={locale} />
        <label htmlFor="sign-in-code-address">{messages.t('signIn.addressLabel')}</label>
        <input
          autoComplete="email"
          id="sign-in-code-address"
          name="address"
          required
          type="email"
        />
        <label htmlFor="sign-in-code">{messages.t('signIn.codeLabel')}</label>
        <input
          autoCapitalize="characters"
          autoComplete="one-time-code"
          id="sign-in-code"
          inputMode="text"
          name="code"
          required
          type="text"
        />
        <button type="submit">{messages.t('signIn.submitCode')}</button>
      </form>

      <p>{messages.t('signIn.codeFromAnotherDevice')}</p>
      <p>
        <a href={`/${locale}/welcome`}>{messages.t('payment.backToWelcome')}</a>
      </p>
    </main>
  );
}

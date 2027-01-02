import type { ReactElement } from 'react';
import { catalogueFor } from '../../../../content/messages/index';
import { createMessages, isLocaleCode, LOCALE_CODES } from '../../../../core/index';

/**
 * Where a buyer lands after the provider's page, and it says ONE thing.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * IT CANNOT SAY "APPROVED" OR "DECLINED", AND THAT IS STRUCTURAL RATHER THAN CAUTIOUS.
 *
 * Constitution v2.0.0 requires the outcome to be "learned only from the verified server-to-server
 * event", and Wompi's own documentation says "no utilices la redirección como método de validación
 * de tus transacciones" and "la consulta de transacciones desde el frontend ya no está soportada".
 * So this page has NO CODE PATH that reads a status from anywhere: not from the address it was
 * reached by, not from a lookup, not from a cookie.
 *
 * That makes FR-025 — a redirect grants nothing — a property of the file rather than a rule somebody
 * has to keep. There is nothing here to grant with. **Contract C5's refusal 14 predicted this may
 * therefore be unable to fail; that prediction is about the test, and this is why.**
 *
 * FR-026 asks for three honest states and never presenting the third as one of the other two. The
 * third is the only one this page is in a position to state, so it states that one. A buyer whose
 * card was declined is told we do not know yet, which is worse to read and is true; telling them it
 * worked, or that it did not, would be neither.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */
export function generateStaticParams(): Array<{ locale: string }> {
  return LOCALE_CODES.map((locale) => ({ locale }));
}

export default async function PaymentPage({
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
      <h1>{messages.t('payment.heading')}</h1>
      <p>{messages.t('payment.notYetKnown')}</p>
      <p>
        <a href={`/${locale}/welcome`}>{messages.t('payment.backToWelcome')}</a>
      </p>
    </main>
  );
}

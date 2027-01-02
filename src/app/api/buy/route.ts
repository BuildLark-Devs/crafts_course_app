import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';

import {
  CHECKOUT_URL,
  integritySecret,
  integritySignature,
  publicKey,
} from '../../../access/index';
import { PRICE_CURRENCY, PRICE_IN_CENTAVOS } from '../../../content/price';
import { isLocaleCode, LOCALE_CODES } from '../../../core/index';
import { REFUSAL_PARAMETER } from '../../../proxy';

/**
 * Mints a reference, signs it, and hands the browser to the provider.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * THIS EXISTS BECAUSE A PRE-RENDERED PAGE CANNOT CARRY A UNIQUE REFERENCE.
 *
 * `src/ui/BuyAccess.tsx` records the reasoning. What happens here is the documented Web Checkout
 * request, assembled per attempt: `method="GET"` puts a form's inputs in the query string, so a
 * 303 to the same address with the same parameters is the same request.
 *
 * IT GRANTS NOTHING AND RECORDS NOTHING. No entitlement, no code, no email, no stored reference.
 * A person can press this button a hundred times and all that happens is a hundred redirects; only
 * a verified event from the provider can grant anything, and `api/wompi-event` is the only place
 * that can act on one. Nothing here is imported by the payment page.
 *
 * THE REFERENCE IS A UUID AND CARRIES NOTHING ABOUT THE BUYER. It travels through the provider and
 * comes back in the event, where it is stored beside the entitlement as the receipt. A reference
 * built from an address would put a learner's email into a query string on somebody else's site.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

export const dynamic = 'force-dynamic';

export async function POST(request: Request): Promise<NextResponse> {
  const form = await request.formData();
  const asked = form.get('locale');
  const given = typeof asked === 'string' ? asked : '';
  const locale = isLocaleCode(given) ? given : (LOCALE_CODES[0] ?? 'en');

  let key: string;
  let secret: string;
  try {
    key = publicKey();
    secret = integritySecret();
  } catch {
    // The landing page hides the control when the credentials are absent, so reaching this means
    // they went away between the build and the press. The buyer is told it is our fault, on the
    // page they came from, and nothing about which credential is missing travels with them.
    const back = new URL(`/${locale}/welcome`, request.url);
    back.searchParams.set(REFUSAL_PARAMETER, 'cannot-sell');
    return NextResponse.redirect(back, { status: 303 });
  }

  const reference = randomUUID();
  const target = new URL(CHECKOUT_URL);
  target.searchParams.set('public-key', key);
  target.searchParams.set('currency', PRICE_CURRENCY);
  target.searchParams.set('amount-in-cents', String(PRICE_IN_CENTAVOS));
  target.searchParams.set('reference', reference);
  target.searchParams.set(
    'signature:integrity',
    integritySignature(reference, PRICE_IN_CENTAVOS, PRICE_CURRENCY, secret),
  );
  // "debe pertenecer a tu sitio web", per the provider's documentation.
  target.searchParams.set(
    'redirect-url',
    new URL(`/${locale}/payment`, request.url).toString(),
  );

  const response = NextResponse.redirect(target.toString(), { status: 303 });
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

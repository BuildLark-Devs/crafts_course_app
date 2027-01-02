/**
 * What pressing the one buy control actually sends. Contract C4, assertion 13's other half.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * THIS TEST EXISTS BECAUSE NO BUILT TEST CAN COVER IT.
 *
 * The landing page renders the buy control only when the credentials are present, and they are
 * absent in every environment a gate runs in — so the built output carries `buy.notAvailable` and
 * not a form. That is the right behaviour and it leaves the request itself unexamined by anything
 * walking `served/`. This walks the handler instead.
 *
 * The values below are invented here, in this file, for this test. They are not credentials and
 * resemble none: `.env` is not read by anything in this repository's tests, and no value, length or
 * prefix of a real one appears anywhere.
 *
 * WHAT IT STILL CANNOT ESTABLISH: that Wompi accepts this request. The parameter names and the
 * signature's shape come from the provider's documentation, read once; whether the provider agrees
 * is quickstart scenario 3, and a real payment is the only thing that answers it.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { CHECKOUT_URL, integritySignature } from '../../src/access/index';
import { PRICE_CURRENCY, PRICE_IN_CENTAVOS } from '../../src/content/price';

const PUBLIC_KEY = 'pub_test_invented_for_this_test';
const INTEGRITY = 'invented-integrity-value-for-this-test';

/** Posts to the handler as the form does, and returns where it sends the browser. */
async function press(locale = 'es'): Promise<URL> {
  const { POST } = await import('../../src/app/api/buy/route');
  const body = new FormData();
  body.set('locale', locale);
  const response = await POST(
    new Request('https://example.test/api/buy', { method: 'POST', body }),
  );
  const location = response.headers.get('location');
  expect(location, 'the buy handler sent the browser nowhere').not.toBeNull();
  return new URL(location ?? '');
}

let saved: Record<string, string | undefined>;
beforeEach(() => {
  saved = {
    WOMPI_PUBLIC_KEY: process.env['WOMPI_PUBLIC_KEY'],
    WOMPI_INTEGRITY_SECRET: process.env['WOMPI_INTEGRITY_SECRET'],
  };
  process.env['WOMPI_PUBLIC_KEY'] = PUBLIC_KEY;
  process.env['WOMPI_INTEGRITY_SECRET'] = INTEGRITY;
});
afterEach(() => {
  for (const [name, value] of Object.entries(saved)) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
});

describe('the request carries what the provider requires, and nothing else', () => {
  it('sends the browser to the provider', async () => {
    const target = await press();
    expect(`${target.origin}${target.pathname}`).toBe(CHECKOUT_URL.replace(/\/$/, '/'));
  });

  it('carries the five required parameters', async () => {
    const target = await press();
    expect(target.searchParams.get('public-key')).toBe(PUBLIC_KEY);
    expect(target.searchParams.get('currency')).toBe(PRICE_CURRENCY);
    expect(target.searchParams.get('amount-in-cents')).toBe(String(PRICE_IN_CENTAVOS));
    expect(target.searchParams.get('reference')).toBeTruthy();
    expect(target.searchParams.get('signature:integrity')).toBeTruthy();
  });

  it('signs the reference it actually sent', async () => {
    const target = await press();
    const reference = target.searchParams.get('reference') ?? '';
    expect(target.searchParams.get('signature:integrity')).toBe(
      integritySignature(reference, PRICE_IN_CENTAVOS, PRICE_CURRENCY, INTEGRITY),
    );
  });

  it('MINTS A NEW REFERENCE EVERY TIME, which is why this handler exists at all', async () => {
    // A pre-rendered page would have carried one reference for every buyer who ever pressed the
    // button, and the signature of that one reference beside it.
    const first = await press();
    const second = await press();
    expect(first.searchParams.get('reference')).not.toBe(
      second.searchParams.get('reference'),
    );
    expect(first.searchParams.get('signature:integrity')).not.toBe(
      second.searchParams.get('signature:integrity'),
    );
  });

  it('comes back to the language the buyer was reading, on this site', async () => {
    const spanish = await press('es');
    const english = await press('en');
    expect(spanish.searchParams.get('redirect-url')).toBe(
      'https://example.test/es/payment',
    );
    expect(english.searchParams.get('redirect-url')).toBe(
      'https://example.test/en/payment',
    );
  });

  it('carries nothing about the buyer', async () => {
    const target = await press();
    // The reference is a UUID. One built from an address would put a learner's email into a query
    // string on somebody else's site.
    for (const [, value] of target.searchParams) {
      expect(value).not.toContain('@');
    }
    expect([...target.searchParams.keys()].sort()).toEqual([
      'amount-in-cents',
      'currency',
      'public-key',
      'redirect-url',
      'reference',
      'signature:integrity',
    ]);
  });

  it('never lets a signed reference be cached and reused', async () => {
    const { POST } = await import('../../src/app/api/buy/route');
    const body = new FormData();
    body.set('locale', 'es');
    const response = await POST(
      new Request('https://example.test/api/buy', { method: 'POST', body }),
    );
    expect(response.headers.get('cache-control')).toBe('no-store');
  });
});

describe('with no credentials it says so instead of failing', () => {
  it('sends the buyer back, told it is our fault', async () => {
    delete process.env['WOMPI_PUBLIC_KEY'];
    const target = await press();
    expect(target.pathname).toBe('/es/welcome');
    expect(target.searchParams.get('refused')).toBe('cannot-sell');
  });

  it('says nothing about which credential is missing', async () => {
    delete process.env['WOMPI_INTEGRITY_SECRET'];
    const target = await press();
    expect(target.toString()).not.toContain('WOMPI');
    expect(target.toString()).not.toContain('SECRET');
  });
});

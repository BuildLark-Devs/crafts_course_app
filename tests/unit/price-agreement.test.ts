/**
 * The price a learner reads and the amount the provider is sent are ONE DECISION IN TWO PLACES.
 *
 * A page that says one figure while the form charges another is the defect this exists to make
 * impossible, and it is the kind that ships: the two live in different files, in different
 * languages, in different units, and nothing else connects them.
 *
 * The failure names BOTH values and which disagreed. "Mismatch" would leave an author guessing
 * which of the two to change — the shape spec 008 used for the print margin and its limits and
 * spec 011 used for the three gallery figures.
 */

import { describe, expect, it } from 'vitest';

import { EN_MESSAGES } from '../../src/content/messages/en';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { PRICE_CURRENCY, PRICE_DIGITS, PRICE_IN_CENTAVOS } from '../../src/content/price';
import { LOCALE_CODES } from '../../src/core/index';

const CATALOGUES = { en: EN_MESSAGES, es: ES_MESSAGES } as const;

describe('the price sentence and the amount in centavos agree', () => {
  it('sends a hundred times what the page says, because centavos', () => {
    const pesos = PRICE_IN_CENTAVOS / 100;
    expect(
      pesos,
      `PRICE_IN_CENTAVOS is ${PRICE_IN_CENTAVOS}, which is ${pesos} pesos and not a whole number`,
    ).toBe(Math.trunc(pesos));
  });

  it.each(LOCALE_CODES)('states the same figure in %s', (locale) => {
    const sentence = CATALOGUES[locale]['welcome.price'];
    const pesos = PRICE_IN_CENTAVOS / 100;

    // The separators differ between the locales -- 10.000 against 10,000 -- and so does the
    // symbol's place, so the comparison is on the digits with separators removed.
    const digits = sentence.replace(/[^\d]/g, '');
    expect(
      digits,
      `the ${locale} price sentence reads "${sentence}", whose digits are ${digits}, while ` +
        `PRICE_IN_CENTAVOS is ${PRICE_IN_CENTAVOS}, which is ${pesos} pesos. Change whichever is ` +
        'wrong; they are one decision.',
    ).toBe(String(pesos));
  });

  it.each(LOCALE_CODES)(
    'names the currency in %s, in a form a buyer can check',
    (locale) => {
      expect(CATALOGUES[locale]['welcome.price']).toContain(PRICE_CURRENCY);
    },
  );

  it('keeps the shared digits honest', () => {
    // PRICE_DIGITS exists so a reader of src/content/price.ts sees the figure without doing the
    // arithmetic. It is a third copy and is therefore checked against the first.
    expect(String(PRICE_IN_CENTAVOS / 100)).toContain(PRICE_DIGITS);
  });
});

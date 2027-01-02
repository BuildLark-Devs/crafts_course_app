/**
 * What the course costs, in the one form a machine can compare.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * THE PRICE IS CONTENT AND NOT CONFIGURATION, AND THIS FILE IS NOT THE PRICE.
 *
 * What a learner reads is `welcome.price` in both catalogues, reviewed like any other sentence, so
 * changing it is a release rather than an environment variable somebody sets at two in the morning.
 * This is the same decision expressed in centavos, because the provider is sent a number and a page
 * that says one figure while the form charges another is the defect that this pairing exists to
 * make impossible.
 *
 * **One decision in two places**, which is the shape spec 008 used for the print margin and its
 * limits and spec 011 used for the three gallery figures.
 * `tests/unit/price-agreement.test.ts` fails naming BOTH values and which disagreed — not
 * "mismatch", which would leave an author guessing which of the two to change.
 *
 * Centavos because Wompi is sent `amount-in-cents`. COP only, because that is what the provider
 * supports.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

/** $10,000 COP. */
export const PRICE_IN_CENTAVOS = 1_000_000;

/** The currency the provider is sent, and the only one it supports here. */
export const PRICE_CURRENCY = 'COP';

/**
 * The digits a learner must be able to read in the price sentence, in both languages.
 *
 * Not the whole sentence: the thousands separator differs between the two locales — 10.000 against
 * 10,000 — and the symbol's place differs too. What must agree is the figure.
 */
export const PRICE_DIGITS = '10' as const;

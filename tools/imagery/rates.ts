/**
 * What one output costs.
 *
 * Only rates that are known. There is no default and no fallback: a model this table does not carry
 * is a model the tool refuses to spend against, because guessing a price is guessing with somebody
 * else's money (FR-002).
 *
 * Taken from the prototype, which carried the same figures as hardcoded numbers per endpoint.
 */

export interface ModelRate {
  readonly model: string;
  readonly endpoint: string;
  readonly usdPerOutput: number;
}

export const RATES: readonly ModelRate[] = [
  { model: 'muse-image', endpoint: 'meta/muse-image-2.0/text-to-image', usdPerOutput: 0.01 },
  { model: 'muse-image-edit', endpoint: 'meta/muse-image-2.0/edit', usdPerOutput: 0.01 },
];

export const DEFAULT_MODEL = 'muse-image';

/** The rate, or nothing. Nothing means refuse; it never means zero. */
export function rateFor(model: string): ModelRate | undefined {
  return RATES.find((rate) => rate.model === model);
}

/** Money, to the cent, so a quoted figure reads like a price rather than a float. */
export function formatUsd(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

import type { LocaleCode } from './locale';

/**
 * Formatting, delegated to the platform.
 *
 * `Intl.PluralRules` knows that Spanish and English pluralise differently and `Intl.NumberFormat`
 * knows how each writes a quantity. Neither fact belongs in this repository (research D1).
 */

export type MessageValues = Readonly<Record<string, string | number>>;

/**
 * Put values into a sentence.
 *
 * The value goes inside the sentence; the sentence is never assembled around it (FR-010). There is
 * deliberately no function here that joins two translated strings, because word order differs
 * between the two languages (FR-009).
 */
export function fill(
  template: string,
  values: MessageValues,
  locale: LocaleCode,
): string {
  return template.replace(/\{(\w+)\}/g, (whole, name: string) => {
    const value = values[name];
    if (value === undefined) {
      return whole;
    }
    return typeof value === 'number'
      ? new Intl.NumberFormat(locale).format(value)
      : value;
  });
}

/**
 * Which plural form a quantity takes in this language.
 *
 * Note what this is not: choosing `other` when a language does not declare a more specific form is
 * not the fallback FR-007 forbids. That rule is about never showing a reader the *other language's*
 * text. Picking a plural category within the locale the learner is already reading is the opposite
 * of that, and `Intl` is what knows which categories a language has.
 */
export function pluralCategory(locale: LocaleCode, amount: number): Intl.LDMLPluralRule {
  return new Intl.PluralRules(locale).select(amount);
}

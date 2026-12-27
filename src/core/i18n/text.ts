import type { LocaleCode } from './locale';

/**
 * A user-facing text value of course content, carrying both languages.
 *
 * Two named required fields rather than `Record<LocaleCode, string>`. A map reads as though a locale
 * could be absent and invites a third key; two required fields say what is meant (research D4).
 *
 * The consequence is the one this feature exists for: a lesson, or a step's precaution, translated
 * into one language only does not compile. Blankness is what the validator still has to catch,
 * because a type cannot see inside a string.
 */
export interface LocalisedText {
  readonly en: string;
  readonly es: string;
}

/**
 * The string for one locale.
 *
 * Total over `LocaleCode` because both halves are required, so there is no missing branch and
 * nothing to substitute from the other language (FR-007).
 */
export function localise(text: LocalisedText, locale: LocaleCode): string {
  return text[locale];
}

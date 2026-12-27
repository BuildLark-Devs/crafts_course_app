/**
 * The two locales, and nothing about either language's wording.
 *
 * `core` names no craft (research D1) and on the same terms it names no interface wording: the
 * catalogues live in `src/content`. What belongs here is the fact that there are exactly two
 * locales, that neither is a fallback for the other (FR-001), and which one answers at the single
 * address that states none.
 */

/** Exactly two. A closed set here is safe where a closed set of crafts was not: a locale is not content. */
export type LocaleCode = 'en' | 'es';

export interface Locale {
  readonly code: LocaleCode;
  /** The language's name in its own language, because it is read by someone who wants that language. */
  readonly name: string;
  /** What the page declares to assistive technology (FR-018). */
  readonly documentLanguage: string;
}

export const LOCALES = [
  { code: 'es', name: 'Español', documentLanguage: 'es' },
  { code: 'en', name: 'English', documentLanguage: 'en' },
] as const satisfies readonly Locale[];

/**
 * Spanish.
 *
 * The constitution's rationale for principle II says the learners are Spanish speakers; defaulting
 * to English would make most of them act before they could read. This is the default for the one
 * address that states no locale, and nothing else: every other address carries its own.
 */
export const DEFAULT_LOCALE: LocaleCode = 'es';

export const LOCALE_CODES: readonly LocaleCode[] = LOCALES.map((locale) => locale.code);

export function isLocaleCode(value: string): value is LocaleCode {
  return LOCALE_CODES.includes(value as LocaleCode);
}

/** Total over `LocaleCode`, so this cannot fail and has nothing to fall back to. */
export function localeOf(code: LocaleCode): Locale {
  const found = LOCALES.find((locale) => locale.code === code);
  if (found === undefined) {
    throw new Error(`unreachable: LOCALES does not describe "${code}"`);
  }
  return found;
}

/** The other one. With exactly two locales this is total, which is why FR-013 can promise it. */
export function otherLocale(code: LocaleCode): LocaleCode {
  return code === 'en' ? 'es' : 'en';
}

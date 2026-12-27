/**
 * The internationalisation layer.
 *
 * `core` still imports nothing, still names no craft, and now also names no particular wording: the
 * catalogues are a kind of content and live outside it (contract C1).
 */
export type { MessageValues } from './format';
export { fill, pluralCategory } from './format';
export type { MessageCatalogue, MessageKey, PluralBase } from './keys';
export { MESSAGE_KEYS } from './keys';
export type { Locale, LocaleCode } from './locale';
export {
  DEFAULT_LOCALE,
  isLocaleCode,
  LOCALE_CODES,
  LOCALES,
  localeOf,
  otherLocale,
} from './locale';
export type { Messages } from './resolve';
export { createMessages } from './resolve';
export type { LocalisedText } from './text';
export { localise } from './text';

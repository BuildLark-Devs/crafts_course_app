import type { MessageValues } from './format';
import { fill, pluralCategory } from './format';
import type { MessageCatalogue, MessageKey, PluralBase } from './keys';
import { MESSAGE_KEYS } from './keys';
import type { LocaleCode } from './locale';

/**
 * The resolver.
 *
 * It is handed **one** catalogue and has no parameter, field or import through which the other
 * locale's could reach it. That is what makes FR-007 structural rather than documented: a fallback
 * is not forbidden here, it is unrepresentable, because the expression `?? english[key]` has no
 * `english` to name (research D2, contract C2).
 *
 * A lookup cannot fail either, because `MessageCatalogue` is total over `MessageKey`. There is no
 * missing-key branch, so there is nothing for a default to be returned from.
 */

export interface Messages {
  readonly locale: LocaleCode;
  /** One whole sentence, with any values placed inside it. */
  readonly t: (key: MessageKey, values?: MessageValues) => string;
  /** One whole sentence chosen by quantity, with the quantity inside it. */
  readonly count: (base: PluralBase, amount: number) => string;
}

function isMessageKey(value: string): value is MessageKey {
  return (MESSAGE_KEYS as readonly string[]).includes(value);
}

export function createMessages(
  locale: LocaleCode,
  catalogue: MessageCatalogue,
): Messages {
  const t = (key: MessageKey, values?: MessageValues): string => {
    const template = catalogue[key];
    return values === undefined ? template : fill(template, values, locale);
  };

  const count = (base: PluralBase, amount: number): string => {
    const specific = `${base}.${pluralCategory(locale, amount)}`;
    // Every base declares `.other`; a language-specific category is used when the catalogue
    // declares one. See format.ts on why this is not the fallback FR-007 forbids.
    const key: MessageKey = isMessageKey(specific) ? specific : `${base}.other`;
    return t(key, { count: amount });
  };

  return { locale, t, count };
}

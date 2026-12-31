import { DEFAULT_LOCALE, isLocaleCode, type LocaleCode } from '../core/index';
import { storage } from './storage';
import type { StorageKey } from './storage-keys';

/**
 * The learner's language choice, kept on their own device.
 *
 * No account, consistent with the constitution keeping learner state local (FR-014). The choice is
 * a hint for the one address that states no locale, and nothing else: every other page already
 * knows its language from its address, and the address always wins (FR-015).
 */

const STORAGE_KEY: StorageKey = 'crafts-course.locale';

/**
 * Reading storage can throw where a browser has disabled it, and a refused read is simply no choice.
 *
 * This module held a fourth copy of that `try` until spec 012, inlined twice rather than named as a
 * function, which is why the three *named* copies were the ones counted. It reads through the one
 * accessor now.
 */
export function readStoredLocale(): LocaleCode | undefined {
  try {
    const stored = storage()?.getItem(STORAGE_KEY);
    return stored !== null && stored !== undefined && isLocaleCode(stored)
      ? stored
      : undefined;
  } catch {
    return undefined;
  }
}

/** Writing is best effort for the same reason. A learner who cannot store a choice can still read. */
export function storeLocale(locale: LocaleCode): void {
  try {
    storage()?.setItem(STORAGE_KEY, locale);
  } catch {
    // A browser with storage disabled is not an error the learner should be shown.
  }
}

/**
 * The locale the browser asks for, if the course offers it.
 *
 * `navigator.languages` is ordered by the learner's own preference, so the first match wins. A
 * learner who prefers neither English nor Spanish gets the default, and the switcher is in reach.
 */
export function preferredLocale(languages: readonly string[]): LocaleCode {
  for (const language of languages) {
    const base = language.split('-')[0]?.toLowerCase();
    if (base !== undefined && isLocaleCode(base)) {
      return base;
    }
  }
  return DEFAULT_LOCALE;
}

/** What the one address with no locale should send a learner to. The stored choice comes first. */
export function resolveEntryLocale(
  stored: LocaleCode | undefined,
  languages: readonly string[],
): LocaleCode {
  return stored ?? preferredLocale(languages);
}

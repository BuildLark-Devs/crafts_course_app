import type { LocaleCode, MessageCatalogue } from '../../core/index';
import { EN_MESSAGES } from './en';
import { ES_MESSAGES } from './es';

/**
 * The catalogues, reachable by locale.
 *
 * This is the only module that names both files, and it exists so that `src/app` can pick one per
 * page. It hands out a single catalogue and never both at once: nothing downstream can hold the two
 * together, which is what keeps a fallback unrepresentable (research D2).
 */
const CATALOGUES: Readonly<Record<LocaleCode, MessageCatalogue>> = {
  en: EN_MESSAGES,
  es: ES_MESSAGES,
};

export function catalogueFor(locale: LocaleCode): MessageCatalogue {
  return CATALOGUES[locale];
}

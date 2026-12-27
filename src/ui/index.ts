/**
 * UI: presentational components.
 *
 * May import engine and core, never content; see data-model.md, rule R4.
 */
export type { LanguageSwitcherProps } from './LanguageSwitcher';
export { LanguageSwitcher } from './LanguageSwitcher';
export {
  preferredLocale,
  readStoredLocale,
  resolveEntryLocale,
  storeLocale,
} from './locale-choice';

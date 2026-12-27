/**
 * UI: presentational components.
 *
 * May import engine and core, never content; see data-model.md, rule R4.
 */
export type { LanguageSwitcherProps } from './LanguageSwitcher';
export type { MaterialRow, MaterialsViewProps } from './MaterialsView';
export { MaterialsView } from './MaterialsView';
export type { StepNavigationProps } from './StepNavigation';
export { StepNavigation } from './StepNavigation';
export type { StepViewProps } from './StepView';
export { StepView } from './StepView';
export { LanguageSwitcher } from './LanguageSwitcher';
export {
  preferredLocale,
  readStoredLocale,
  resolveEntryLocale,
  storeLocale,
} from './locale-choice';

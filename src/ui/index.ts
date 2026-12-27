/**
 * UI: presentational components.
 *
 * May import engine and core, never content; see data-model.md, rule R4.
 */
export type { LanguageSwitcherProps } from './LanguageSwitcher';
export type { MaterialRow, MaterialsViewProps } from './MaterialsView';
export { MaterialsView } from './MaterialsView';
export type { KeepAwakeToggleProps } from './KeepAwakeToggle';
export { KeepAwakeToggle } from './KeepAwakeToggle';
export {
  clearAllProgress,
  clearLesson,
  completeStep,
  finishLesson,
  progressWriteFailed,
  readProgress,
  readRecord,
  recordVisit,
  resetWriteFailureFlag,
  subscribeToProgress,
} from './lesson-progress';
export type { ResumeLinkProps } from './ResumeLink';
export { ResumeLink } from './ResumeLink';
export type { ClearProgressProps, ClearScope } from './ClearProgress';
export { ClearProgress } from './ClearProgress';
export type { ProgressScope, ProgressSummaryProps } from './ProgressSummary';
export { ProgressSummary } from './ProgressSummary';
export type { StepAdvanceProps } from './StepAdvance';
export { StepAdvance } from './StepAdvance';
export type { StepNavigationProps } from './StepNavigation';
export type { StepVisitProps } from './StepVisit';
export type { StorageNoticeProps } from './StepVisit';
export { StepVisit, StorageNotice } from './StepVisit';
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

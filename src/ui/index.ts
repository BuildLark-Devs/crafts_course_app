export type { DesignCard, DesignLibraryProps, DesignLink } from './DesignLibrary';
export { DesignLibrary } from './DesignLibrary';

/**
 * UI: presentational components.
 *
 * May import engine and core, never content; see data-model.md, rule R4.
 */

export type {
  CheckpointOptionCard,
  CheckpointQuestionCard,
  CheckpointViewProps,
} from './CheckpointView';
export { CheckpointView } from './CheckpointView';
export type { ClearProgressProps, ClearScope } from './ClearProgress';
export { ClearProgress } from './ClearProgress';
export {
  answeredCorrectly,
  canStore,
  clearCheckpointAnswers,
  readAnswers,
  recordCorrect,
  subscribeToAnswers,
} from './checkpoint-answers';
export type { KeepAwakeToggleProps } from './KeepAwakeToggle';
export { KeepAwakeToggle } from './KeepAwakeToggle';
export type { LanguageSwitcherProps } from './LanguageSwitcher';
export { LanguageSwitcher } from './LanguageSwitcher';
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
export {
  preferredLocale,
  readStoredLocale,
  resolveEntryLocale,
  storeLocale,
} from './locale-choice';
export type { MaterialRow, MaterialsViewProps } from './MaterialsView';
export { MaterialsView } from './MaterialsView';
export type { ProgressScope, ProgressSummaryProps } from './ProgressSummary';
export { ProgressSummary } from './ProgressSummary';
export type { ResumeLinkProps } from './ResumeLink';
export { ResumeLink } from './ResumeLink';
export type { StepAdvanceProps } from './StepAdvance';
export { StepAdvance } from './StepAdvance';
export type { StepNavigationProps } from './StepNavigation';
export { StepNavigation } from './StepNavigation';
export type { StepViewProps } from './StepView';
export { StepView } from './StepView';
export type { StepVisitProps, StorageNoticeProps } from './StepVisit';
export { StepVisit, StorageNotice } from './StepVisit';
export type { TemplateSheetLabels, TemplateSheetProps } from './TemplateSheet';
export { TemplateSheet } from './TemplateSheet';

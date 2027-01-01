export type { DesignCard, DesignLibraryProps, DesignLink } from './DesignLibrary';
export { DesignLibrary } from './DesignLibrary';
// The three declared figures are NOT re-exported here, deliberately.
// `tests/unit/player-surface.test.ts` lists every export of this module whose name begins with a
// capital, because that is what a component name looks like, and a SCREAMING_SNAKE constant would
// enter that list as though it rendered something. Widening that filter would weaken the one check
// that makes adding a component visible. Whoever needs the figures imports
// `./gallery-limits` directly; it is four constants and a dimension, with no behaviour to hide.
export type { AddRefusal, AddResult, GalleryPhotograph } from './gallery-store';
export {
  addPhotograph,
  canStoreGallery,
  clearGallery,
  galleryUnreadable,
  readGallery,
  removePhotograph,
  setCaption,
} from './gallery-store';
export type { GalleryStrings, PersonalGalleryProps } from './PersonalGallery';
export { PersonalGallery } from './PersonalGallery';
export type { ProjectChecklistItem, ProjectChecklistProps } from './ProjectChecklist';
export { ProjectChecklist } from './ProjectChecklist';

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
export type {
  MomentumLabels,
  MomentumLesson,
  MomentumPanelProps,
  MomentumPiece,
} from './MomentumPanel';
export { MomentumPanel, momentumFigures } from './MomentumPanel';
export { GateNotice } from './GateNotice';
export { BuyAccess } from './BuyAccess';
export { EntryRedirect } from './EntryRedirect';
export { OfflineNotice } from './OfflineNotice';
export type { ProgressMeterProps } from './ProgressMeter';
export { meterFraction, ProgressMeter } from './ProgressMeter';
export type { ProgressScope, ProgressSummaryProps } from './ProgressSummary';
export { ProgressSummary } from './ProgressSummary';
export type { ProgressReading } from './progress-reading';
export type { ResumeCardProps, ResumeLabels, ResumeLesson } from './ResumeCard';
export { ResumeCard } from './ResumeCard';
export type { ResumeLinkProps } from './ResumeLink';
export { ResumeLink } from './ResumeLink';
export { ServiceWorkerRegistration } from './ServiceWorkerRegistration';
export type { NavigationDestination, SiteNavigationProps } from './SiteNavigation';
export { SiteNavigation } from './SiteNavigation';
export { SkipLink } from './SkipLink';
export type { StepAdvanceProps } from './StepAdvance';
export { StepAdvance } from './StepAdvance';
export type { StepNavigationProps } from './StepNavigation';
export { StepNavigation } from './StepNavigation';
export type { StepProgressProps } from './StepProgress';
export { StepProgress } from './StepProgress';
export type { StepViewProps } from './StepView';
export { StepView } from './StepView';
export type { StepVisitProps, StorageNoticeProps } from './StepVisit';
export { StepVisit, StorageNotice } from './StepVisit';
export type { TemplateSheetLabels, TemplateSheetProps } from './TemplateSheet';
export { TemplateSheet } from './TemplateSheet';
export type { UnitProgressProps } from './UnitProgress';
export { UnitProgress } from './UnitProgress';

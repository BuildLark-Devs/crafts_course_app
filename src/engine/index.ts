/**
 * Engine: craft-agnostic course logic.
 *
 * Knows about teaching, never about fondant or cold porcelain. May import only from core; see
 * data-model.md, rule R2. It imports nothing that renders: a function returning which step comes
 * next has no reason to know what a component is, and keeping it out means these decisions are
 * tested without rendering anything.
 *
 * Until spec 004 this was a seven-line stub, so spec 002's rule that the engine names no craft held
 * vacuously. From here it is load-bearing, and `tests/unit/engine-craft-free.test.ts` now fails if
 * the engine is emptied rather than passing as it did for three specs.
 */
export type { StepBlock } from './blocks';
export { stepBlocks } from './blocks';
export type { CheckpointAnswers, OptionView, QuestionView } from './checkpoints';
export { checkpointQuestions, mergeAnswers } from './checkpoints';
export type { DesignEntry } from './designs';
export type { ChecklistEntry } from './final-project';
export { projectChecklist, projectProduces } from './final-project';
export { designEntries } from './designs';
export type { LessonOutline } from './outline';
export { findLesson, lessonOutlines } from './outline';
export type {
  LessonProgress,
  LessonShape,
  LessonSummary,
  LessonsSummary,
  OpeningView,
  ProgressRecord,
  StepPositionInfo,
} from './position';
export {
  isComplete,
  lessonSummary,
  openingView,
  stepPosition,
  summariseLessons,
} from './position';

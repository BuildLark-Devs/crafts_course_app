/**
 * The content vocabulary: eleven entity types and three closed taxonomies.
 *
 * This module names no craft, no material and no decoration, and it never will. Crafts and
 * occasions are declared in `src/content` (research D1).
 */
export type {
  AssetEntry,
  AssetFormat,
  AssetKind,
  AssetManifest,
  AssetOrigin,
} from './asset';
export type { Catalogue, Craft, Material, Occasion, Tool } from './catalogue';
export type {
  Checkpoint,
  CheckpointOption,
  CheckpointQuestion,
  ComparisonOption,
  ComparisonQuestion,
  TextQuestion,
} from './checkpoint';
export type { Course, Unit } from './course';
export type { Decoration } from './decoration';
export type { ChecklistItem, FinalProject, WorkedExample } from './final-project';
export type { CraftId, EntityId, OccasionId } from './ids';
export { edibilityKey, hazardKey } from './labels';
export type { Lesson, LessonMaterial, Quantity } from './lesson';
export type { HazardousStep, SafeStep, Step, StepImage } from './step';
export type { Difficulty, Hazard, UnitOfMeasure } from './taxonomies';
export { compareDifficulty, DIFFICULTY_ORDER } from './taxonomies';
export type {
  OutlineTemplate,
  SizeGuideTemplate,
  Template,
  TemplateFigure,
} from './template';
export { SQUARE_INCHES, SQUARE_MM } from './template';

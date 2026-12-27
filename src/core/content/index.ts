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
export type { Catalogue, Craft, Material, Occasion, Template, Tool } from './catalogue';
export type { Course, Unit } from './course';
export type { Decoration } from './decoration';
export { edibilityKey, hazardKey } from './labels';
export type { CraftId, EntityId, OccasionId } from './ids';
export type { Lesson, LessonMaterial, Quantity } from './lesson';
export type { HazardousStep, SafeStep, Step, StepImage } from './step';
export type { Difficulty, Hazard, UnitOfMeasure } from './taxonomies';
export { compareDifficulty, DIFFICULTY_ORDER } from './taxonomies';

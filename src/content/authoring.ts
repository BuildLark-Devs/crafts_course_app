import type { Course, Decoration, Lesson, LessonMaterial, Unit } from '../core/index';
import type {
  DeclaredCraftId,
  DeclaredMaterialId,
  DeclaredOccasionId,
  DeclaredToolId,
} from './catalogue/items';
import type { DeclaredTemplateId } from './catalogue/templates';

/**
 * The authoring types.
 *
 * `core` types a reference as an open identifier so that no craft is named there. These narrow the
 * same fields to the identifiers this content has actually declared, which is where the knowledge
 * lives (research D1).
 *
 * The effect is that a typo in a craft, material, tool or template reference is a compile error
 * inside `src/content`, while the engine still receives the open type and knows nothing.
 *
 * Every type here is assignable to its counterpart in `core`, so narrowing costs the engine
 * nothing.
 */

export type AuthoredDecoration = Omit<Decoration, 'craft' | 'materials' | 'occasions'> & {
  readonly craft: DeclaredCraftId;
  readonly materials: readonly DeclaredMaterialId[];
  readonly occasions: readonly DeclaredOccasionId[];
};

export type AuthoredLessonMaterial = Omit<LessonMaterial, 'material' | 'substitutes'> & {
  readonly material: DeclaredMaterialId;
  readonly substitutes: readonly DeclaredMaterialId[];
};

export type AuthoredLesson = Omit<
  Lesson,
  'craft' | 'materials' | 'tools' | 'templates'
> & {
  readonly craft: DeclaredCraftId;
  readonly materials: readonly AuthoredLessonMaterial[];
  readonly tools: readonly DeclaredToolId[];
  readonly templates: readonly DeclaredTemplateId[];
};

export type AuthoredUnit = Omit<Unit, 'lessons'> & {
  readonly lessons: readonly AuthoredLesson[];
};

export type AuthoredCourse = Omit<Course, 'units'> & {
  readonly units: readonly AuthoredUnit[];
};

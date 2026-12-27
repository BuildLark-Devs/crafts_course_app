import type { Course, Lesson } from '../core/index';

/**
 * Which lessons exist, and where.
 *
 * Teaching logic, not website logic: the order of the lessons is a property of the course, while
 * the address each one lives at is a property of this site and belongs to `src/app` (research D1).
 */

export interface LessonOutline {
  readonly lessonId: string;
  /** Which unit it belongs to, for display. Deliberately not part of any address (research D4). */
  readonly unitId: string;
  readonly stepCount: number;
}

/** Every lesson in course order, flattened out of its units. */
export function lessonOutlines(course: Course): readonly LessonOutline[] {
  return course.units.flatMap((unit) =>
    unit.lessons.map((lesson) => ({
      lessonId: lesson.id,
      unitId: unit.id,
      stepCount: lesson.steps.length,
    })),
  );
}

/** The lesson with this identifier, or nothing. Identifiers are unique within their kind. */
export function findLesson(course: Course, lessonId: string): Lesson | undefined {
  for (const unit of course.units) {
    for (const lesson of unit.lessons) {
      if (lesson.id === lessonId) return lesson;
    }
  }
  return undefined;
}

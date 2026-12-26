import type { Lesson, Step, Unit } from '../content/index';
import { path, segment } from './diagnostic';
import type { ContentBundle } from './types';

/**
 * One walk of the course, shared by every rule.
 *
 * Rules that each walked the content their own way would drift, and the order a diagnostic carries
 * would stop meaning anything. The counter here is what makes a report read top to bottom.
 */

export interface LessonContext {
  readonly unit: Unit;
  readonly lesson: Lesson;
  readonly path: string;
  readonly order: number;
}

export interface StepContext extends LessonContext {
  readonly step: Step;
  readonly stepPath: string;
}

/** Path of the course itself. */
export function coursePath(bundle: ContentBundle): string {
  return segment('course', bundle.course.id);
}

/** Path of a catalogue entry, which sits outside the course. */
export function cataloguePath(kind: string, id: string): string {
  return path('catalogue', segment(kind, id));
}

/** Catalogue diagnostics sort after the course, since the course is what an author is writing. */
export const CATALOGUE_ORDER_BASE = 1_000_000;

/** Walks units and lessons in order, giving each its path and its place in the report. */
export function* walkLessons(bundle: ContentBundle): Generator<LessonContext> {
  let order = 1;
  for (const unit of bundle.course.units) {
    const unitPath = path(coursePath(bundle), segment('unit', unit.id));
    for (const lesson of unit.lessons) {
      order += 1;
      yield {
        unit,
        lesson,
        path: path(unitPath, segment('lesson', lesson.id)),
        order,
      };
    }
  }
}

/** Walks every step of every lesson, in order. */
export function* walkSteps(bundle: ContentBundle): Generator<StepContext> {
  for (const context of walkLessons(bundle)) {
    for (const step of context.lesson.steps) {
      yield {
        ...context,
        step,
        stepPath: path(context.path, `step ${step.position}`),
      };
    }
  }
}

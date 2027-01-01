import { catalogueFor } from '../content/messages/index';
import { createMessages, type LocaleCode, localise } from '../core/index';
import { courseAddress, lessonAddress, unitAddress } from './addresses';
import { content } from './content';

/**
 * One unit of the course, resolved into plain values for the page that shows it. Spec 016.
 *
 * **Resolved HERE and not in a component**, for the reason spec 004 settled: a client component
 * takes plain values only, because `Messages` holds functions and cannot cross that boundary. This
 * is also the only layer that may read `src/content`.
 *
 * **Every figure on a unit page that depends on the learner is absent from this file**, and that is
 * the point. The catalogue's half -- the unit's name, how many lessons it holds, where each one
 * lives -- is known at build time and is what this returns. The learner's half is read in the
 * browser by the components that need it. Spec 009 put such a derivation in `src/app`, which runs
 * before any learner exists, and shipped a flag that was false for everyone forever; 010, 011 and
 * 014 each recorded the same lesson, and this is the fifth time it is being written down.
 */

export interface UnitLessonRow {
  readonly id: string;
  readonly title: string;
  readonly address: string;
  readonly totalSteps: number;
}

export interface UnitPageContent {
  readonly id: string;
  readonly title: string;
  readonly lessons: readonly UnitLessonRow[];
  readonly backAddress: string;
}

/** Every unit in the course, in the order the course declares them. */
export function everyUnitId(): readonly string[] {
  return content.course.units.map((unit) => unit.id);
}

export function unitPageContent(
  locale: LocaleCode,
  unitId: string,
): UnitPageContent | undefined {
  const unit = content.course.units.find((candidate) => candidate.id === unitId);
  if (unit === undefined) return undefined;
  const messages = createMessages(locale, catalogueFor(locale));
  void messages;
  return {
    id: unit.id,
    title: localise(unit.title, locale),
    lessons: unit.lessons.map((lesson) => ({
      id: lesson.id,
      title: localise(lesson.title, locale),
      address: lessonAddress(locale, lesson.id),
      totalSteps: lesson.steps.length,
    })),
    backAddress: courseAddress(locale),
  };
}

/** Where this unit's own page lives. Re-exported so a caller needs one import, not two. */
export { unitAddress };

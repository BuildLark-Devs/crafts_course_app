import type { LocaleCode } from '../core/index';

/**
 * Where things live on this site.
 *
 * Addresses are this layer's business and nobody else's. The engine answers which step comes next;
 * turning that into `/es/lesson/sugar-rose/step/4` is a property of this website, and a component
 * that built its own would make the engine's answers useless to any other presentation of the same
 * course (research D1).
 *
 * No unit segment. A lesson identifier is already unique within its kind, and putting the unit in
 * the address would break every bookmark the day spec 006 moves a lesson from one unit to another
 * (research D4, contracts/addresses.md).
 */

export function lessonAddress(locale: LocaleCode, lessonId: string): string {
  return `/${locale}/lesson/${lessonId}`;
}

/**
 * A lesson's checkpoint, spec 010.
 *
 * No unit segment, for the reason above. **No question position either**: FR-024 requires that
 * adding or removing a question change no address, and a question is exactly the kind of thing an
 * author adds. `checkpoint` is a fixed segment under the lesson, so it cannot collide with a step,
 * whose segment is `step/` followed by a number.
 */
export function checkpointAddress(locale: LocaleCode, lessonId: string): string {
  return `/${locale}/lesson/${lessonId}/checkpoint`;
}

export function stepAddress(
  locale: LocaleCode,
  lessonId: string,
  position: number,
): string {
  return `/${locale}/lesson/${lessonId}/step/${position}`;
}

/*
  assetAddress used to live here and turned an identifier into a path by appending '.svg'. It was
  correct for one committed placeholder and wrong for photography. Resolution now goes through the
  manifest in src/app/assets.ts, which is where it belongs: nothing assumes an extension (FR-014).
*/

/**
 * The design library, and one occasion within it.
 *
 * Spec 009. The occasion segment is `occasion/` rather than a bare identifier so that a future
 * narrowing with an address of its own cannot collide with an occasion named the same thing.
 */
export function designsAddress(locale: LocaleCode): string {
  return `/${locale}/designs`;
}

/**
 * The final project, one per course.
 *
 * **No parameter, unlike every other localised address here.** There is exactly one final project, so
 * there is nothing to name in the path and no `generateStaticParams` beyond the locales.
 */
export function projectAddress(locale: LocaleCode): string {
  return `/${locale}/project`;
}

/**
 * The course itself. Spec 014.
 *
 * It had no helper until the navigation needed to point at it, because until then nothing linked to
 * the course from anywhere except the course.
 */
export function courseAddress(locale: LocaleCode): string {
  return `/${locale}`;
}

/**
 * The learner's own workshop. Spec 014.
 *
 * **No parameter, exactly like the final project**, and for the same reason: there is one workshop
 * per learner, so there is nothing to name in the path and `generateStaticParams` enumerates the
 * locales and nothing else. It also sits OUTSIDE the lesson subtree on purpose — the page count in
 * `tests/built/built-pages.test.ts` walks `out/{locale}/lesson` and `out/{locale}.html`, so a
 * route placed here leaves that formula untouched, which is what spec 011's project page proved.
 */
export function workshopAddress(locale: LocaleCode): string {
  return `/${locale}/workshop`;
}

export function occasionAddress(locale: LocaleCode, occasionId: string): string {
  return `/${locale}/designs/occasion/${occasionId}`;
}

/**
 * A locale's own web app manifest. Spec 015.
 *
 * One per locale, because a home screen shows one name for one installed origin and this course is
 * bilingual. The entry address has none: it declares no locale, and choosing one for a learner on
 * the page that exists to ask is what FR-007a refuses.
 */
export function manifestAddress(locale: LocaleCode): string {
  return `/${locale}/manifest.webmanifest`;
}

/**
 * One unit of the course. Spec 016, FR-014a.
 *
 * **This does not reverse spec 004, and the clarification question that proposed it said it did.**
 * Spec 004 removed the unit segment from a LESSON's address, because a lesson identifier is unique
 * within its kind and a unit above it would break every bookmark the day a lesson moves between
 * units. `lessonAddress` above is untouched and no lesson address changes.
 *
 * What this adds is a page ABOUT a unit, whose segment names the unit because the unit is the
 * page's subject -- the same shape spec 009 established for `designs/occasion/{id}` and recorded
 * in the same words: a segment naming a thing that can change was removed, and a segment naming
 * the identifier's kind was kept.
 */
export function unitAddress(locale: LocaleCode, unitId: string): string {
  return `/${locale}/unit/${unitId}`;
}

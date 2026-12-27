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

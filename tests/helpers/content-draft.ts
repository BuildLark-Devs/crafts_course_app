import { expect } from 'vitest';
import type {
  AssetManifest,
  Catalogue,
  ContentBundle,
  Course,
  Diagnostic,
} from '../../src/core/index';
import { renderReport, validateContent } from '../../src/core/index';
import { assets, catalogue, course } from '../fixtures/sample-course';

/**
 * Taking the valid fixture apart, one defect at a time.
 *
 * Shared by the structural and the safety cases so both break content the same way, and so a
 * change to the fixture's shape surfaces in one place rather than two.
 */

/**
 * A deeply mutable view of the content.
 *
 * The vocabulary is readonly by design, which is right for content and inconvenient for a test
 * whose whole job is to corrupt a copy. Unwrapping it once here beats scattering casts through
 * every case, where they would also hide a genuine type error.
 */
export type Mutable<T> = T extends readonly (infer U)[]
  ? Mutable<U>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

export interface Draft {
  course: Mutable<Course>;
  catalogue: Mutable<Catalogue>;
  assets: Mutable<AssetManifest>;
}

/** Deep clone, so a defect in one case cannot leak into another. */
export function mutate(change: (draft: Draft) => void): ContentBundle {
  const draft = structuredClone({ course, catalogue, assets }) as unknown as Draft;
  change(draft);
  return draft as unknown as ContentBundle;
}

/**
 * The item at an index, or a clear failure.
 *
 * Every index used below points at something the fixture is required to have, so a missing one
 * means the fixture changed and the case no longer tests what it claims. Saying that is more
 * useful than a non-null assertion reporting "cannot read property of undefined".
 */
export function at<T>(items: readonly T[], index: number, what: string): T {
  const item = items[index];
  if (item === undefined)
    throw new Error(`the fixture must have ${what} at index ${index}`);
  return item;
}

export function firstUnit(draft: Draft): Mutable<Course>['units'][number] {
  return at(draft.course.units, 0, 'a unit');
}

export function lessonAt(
  draft: Draft,
  index: number,
): Mutable<Course>['units'][number]['lessons'][number] {
  return at(firstUnit(draft).lessons, index, 'a lesson');
}

export function decorationAt(
  draft: Draft,
  index: number,
): Mutable<Catalogue>['decorations'][number] {
  return at(draft.catalogue.decorations, index, 'a decoration');
}

/** Asserts the rule fires exactly once and that its rendered message names everything required. */
export function expectRule(
  bundle: ContentBundle,
  rule: string,
  mustName: readonly string[],
): Diagnostic {
  const found = validateContent(bundle).filter((diagnostic) => diagnostic.rule === rule);
  expect(found, `expected ${rule} to fire`).toHaveLength(1);
  const diagnostic = at(found, 0, 'a diagnostic');
  const rendered = renderReport([diagnostic]);
  for (const name of mustName) {
    expect(rendered, `${rule} must name ${name}`).toContain(name);
  }
  return diagnostic;
}

/** Asserts that nothing at all is wrong. */
export function expectNoErrors(bundle: ContentBundle): void {
  const errors = validateContent(bundle).filter((d) => d.severity === 'error');
  expect(errors, renderReport(errors)).toEqual([]);
}

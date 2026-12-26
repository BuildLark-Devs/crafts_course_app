import type { Catalogue, Course } from '../content/index';
import type { Diagnostic } from './diagnostic';

/**
 * The validator.
 *
 * Pure: same input, same diagnostics. No file access, no clock, no network (contract C5). It is
 * called from `src/app` while composing the course, so a malformed course fails the build, and
 * from a test, so it fails the test gate too (research D4).
 */

/** A course and everything its references resolve against. */
export interface ContentBundle {
  readonly course: Course;
  readonly catalogue: Catalogue;
}

/** One rule. Returns every violation it finds, in the order it walked the content. */
export type Rule = (bundle: ContentBundle) => readonly Diagnostic[];

const RULES: readonly Rule[] = [];

/**
 * Runs every rule and returns every diagnostic, not the first.
 *
 * An author fixing content one build at a time is the failure mode this avoids: a run that stops
 * at the first problem turns a ten-minute correction into ten builds.
 *
 * Output is sorted by position in the course so it reads in the order an author would walk it,
 * rather than grouped by whichever rule happened to run first.
 */
export function validateContent(bundle: ContentBundle): readonly Diagnostic[] {
  return RULES.flatMap((rule) => rule(bundle)).sort((a, b) => a.order - b.order);
}

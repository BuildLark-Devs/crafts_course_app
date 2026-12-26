import type { Catalogue, Course } from '../content/index';
import type { Diagnostic } from './diagnostic';

/**
 * The types a rule needs.
 *
 * These live apart from the validator because the validator imports every rule and every rule
 * needs these types. Declaring them in `validate.ts` made that a cycle, which dependency-cruiser
 * refuses and which is a real smell rather than a tooling complaint: a module should not need its
 * own consumers in order to be understood.
 */

/** A course and everything its references resolve against. */
export interface ContentBundle {
  readonly course: Course;
  readonly catalogue: Catalogue;
}

/** One rule. Returns every violation it finds, in the order it walked the content. */
export type Rule = (bundle: ContentBundle) => readonly Diagnostic[];

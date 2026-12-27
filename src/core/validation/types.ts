import type { AssetManifest } from '../content/asset';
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
  /**
   * What the repository actually holds.
   *
   * Required, not optional. An optional manifest would let a bundle be built without one and the
   * asset rule would then pass by examining nothing — the way `engine-craft-free` passed for three
   * specs by scanning an empty directory. A required field makes forgetting it a compile error.
   */
  readonly assets: AssetManifest;
}

/** One rule. Returns every violation it finds, in the order it walked the content. */
export type Rule = (bundle: ContentBundle) => readonly Diagnostic[];

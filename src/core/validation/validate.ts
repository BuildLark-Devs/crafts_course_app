import type { Diagnostic } from './diagnostic';
import { assetRules } from './rules/assets';
import { checkpointRules } from './rules/checkpoints';
import { edibilityRules } from './rules/edibility';
import { hazardRules } from './rules/hazards';
import { numberRules } from './rules/numbers';
import { orderingRules } from './rules/ordering';
import { referenceRules } from './rules/references';
import { structureRules } from './rules/structure';
import { usageRules } from './rules/usage';
import type { ContentBundle, Rule } from './types';

/**
 * The validator.
 *
 * Pure: same input, same diagnostics. No file access, no clock, no network (contract C5). It is
 * called from `src/app` while composing the course, so a malformed course fails the build, and
 * from a test, so it fails the test gate too (research D4).
 */
const RULES: readonly Rule[] = [
  ...structureRules,
  ...referenceRules,
  ...orderingRules,
  ...numberRules,
  ...edibilityRules,
  ...hazardRules,
  ...usageRules,
  ...assetRules,
  ...checkpointRules,
];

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

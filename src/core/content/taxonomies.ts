/**
 * The closed taxonomies.
 *
 * A closed set in `core` is wrong when its members are craft knowledge and right when they are
 * craft-agnostic vocabulary the engine must reason about (research D7). None of the three below
 * says anything about fondant or cold porcelain.
 */

/** How demanding a lesson or unit is. The order is part of the contract. */
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

/**
 * Difficulties from least to most demanding. Exported so the engine compares without rebuilding
 * the order from a union's declaration order, which is not a thing a union guarantees.
 */
export const DIFFICULTY_ORDER: readonly Difficulty[] = [
  'beginner',
  'intermediate',
  'advanced',
];

/** Compares two difficulties. Negative when `a` is easier, positive when harder, zero when equal. */
export function compareDifficulty(a: Difficulty, b: Difficulty): number {
  return DIFFICULTY_ORDER.indexOf(a) - DIFFICULTY_ORDER.indexOf(b);
}

/**
 * What can hurt a learner in a step. These three are the ones constitution principle VI names.
 * They are physical facts, not craft knowledge: a wire is a wire in any craft.
 */
export type Hazard = 'heat' | 'blade' | 'wire';

/** Units a quantity may be expressed in. Metric, because that is how the materials are sold. */
export type UnitOfMeasure = 'g' | 'ml' | 'cm' | 'unit';

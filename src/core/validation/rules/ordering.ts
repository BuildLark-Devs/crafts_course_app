import type { Diagnostic } from '../diagnostic';
import type { ContentBundle, Rule } from '../types';
import { walkLessons } from '../walk';

/**
 * Step order.
 *
 * A learner follows steps in the order they are numbered. An ambiguous order is a defect, not a
 * presentation problem to be papered over by sorting at render time.
 */
const stepOrder: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];

  for (const { lesson, path: where, order } of walkLessons(bundle)) {
    const positions = lesson.steps.map((step) => step.position);
    const seen = new Set<number>();

    for (const position of positions) {
      if (seen.has(position)) {
        found.push({
          rule: 'R-STEP-ORDER',
          path: where,
          message: `lesson "${lesson.id}" has more than one step at position ${position}.`,
          severity: 'error',
          order,
        });
      }
      seen.add(position);
    }

    for (let expected = 1; expected <= positions.length; expected += 1) {
      if (!seen.has(expected)) {
        found.push({
          rule: 'R-STEP-ORDER',
          path: where,
          message: `lesson "${lesson.id}" has no step at position ${expected}; positions must start at 1 and leave no gaps.`,
          severity: 'error',
          order,
        });
      }
    }
  }

  return found;
};

export const orderingRules: readonly Rule[] = [stepOrder];

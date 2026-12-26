import type { Diagnostic } from '../diagnostic';
import type { ContentBundle, Rule } from '../types';
import { walkSteps } from '../walk';

/**
 * A step that involves heat, a blade or wire carries its precaution.
 *
 * The type system already refuses such a step in typed content: `Step` is a discriminated union
 * where declaring a hazard makes `precaution` required (research D2). This rule is the backstop
 * for content assembled past that path, and the place the obligation is stated once where an
 * author can read it.
 *
 * Constitution principle VI also requires the precaution to come *before* the step. That is
 * carried by the model rather than by this rule: `precaution` is a field of its own, so a
 * presentation layer cannot bury it inside or after the instruction.
 */
const hazardNeedsPrecaution: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];

  for (const context of walkSteps(bundle)) {
    const { step } = context;
    if (step.hazards.length === 0) continue;

    const precaution = step.precaution;
    if (precaution === undefined || precaution.trim().length === 0) {
      found.push({
        rule: 'R-HAZARD-NO-PRECAUTION',
        path: context.stepPath,
        message: `step ${step.position} of lesson "${context.lesson.id}" involves ${step.hazards.join(' and ')} and carries no precaution.`,
        severity: 'error',
        order: context.order,
      });
    }
  }

  return found;
};

export const hazardRules: readonly Rule[] = [hazardNeedsPrecaution];

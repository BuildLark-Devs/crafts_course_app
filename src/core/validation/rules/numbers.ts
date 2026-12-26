import type { Diagnostic } from '../diagnostic';
import type { ContentBundle, Rule } from '../types';
import { walkLessons, walkSteps } from '../walk';

/**
 * Quantities and times.
 *
 * Zero grams of fondant is not a requirement, and a lesson that takes no time is not a lesson.
 * Both are far more likely to be a missing value than an intended one.
 */
const positiveNumbers: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];

  for (const { lesson, path: where, order } of walkLessons(bundle)) {
    if (lesson.estimatedMinutes <= 0) {
      found.push({
        rule: 'R-NONPOSITIVE-TIME',
        path: where,
        message: `lesson "${lesson.id}" is estimated at ${lesson.estimatedMinutes} minutes.`,
        severity: 'error',
        order,
      });
    }

    for (const required of lesson.materials) {
      const quantity = required.quantity;
      if (quantity !== undefined && quantity.amount <= 0) {
        found.push({
          rule: 'R-NONPOSITIVE-QUANTITY',
          path: where,
          message: `lesson "${lesson.id}" requires ${quantity.amount} ${quantity.unit} of material "${required.material}". Omit the quantity to mean "as needed".`,
          severity: 'error',
          order,
        });
      }
    }
  }

  for (const context of walkSteps(bundle)) {
    const duration = context.step.durationMinutes;
    if (duration !== undefined && duration <= 0) {
      found.push({
        rule: 'R-NONPOSITIVE-TIME',
        path: context.stepPath,
        message: `step ${context.step.position} of lesson "${context.lesson.id}" lasts ${duration} minutes.`,
        severity: 'error',
        order: context.order,
      });
    }
  }

  return found;
};

export const numberRules: readonly Rule[] = [positiveNumbers];

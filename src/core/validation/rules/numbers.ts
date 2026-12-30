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

/**
 * How much paper a template claims.
 *
 * 184 by 254 millimetres is the area printable on **both** A4 (210 x 297) and US Letter
 * (215.9 x 279.4) at a 12.7 mm margin: A4's width and Letter's height, less the margin, rounded
 * down because a template that exactly fills the margin is one driver away from being clipped.
 *
 * A template larger than that is refused rather than scaled. Scaling forfeits the only thing a
 * template is for, and tiling would need registration marks and a way to align them, which is a
 * different feature and not this one (FR-025, FR-027).
 */
export const MAX_TEMPLATE_WIDTH_MM = 184;
export const MAX_TEMPLATE_HEIGHT_MM = 254;

const templateSizes: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];

  for (const [index, template] of bundle.catalogue.templates.entries()) {
    const where = `catalogue.templates[${index}]`;

    for (const [field, value] of [
      ['widthMm', template.widthMm],
      ['heightMm', template.heightMm],
    ] as const) {
      if (!Number.isInteger(value) || value <= 0) {
        found.push({
          rule: 'R-NONPOSITIVE-SIZE',
          path: where,
          message: `template "${template.id}" declares ${field} of ${value}. A template's size in millimetres must be a whole number greater than zero: it is how much paper the drawing occupies.`,
          severity: 'error',
          order: index,
        });
      }
    }

    if (template.widthMm > MAX_TEMPLATE_WIDTH_MM) {
      found.push({
        rule: 'R-TEMPLATE-TOO-LARGE',
        path: where,
        message: `template "${template.id}" is ${template.widthMm} mm wide and the limit is ${MAX_TEMPLATE_WIDTH_MM} mm, which is what fits on both A4 and US Letter at a 12.7 mm margin. A template is never scaled to fit: scaling forfeits the only thing a template is for.`,
        severity: 'error',
        order: index,
      });
    }

    if (template.heightMm > MAX_TEMPLATE_HEIGHT_MM) {
      found.push({
        rule: 'R-TEMPLATE-TOO-LARGE',
        path: where,
        message: `template "${template.id}" is ${template.heightMm} mm tall and the limit is ${MAX_TEMPLATE_HEIGHT_MM} mm, which is what fits on both A4 and US Letter at a 12.7 mm margin. A template is never scaled to fit: scaling forfeits the only thing a template is for.`,
        severity: 'error',
        order: index,
      });
    }
  }

  return found;
};

export const numberRules: readonly Rule[] = [positiveNumbers, templateSizes];

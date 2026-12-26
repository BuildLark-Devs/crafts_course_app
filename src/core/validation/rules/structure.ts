import type { Diagnostic } from '../diagnostic';
import { path, segment } from '../diagnostic';
import type { ContentBundle, Rule } from '../types';
import {
  CATALOGUE_ORDER_BASE,
  cataloguePath,
  coursePath,
  walkLessons,
  walkSteps,
} from '../walk';

/**
 * Structural completeness: containers that teach nothing, and required text that says nothing.
 *
 * An empty container is more likely an authoring accident than an intention, and whitespace is not
 * a title.
 */

function blank(text: string): boolean {
  return text.trim().length === 0;
}

const emptyContainers: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];

  if (bundle.course.units.length === 0) {
    found.push({
      rule: 'R-EMPTY-COURSE',
      path: coursePath(bundle),
      message: `course "${bundle.course.id}" contains no units, so it teaches nothing.`,
      severity: 'error',
      order: 0,
    });
  }

  let order = 1;
  for (const unit of bundle.course.units) {
    order += 1;
    if (unit.lessons.length === 0) {
      found.push({
        rule: 'R-EMPTY-UNIT',
        path: path(coursePath(bundle), segment('unit', unit.id)),
        message: `unit "${unit.id}" contains no lessons.`,
        severity: 'error',
        order,
      });
    }
  }

  for (const context of walkLessons(bundle)) {
    if (context.lesson.steps.length === 0) {
      found.push({
        rule: 'R-EMPTY-LESSON',
        path: context.path,
        message: `lesson "${context.lesson.id}" has no steps, so it teaches nothing.`,
        severity: 'error',
        order: context.order,
      });
    }
    if (context.lesson.materials.length === 0) {
      found.push({
        rule: 'R-NO-MATERIAL',
        path: context.path,
        message: `lesson "${context.lesson.id}" requires no material.`,
        severity: 'error',
        order: context.order,
      });
    }
  }

  return found;
};

const emptyText: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];
  const note = (rule: string, where: string, what: string, order: number): void => {
    found.push({ rule, path: where, message: what, severity: 'error', order });
  };

  if (blank(bundle.course.title) || blank(bundle.course.description)) {
    note(
      'R-EMPTY-TEXT',
      coursePath(bundle),
      `course "${bundle.course.id}" has an empty title or description.`,
      0,
    );
  }

  for (const context of walkLessons(bundle)) {
    if (blank(context.lesson.title) || blank(context.lesson.objective)) {
      note(
        'R-EMPTY-TEXT',
        context.path,
        `lesson "${context.lesson.id}" has an empty title or objective.`,
        context.order,
      );
    }
  }

  for (const context of walkSteps(bundle)) {
    if (blank(context.step.instruction)) {
      note(
        'R-EMPTY-TEXT',
        context.stepPath,
        `step ${context.step.position} of lesson "${context.lesson.id}" has an empty instruction.`,
        context.order,
      );
    }
  }

  return found;
};

const catalogueCompleteness: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];
  let order = CATALOGUE_ORDER_BASE;

  for (const decoration of bundle.catalogue.decorations) {
    order += 1;
    if (decoration.materials.length === 0) {
      found.push({
        rule: 'R-NO-MATERIAL',
        path: cataloguePath('decoration', decoration.id),
        message: `decoration "${decoration.id}" is made from no material, so it has no edibility to inherit.`,
        severity: 'error',
        order,
      });
    }
    if (decoration.occasions.length === 0) {
      found.push({
        rule: 'R-NO-OCCASION',
        path: cataloguePath('decoration', decoration.id),
        message: `decoration "${decoration.id}" suits no occasion, so nothing could ever show it.`,
        severity: 'error',
        order,
      });
    }
  }

  for (const template of bundle.catalogue.templates) {
    order += 1;
    if (blank(template.asset)) {
      found.push({
        rule: 'R-EMPTY-ASSET',
        path: cataloguePath('template', template.id),
        message: `template "${template.id}" names no asset.`,
        severity: 'error',
        order,
      });
    }
  }

  return found;
};

export const structureRules: readonly Rule[] = [
  emptyContainers,
  emptyText,
  catalogueCompleteness,
];

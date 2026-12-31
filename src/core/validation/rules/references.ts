import type { Diagnostic } from '../diagnostic';
import type { ContentBundle, Rule } from '../types';
import { CATALOGUE_ORDER_BASE, cataloguePath, walkLessons } from '../walk';

/**
 * Identifier uniqueness and reference resolution.
 *
 * These are the two things the type system cannot do, because both follow an identifier to another
 * item and a type cannot follow a reference (research D2).
 */

interface Kind {
  readonly kind: string;
  readonly ids: readonly string[];
}

function kindsOf(bundle: ContentBundle): readonly Kind[] {
  const lessons: string[] = [];
  const units: string[] = [];
  for (const unit of bundle.course.units) {
    units.push(unit.id);
    for (const lesson of unit.lessons) lessons.push(lesson.id);
  }
  return [
    { kind: 'craft', ids: bundle.catalogue.crafts.map((item) => item.id) },
    { kind: 'occasion', ids: bundle.catalogue.occasions.map((item) => item.id) },
    { kind: 'material', ids: bundle.catalogue.materials.map((item) => item.id) },
    { kind: 'tool', ids: bundle.catalogue.tools.map((item) => item.id) },
    { kind: 'template', ids: bundle.catalogue.templates.map((item) => item.id) },
    { kind: 'decoration', ids: bundle.catalogue.decorations.map((item) => item.id) },
    { kind: 'unit', ids: units },
    { kind: 'lesson', ids: lessons },
  ];
}

const uniqueIds: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];
  let order = CATALOGUE_ORDER_BASE;

  for (const { kind, ids } of kindsOf(bundle)) {
    const seen = new Map<string, number>();
    for (const id of ids) seen.set(id, (seen.get(id) ?? 0) + 1);
    for (const [id, count] of seen) {
      if (count > 1) {
        order += 1;
        found.push({
          rule: 'R-DUP-ID',
          path: cataloguePath(kind, id),
          // Naming the count matters: an author who sees "twice" knows to look for one twin.
          message: `${count} items of kind ${kind} share the identifier "${id}". Identifiers must be unique within their kind.`,
          severity: 'error',
          order,
        });
      }
    }
  }

  return found;
};

const resolvableReferences: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];
  const defined = new Map<string, ReadonlySet<string>>();
  for (const { kind, ids } of kindsOf(bundle)) defined.set(kind, new Set(ids));

  const check = (
    kind: string,
    id: string,
    where: string,
    byWhom: string,
    order: number,
  ): void => {
    if (defined.get(kind)?.has(id)) return;
    found.push({
      rule: 'R-DANGLING-REF',
      path: where,
      message: `${byWhom} refers to ${kind} "${id}", which no ${kind} defines.`,
      severity: 'error',
      order,
    });
  };

  for (const context of walkLessons(bundle)) {
    const { lesson, path: where, order } = context;
    const byWhom = `lesson "${lesson.id}"`;
    check('craft', lesson.craft, where, byWhom, order);
    for (const required of lesson.materials) {
      check('material', required.material, where, `${byWhom} requires`, order);
      for (const substitute of required.substitutes) {
        check('material', substitute, where, `${byWhom} offers substitute`, order);
      }
    }
    for (const tool of lesson.tools) check('tool', tool, where, byWhom, order);
    for (const template of lesson.templates)
      check('template', template, where, byWhom, order);
    for (const produced of lesson.produces) {
      check('decoration', produced, where, `${byWhom} produces`, order);
    }
  }

  let order = CATALOGUE_ORDER_BASE;
  for (const decoration of bundle.catalogue.decorations) {
    order += 1;
    const where = cataloguePath('decoration', decoration.id);
    const byWhom = `decoration "${decoration.id}"`;
    check('craft', decoration.craft, where, byWhom, order);
    for (const material of decoration.materials) {
      check('material', material, where, `${byWhom} is made from`, order);
    }
    for (const occasion of decoration.occasions) {
      check('occasion', occasion, where, `${byWhom} suits`, order);
    }
  }

  /*
   * Spec 011: the final project's checklist and what it produces.
   *
   * **No new rule was needed, which was a surprise.** `kindsOf` above already registers `lesson`
   * and `decoration` as kinds, so growing this loop covers both halves of FR-004 — a checklist item
   * naming a lesson the course does not have, and a produced decoration the catalogue does not
   * declare. A separate `R-CHECKLIST-LESSON-UNKNOWN` would have been a second rule saying what this
   * one already says.
   */
  {
    const project = bundle.course.finalProject;
    const where = `course "${bundle.course.id}".finalProject`;
    const byWhom = `final project "${project.id}"`;
    for (const item of project.checklist) {
      check('lesson', item.lesson, where, `${byWhom} draws on`, CATALOGUE_ORDER_BASE);
    }
    for (const produced of project.produces) {
      check('decoration', produced, where, `${byWhom} produces`, CATALOGUE_ORDER_BASE);
    }
  }

  for (const { lesson, path, order: lessonOrder } of walkLessons(bundle)) {
    for (const step of lesson.steps) {
      if (step.template === undefined) continue;
      check(
        'template',
        step.template,
        `${path}.steps[${step.position}]`,
        `step ${step.position} of lesson "${lesson.id}" offers`,
        lessonOrder,
      );
    }
  }

  for (const template of bundle.catalogue.templates) {
    order += 1;
    check(
      'decoration',
      template.decoration,
      cataloguePath('template', template.id),
      `template "${template.id}" is for`,
      order,
    );
  }

  return found;
};

/**
 * A step may only offer a sheet for what its own lesson makes.
 *
 * The type system cannot see this: a step names a template identifier, and a type cannot follow it
 * to a decoration and ask whether this lesson produces it. Without the rule a step could hand a
 * learner another lesson's outline, which no reader would notice and which would send them cutting
 * the wrong shape.
 *
 * Checked separately from `resolvableReferences` because it is not a dangling reference: the
 * template exists, the decoration exists, and they belong to somebody else.
 */
const templatesMatchTheirLesson: Rule = (
  bundle: ContentBundle,
): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];
  const forDecoration = new Map(
    bundle.catalogue.templates.map((template) => [template.id, template.decoration]),
  );

  for (const { lesson, path, order } of walkLessons(bundle)) {
    for (const step of lesson.steps) {
      const named = step.template;
      if (named === undefined) continue;
      const decoration = forDecoration.get(named);
      // A template nothing declares is R-DANGLING-REF's business, not this rule's.
      if (decoration === undefined || lesson.produces.includes(decoration)) continue;
      found.push({
        rule: 'R-TEMPLATE-NOT-FOR-LESSON',
        path: `${path}.steps[${step.position}]`,
        message: `step ${step.position} of lesson "${lesson.id}" offers template "${named}", which is for decoration "${decoration}". That lesson produces ${lesson.produces.map((id) => `"${id}"`).join(', ')}.`,
        severity: 'error',
        order,
      });
    }
  }

  return found;
};

/**
 * A decoration no lesson produces.
 *
 * **A new rule rather than an extension of `W-UNUSED-DEFINITION`, for two separate reasons.** That
 * rule does not cover decorations at all: it walks the lessons collecting used materials, tools and
 * templates, and reports catalogue entries nothing requires for those three kinds only. Its one loop
 * over decorations reads their materials and reports nothing. So a decoration nothing produces was
 * invisible to every rule in this directory. And it is a *warning*, where FR-006 requires the build
 * to refuse — so extending it could not have satisfied the requirement whatever else it did.
 *
 * It lives here rather than in `structure.ts` because this is a relationship between the course and
 * the catalogue, exactly like `R-TEMPLATE-NOT-FOR-LESSON` above it. A structure rule reads one
 * entity; this one needs the course walked.
 *
 * The name matches the field it reads, `produces`, so that somebody grepping for the failure finds
 * the declaration that causes it.
 */
const decorationsAreProduced: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const produced = new Set<string>();
  for (const { lesson } of walkLessons(bundle)) {
    for (const decoration of lesson.produces) produced.add(decoration);
  }

  /*
   * **Spec 011's final project is deliberately NOT a producer here, and must never become one.**
   *
   * This rule's message says a learner cannot make what nothing *teaches*. A final project teaches
   * nothing — it is what a learner attempts once the lessons are behind them — so adding
   * `bundle.course.finalProject.produces` to the set above would let a decoration that only the
   * final project names pass a rule whose entire purpose is that no lesson teaches it. The project
   * referring to a decoration the catalogue does not declare is a different failure and is
   * `R-DANGLING-REF`'s, below.
   */

  const found: Diagnostic[] = [];
  let order = CATALOGUE_ORDER_BASE;
  for (const decoration of bundle.catalogue.decorations) {
    if (produced.has(decoration.id)) continue;
    order += 1;
    found.push({
      rule: 'R-DECORATION-NOT-PRODUCED',
      path: cataloguePath('decoration', decoration.id),
      message: `decoration "${decoration.id}" is defined and no lesson produces it. A learner cannot make what nothing teaches, so it must not reach the design library.`,
      severity: 'error',
      order,
    });
  }

  return found;
};

/**
 * Two worked examples of one project may not share an identifier.
 *
 * **No requirement asks for this**, and that is said here rather than hidden: it was added by the
 * plan, not by the specification, because two examples sharing an identifier collide as list keys
 * and as fragment targets, and spec 010's `R-DUPLICATE-OPTION` and `R-DUPLICATE-QUESTION` are the
 * precedent for refusing exactly that. It is in plan.md's deviation table so the maintainer can
 * strike it rather than discover it.
 */
const examplesAreDistinct: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const project = bundle.course.finalProject;
  const seen = new Set<string>();
  const found: Diagnostic[] = [];

  for (const [index, example] of project.examples.entries()) {
    if (seen.has(example.id)) {
      found.push({
        rule: 'R-DUPLICATE-EXAMPLE',
        path: `course "${bundle.course.id}".finalProject`,
        message: `final project "${project.id}" declares two worked examples with the identifier "${example.id}". An identifier must be unique within its project.`,
        severity: 'error',
        order: CATALOGUE_ORDER_BASE + index,
      });
    }
    seen.add(example.id);
  }

  return found;
};

export const referenceRules: readonly Rule[] = [
  uniqueIds,
  resolvableReferences,
  templatesMatchTheirLesson,
  decorationsAreProduced,
  examplesAreDistinct,
];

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

  return found;
};

export const referenceRules: readonly Rule[] = [uniqueIds, resolvableReferences];

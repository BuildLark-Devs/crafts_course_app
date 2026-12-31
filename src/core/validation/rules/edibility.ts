import type { Diagnostic } from '../diagnostic';
import type { ContentBundle, Rule } from '../types';
import { CATALOGUE_ORDER_BASE, cataloguePath, walkLessons } from '../walk';

/**
 * Constitution principle VI, as rules a build can check.
 *
 * Fondant and cold porcelain are worked with the same hands, the same tools and often the same
 * techniques, and they look alike on a finished cake. One is food and one is not. These rules
 * exist because that distinction cannot be left to an author's memory or a reviewer's attention.
 *
 * Both rules cross an identifier, which is why they are here and not in the type system: a type
 * cannot follow a reference from a decoration to the materials it names (research D2).
 */

/** Builds a lookup of which materials are edible, by identifier. */
function edibilityOf(bundle: ContentBundle): ReadonlyMap<string, boolean> {
  return new Map(
    bundle.catalogue.materials.map((material) => [material.id, material.edible]),
  );
}

/**
 * A decoration marked edible may use no material declared inedible.
 *
 * The reverse is always allowed: a decoration marked inedible passes whatever it is made of,
 * because an author may be more cautious than the materials require, never less.
 */
const edibleFromInedible: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const edible = edibilityOf(bundle);
  const found: Diagnostic[] = [];
  let order = CATALOGUE_ORDER_BASE;

  for (const decoration of bundle.catalogue.decorations) {
    order += 1;
    if (!decoration.edible) continue;

    for (const materialId of decoration.materials) {
      // An unknown material is R-DANGLING-REF's business, not ours.
      if (edible.get(materialId) === false) {
        found.push({
          rule: 'R-EDIBLE-FROM-INEDIBLE',
          path: cataloguePath('decoration', decoration.id),
          message: `decoration "${decoration.id}" is marked edible but is made from material "${materialId}", which is declared inedible.`,
          severity: 'error',
          order,
        });
      }
    }
  }

  return found;
};

/**
 * A substitution may not change whether the result can be eaten, and may not name what it replaces.
 *
 * Offering cold porcelain in place of fondant is the swap principle VI exists to prevent: the two
 * behave alike under the hands and differ entirely at the table.
 */
const substitutions: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const edible = edibilityOf(bundle);
  const found: Diagnostic[] = [];

  for (const { lesson, path: where, order } of walkLessons(bundle)) {
    for (const required of lesson.materials) {
      const replacedEdible = edible.get(required.material);

      for (const substitute of required.substitutes) {
        if (substitute === required.material) {
          found.push({
            rule: 'R-SUBSTITUTE-SELF',
            path: where,
            message: `lesson "${lesson.id}" offers material "${substitute}" as a substitute for itself, which states nothing.`,
            severity: 'error',
            order,
          });
          continue;
        }

        const substituteEdible = edible.get(substitute);
        if (replacedEdible === undefined || substituteEdible === undefined) continue;

        if (substituteEdible !== replacedEdible) {
          const inedible = substituteEdible ? required.material : substitute;
          found.push({
            rule: 'R-SUBSTITUTE-EDIBILITY',
            path: where,
            message: `lesson "${lesson.id}" offers material "${substitute}" in place of material "${required.material}", but material "${inedible}" is declared inedible. A substitution may not change whether the result can be eaten.`,
            severity: 'error',
            order,
          });
        }
      }
    }
  }

  return found;
};

/**
 * A final project marked edible may produce no decoration declared inedible.
 *
 * One hop, not two. `R-EDIBLE-FROM-INEDIBLE` above already establishes each decoration's `edible`
 * against its own materials, so this rule reads the decoration's declared flag rather than walking
 * its materials again. Composing beats duplicating: if the material rule is ever widened, this one
 * inherits the widening.
 *
 * The reverse is always allowed, as everywhere else in this file: a project marked inedible passes
 * whatever it produces, because an author may be more cautious than the materials require, never
 * less (FR-006, SC-005).
 */
const projectEdibleFromInedible: Rule = (
  bundle: ContentBundle,
): readonly Diagnostic[] => {
  const project = bundle.course.finalProject;
  if (!project.edible) return [];

  const edibleDecoration = new Map(
    bundle.catalogue.decorations.map((decoration) => [decoration.id, decoration.edible]),
  );

  const found: Diagnostic[] = [];
  for (const [index, produced] of project.produces.entries()) {
    // A decoration the catalogue does not declare is R-DANGLING-REF's business, not ours.
    if (edibleDecoration.get(produced) === false) {
      found.push({
        rule: 'R-PROJECT-EDIBLE-FROM-INEDIBLE',
        path: `course "${bundle.course.id}".finalProject`,
        message: `final project "${project.id}" is marked edible but produces decoration "${produced}", which is declared inedible.`,
        severity: 'error',
        order: CATALOGUE_ORDER_BASE + index,
      });
    }
  }

  return found;
};

export const edibilityRules: readonly Rule[] = [
  edibleFromInedible,
  substitutions,
  projectEdibleFromInedible,
];

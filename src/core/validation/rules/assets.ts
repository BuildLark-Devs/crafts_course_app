import type { AssetManifest } from '../../content/asset';
import type { Diagnostic } from '../diagnostic';
import type { ContentBundle, Rule } from '../types';
import { CATALOGUE_ORDER_BASE, cataloguePath, walkLessons, walkSteps } from '../walk';

/**
 * Content may only name an asset the repository actually holds.
 *
 * The type system cannot do this: an asset reference is an identifier, and a type cannot follow an
 * identifier to a file. So the build does. A step pointing at a picture that is not there would
 * otherwise reach a learner as a broken image, and a broken image in a step that shows a cut is
 * worse than a missing one.
 */

function declaredIds(assets: AssetManifest): ReadonlySet<string> {
  return new Set(assets.map((entry) => entry.id));
}

const assetsExist: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];
  const declared = declaredIds(bundle.assets);

  /** Both the asset and whatever referred to it, because one without the other is a hunt. */
  const check = (asset: string, where: string, order: number): void => {
    if (!declared.has(asset)) {
      found.push({
        rule: 'R-UNKNOWN-ASSET',
        severity: 'error',
        order,
        path: where,
        message:
          `names the asset "${asset}", which is in no manifest entry. ` +
          `Declared assets: ${[...declared].sort().join(', ') || '(none)'}. ` +
          `Generate the file with the imagery tool, or correct the identifier.`,
      });
    }
  };

  let order = CATALOGUE_ORDER_BASE;
  for (const template of bundle.catalogue.templates) {
    order += 1;
    check(template.asset, cataloguePath('template', template.id), order);
  }

  // walkSteps rather than a walk of its own: a rule that walked the content its own way would drift
  // from the others, and the order a diagnostic carries is what sorts the report.
  // Covers before steps. A lesson's cover is an asset reference like any other, and a rule that
  // checked only steps would let a broken cover through — the kind of gap that makes a check look
  // thorough while examining less than it appears to (spec 006).
  for (const { lesson, path, order } of walkLessons(bundle)) {
    check(lesson.cover.asset, `${path}.cover`, order);
  }

  /*
   * Decorations, since spec 009 gave each one a picture.
   *
   * **This is the second time this gap has been found in this one rule, for the same reason.**
   * The comment above records that covers were added because a rule checking only steps would
   * let a broken cover through. One specification later a decoration gained a picture and this
   * rule did not grow with it: the build accepted a decoration whose image named an asset
   * nothing declared, and every gate was green. Found by breaking it on purpose, not by reading.
   *
   * The lesson is not about covers or decorations. It is that this rule enumerates reference
   * sites, so **every new asset reference anywhere in the model is a new loop here**, and
   * nothing in the type system will ever say so.
   */
  for (const decoration of bundle.catalogue.decorations) {
    order += 1;
    check(decoration.image.asset, cataloguePath('decoration', decoration.id), order);
  }

  for (const { step, stepPath, order } of walkSteps(bundle)) {
    if (step.image !== undefined) check(step.image.asset, stepPath, order);
  }

  /*
   * A comparison question's two pictures, since spec 010 gave a checkpoint one.
   *
   * **This is the third time, and the comment above predicted it exactly.** It says the lesson is
   * not about covers or decorations but that this rule enumerates reference sites, so every new
   * asset reference anywhere in the model is a new loop here and nothing in the type system will
   * ever say so. Spec 010 added one and wrote this loop in the same phase rather than finding out
   * later; the third occurrence is recorded here instead of being fixed quietly, because three is
   * the point at which "we keep forgetting" stops being an anecdote.
   *
   * **Until the pictures exist, this loop examines nothing**, which is the state three earlier
   * checks passed in. It is written here rather than with them because the rule must be ready for
   * the content and not the other way round, but it proves nothing yet: the task that points a
   * comparison picture at an asset nothing declares, and watches this fire, is in the phase that
   * generates them. Said plainly here so that a green gate in between is not mistaken for evidence.
   */
  for (const { lesson, path, order } of walkLessons(bundle)) {
    for (const question of lesson.checkpoint.questions) {
      if (question.kind !== 'comparison') continue;
      for (const option of question.options) {
        check(
          option.image.asset,
          `${path}.checkpoint › question "${question.id}" › option "${option.id}"`,
          order,
        );
      }
    }
  }

  /*
   * Spec 011: the final project's picture and every worked example's.
   *
   * **This is the FOURTH time this loop has been found short**, and the count is kept here rather
   * than in a specification because this is where somebody adding a reference will read it: lesson
   * covers in spec 006, decoration pictures in 009, comparison pictures in 010, and these now. In
   * spec 009 the build accepted a decoration naming an asset no manifest entry held until the loop
   * was grown, which is the whole reason the count is written down instead of being quietly
   * corrected each time.
   */
  const project = bundle.course.finalProject;
  const projectPath = `course "${bundle.course.id}".finalProject`;
  check(project.image.asset, projectPath, CATALOGUE_ORDER_BASE);
  for (const [index, example] of project.examples.entries()) {
    check(
      example.image.asset,
      `${projectPath} › example "${example.id}"`,
      CATALOGUE_ORDER_BASE + index + 1,
    );
  }

  return found;
};

/**
 * A template's drawing was drawn, not generated.
 *
 * The sheets a learner prints are line art somebody made by hand. An asset declared `generated` has
 * a ledger entry and cost money, and a template pointing at one would mean either that a generation
 * API produced a sheet claiming to be to scale — which nothing about a generated image can promise —
 * or that the origin declaration is wrong. Both are worth refusing by name.
 *
 * This is the rule the third origin exists for. While origin was inferred from the ledger there was
 * no value a drawing could honestly carry, so there was nothing for this rule to check.
 */
const templatesAreDrawn: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];
  const originOf = new Map(bundle.assets.map((entry) => [entry.id, entry.origin]));

  let order = CATALOGUE_ORDER_BASE;
  for (const template of bundle.catalogue.templates) {
    order += 1;
    const origin = originOf.get(template.asset);
    // An asset the manifest does not declare at all is R-UNKNOWN-ASSET's business, reported above.
    if (origin === undefined || origin === 'drawn') continue;
    found.push({
      rule: 'R-TEMPLATE-NOT-DRAWN',
      path: cataloguePath('template', template.id),
      message: `template "${template.id}" names the asset "${template.asset}", whose declared origin is "${origin}". A printable template must be drawn by hand: its origin is "drawn".`,
      severity: 'error',
      order,
    });
  }

  return found;
};

export const assetRules: readonly Rule[] = [assetsExist, templatesAreDrawn];

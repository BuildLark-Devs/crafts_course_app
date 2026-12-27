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

  for (const { step, stepPath, order } of walkSteps(bundle)) {
    if (step.image !== undefined) check(step.image.asset, stepPath, order);
  }

  return found;
};

export const assetRules: readonly Rule[] = [assetsExist];

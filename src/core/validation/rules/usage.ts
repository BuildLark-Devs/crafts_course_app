import type { Diagnostic } from '../diagnostic';
import type { ContentBundle, Rule } from '../types';
import { CATALOGUE_ORDER_BASE, cataloguePath, walkLessons } from '../walk';

/**
 * Definitions nothing uses.
 *
 * A warning, not an error: a shared catalogue may legitimately run ahead of the lessons that draw
 * on it, and failing a build over it would punish an author for working in the obvious order.
 */
const unusedDefinitions: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const usedMaterials = new Set<string>();
  const usedTools = new Set<string>();
  const usedTemplates = new Set<string>();

  for (const { lesson } of walkLessons(bundle)) {
    for (const required of lesson.materials) {
      usedMaterials.add(required.material);
      for (const substitute of required.substitutes) usedMaterials.add(substitute);
    }
    for (const tool of lesson.tools) usedTools.add(tool);
    for (const template of lesson.templates) usedTemplates.add(template);
  }
  for (const decoration of bundle.catalogue.decorations) {
    for (const material of decoration.materials) usedMaterials.add(material);
  }

  const found: Diagnostic[] = [];
  let order = CATALOGUE_ORDER_BASE;
  const report = (kind: string, id: string): void => {
    order += 1;
    found.push({
      rule: 'W-UNUSED-DEFINITION',
      path: cataloguePath(kind, id),
      message: `${kind} "${id}" is defined and no lesson requires it.`,
      severity: 'warning',
      order,
    });
  };

  for (const material of bundle.catalogue.materials) {
    if (!usedMaterials.has(material.id)) report('material', material.id);
  }
  for (const tool of bundle.catalogue.tools) {
    if (!usedTools.has(tool.id)) report('tool', tool.id);
  }
  for (const template of bundle.catalogue.templates) {
    if (!usedTemplates.has(template.id)) report('template', template.id);
  }

  return found;
};

export const usageRules: readonly Rule[] = [unusedDefinitions];

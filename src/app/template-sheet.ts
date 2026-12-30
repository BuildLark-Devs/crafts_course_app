import type { LocaleCode, Messages, Template } from '../core/index';
import { localise, SQUARE_INCHES, SQUARE_MM } from '../core/index';
import type { TemplateSheetProps } from '../ui/index';
import { content } from './content';

/**
 * Turning a declared template into the plain values the interface takes.
 *
 * It lives in `src/app` because it reads `src/content`, which is this layer's privilege alone, and
 * because both places a learner meets a sheet — the materials page and the step that uses it — need
 * exactly the same values. Two copies would be two chances for the same sheet to be described
 * differently.
 *
 * **This is where the kind becomes a sentence.** `template.outlineUse` says to cut along the line;
 * `template.sizeGuideUse` says to hold each piece against its outline. Nothing in `src/content`
 * holds either, so a size guide cannot be labelled *cut around this* — the pieces it guides are
 * rolled between the palms, and FR-003 makes that unwritable rather than merely discouraged.
 */

function templateById(id: string): Template {
  const found = content.catalogue.templates.find((template) => template.id === id);
  if (found === undefined) {
    // Unreachable: R-DANGLING-REF fails the build before any page is generated.
    throw new Error(`unreachable: no template "${id}"`);
  }
  return found;
}

/**
 * Whether anything edible will be laid on this sheet.
 *
 * Read from the decoration the template is for, never written into the template, so a new edible
 * decoration cannot acquire a sheet without the warning. Spec 006 made the same move with the
 * choking warning, which is derived from `edible: false` rather than authored: a warning an author
 * has to remember is a warning somebody will one day forget.
 */
function decorationIsEdible(decorationId: string): boolean {
  const found = content.catalogue.decorations.find(
    (decoration) => decoration.id === decorationId,
  );
  if (found === undefined) {
    // Unreachable: R-DANGLING-REF fails the build first.
    throw new Error(`unreachable: no decoration "${decorationId}"`);
  }
  return found.edible;
}

function assetPath(assetId: string): string {
  const entry = content.assets.find((asset) => asset.id === assetId);
  if (entry === undefined) {
    // Unreachable: R-UNKNOWN-ASSET fails the build first.
    throw new Error(`unreachable: no asset "${assetId}"`);
  }
  return `/${entry.file}`;
}

export function sheetFor(
  templateId: string,
  locale: LocaleCode,
  messages: Messages,
): TemplateSheetProps {
  const template = templateById(templateId);
  const name = localise(template.name, locale);

  return {
    id: template.id,
    name,
    use: messages.t(
      template.kind === 'outline' ? 'template.outlineUse' : 'template.sizeGuideUse',
    ),
    figures:
      template.kind === 'size-guide'
        ? template.figures.map((figure) => localise(figure, locale))
        : [],
    widthMm: template.widthMm,
    heightMm: template.heightMm,
    src: assetPath(template.asset),
    // The drawing's own title says what it shows; the name is what a learner is looking for.
    alt: name,
    labels: {
      print: messages.t('template.print'),
      download: messages.t('template.download'),
      beforePrinting: messages.t('template.beforePrinting'),
      // Resolved as one sentence with two parameters. Assembling it from the number, the unit and
      // the words would not divide the same way in Spanish.
      checkSquare: messages.t('template.checkSquare', {
        millimetres: SQUARE_MM,
        inches: SQUARE_INCHES,
      }),
      doNotMeasureOnSheet: messages.t('template.doNotMeasureOnSheet'),
      ifWrong: messages.t('template.ifWrong'),
    },
    // Both sentences or neither, derived. An inedible decoration's sheet says nothing about
    // contact, because there is no food to keep off the ink.
    barrier: decorationIsEdible(template.decoration)
      ? {
          inkNotFood: messages.t('safety.inkNotFood'),
          useBarrier: messages.t('safety.useBarrier'),
        }
      : undefined,
  };
}

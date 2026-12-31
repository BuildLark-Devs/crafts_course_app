import { catalogue, course } from '../content/index';
import type { LocaleCode, Messages } from '../core/index';
import { localise } from '../core/index';
import type { MomentumLabels, MomentumLesson, MomentumPiece } from '../ui/index';
import { assetHref, resolveAsset } from './assets';

/**
 * The catalogue's half of every momentum figure, resolved for one locale. Spec 014.
 *
 * **This layer and no other.** `src/ui` may not import `src/content`, so a component cannot turn
 * `fondant-rose` into "Fondant rose" or an asset identifier into a path. The engine may not either.
 * This is the only layer that sees both, so this is where an identifier becomes something a learner
 * reads.
 *
 * **And it resolves the catalogue's half ONLY.** Which lessons a learner has finished is in their
 * browser and cannot be known here: this module runs at build time, before any learner exists. Spec
 * 009 forgot that and shipped a flag that was false for everyone forever.
 */

function pieceOf(decorationId: string, locale: LocaleCode): MomentumPiece {
  const decoration = catalogue.decorations.find((each) => each.id === decorationId);
  if (decoration === undefined) {
    // Loud at build time: the validator proves this cannot happen, and this is the belt.
    throw new Error(`no decoration is declared with the identifier "${decorationId}"`);
  }
  const asset = resolveAsset(decoration.image.asset);
  return {
    id: decoration.id,
    name: localise(decoration.name, locale),
    src: assetHref(asset),
    alt: localise(decoration.image.alt, locale),
    width: asset.width,
    height: asset.height,
  };
}

export function momentumLessons(locale: LocaleCode): readonly MomentumLesson[] {
  return course.units.flatMap((unit) =>
    unit.lessons.map((lesson) => ({
      id: lesson.id,
      stepCount: lesson.steps.length,
      produces: lesson.produces.map((id) => pieceOf(id, locale)),
    })),
  );
}

export function momentumLabels(messages: Messages): MomentumLabels {
  return {
    stepsTaken: messages.t('momentum.stepsTaken'),
    lessonsFinished: messages.t('momentum.lessonsFinished'),
    piecesYouCanMake: messages.t('momentum.piecesYouCanMake'),
    yourPhotographs: messages.t('momentum.yourPhotographs'),
    piecesHeading: messages.t('momentum.piecesHeading'),
    nothingYet: messages.t('momentum.nothingYet'),
  };
}

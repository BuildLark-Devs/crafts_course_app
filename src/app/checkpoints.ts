import type { Lesson, LocaleCode, Messages } from '../core/index';
import { localise } from '../core/index';
import { checkpointQuestions } from '../engine/index';
import type { CheckpointQuestionCard } from '../ui/index';
import { assetHref, resolveAsset } from './assets';

/**
 * A lesson's checkpoint, resolved into plain values.
 *
 * **Every string is resolved here, and that is forced rather than chosen.** A client component takes
 * plain values only — `Messages` holds functions and cannot cross the boundary (spec 004) — and
 * `src/ui` may not import `src/content`, so it cannot turn an asset identifier into a path. This is
 * the only layer that sees the content, the catalogue and the manifest at once.
 *
 * The engine decides which questions exist, in what order, and which option is the answer. Nothing
 * here re-decides any of it: this maps, resolves and hands over.
 */
export function checkpointCards(
  lesson: Lesson,
  locale: LocaleCode,
  messages: Messages,
): readonly CheckpointQuestionCard[] {
  return checkpointQuestions(lesson).map((question) => ({
    id: question.id,
    // One translatable unit, parameterised. *About step 3* is not *About step* joined to a number.
    stepLabel: messages.t('checkpoint.aboutStep', { position: question.step }),
    prompt: localise(question.prompt, locale),
    options: question.options.map((option) => {
      const picture =
        option.image === undefined ? undefined : resolveAsset(option.image.asset);
      return {
        id: option.id,
        label: localise(option.label, locale),
        reason: localise(option.reason, locale),
        isAnswer: option.isAnswer,
        ...(option.image === undefined || picture === undefined
          ? {}
          : {
              image: {
                src: assetHref(picture),
                alt: localise(option.image.alt, locale),
                width: picture.width,
                height: picture.height,
              },
            }),
      };
    }),
  }));
}

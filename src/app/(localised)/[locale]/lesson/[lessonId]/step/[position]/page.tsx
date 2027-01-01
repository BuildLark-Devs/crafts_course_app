import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactElement } from 'react';
import { catalogueFor } from '../../../../../../../content/messages/index';
import {
  createMessages,
  edibilityKey,
  isLocaleCode,
  LOCALE_CODES,
  localise,
} from '../../../../../../../core/index';
import {
  findLesson,
  lessonOutlines,
  stepBlocks,
  stepPosition,
} from '../../../../../../../engine/index';
import {
  KeepAwakeToggle,
  StepAdvance,
  StepNavigation,
  StepProgress,
  StepView,
  StepVisit,
  StorageNotice,
} from '../../../../../../../ui/index';
import {
  checkpointAddress,
  lessonAddress,
  stepAddress,
} from '../../../../../../addresses';
import { assetHref, resolveAsset } from '../../../../../../assets';
import { content } from '../../../../../../content';
import { sheetFor } from '../../../../../../template-sheet';

/**
 * One step of one lesson, pre-rendered.
 *
 * Every step of every lesson exists as a built file in both locales, which is what lets
 * `tests/built/precaution-order.test.ts` settle FR-006's "by every route" without enumerating
 * routes: there is no route that does not end in one of these files (contracts/addresses.md).
 */

type Params = Readonly<{ locale: string; lessonId: string; position: string }>;

export const dynamicParams = false;

export function generateStaticParams(): Array<{
  locale: string;
  lessonId: string;
  position: string;
}> {
  // Enumerated from the content itself, so a lesson gaining a step gains its page with no edit here.
  return LOCALE_CODES.flatMap((locale) =>
    lessonOutlines(content.course).flatMap((outline) =>
      Array.from({ length: outline.stepCount }, (_unused, index) => ({
        locale,
        lessonId: outline.lessonId,
        position: String(index + 1),
      })),
    ),
  );
}

function resolve(params: Params) {
  const { locale, lessonId, position } = params;
  if (!isLocaleCode(locale)) {
    throw new Error(
      `unreachable: dynamicParams is false, so "${locale}" cannot be requested`,
    );
  }
  const lesson = findLesson(content.course, lessonId);
  if (lesson === undefined) {
    throw new Error(`unreachable: "${lessonId}" is not a lesson in this course`);
  }
  const place = stepPosition(lesson, Number(position));
  if (place === undefined) {
    throw new Error(
      `unreachable: lesson "${lessonId}" has no step at position ${position}`,
    );
  }
  return { locale, lesson, place };
}

/**
 * The step's own page title, carrying its position.
 *
 * This is how a step change is announced (FR-020), and it is not what the task list assumed. Each
 * step is its own page and navigation is a real page load, so a screen reader announces the new
 * document rather than reading a live region: a live region announces *changes* after load, and on
 * a fresh document there is no change to announce. Putting the position in the title is therefore
 * the mechanism that actually speaks, and the position is also rendered on the page for everyone
 * else. Recorded in research D7's deviation table along with the touch-target limitation.
 */
export async function generateMetadata({
  params,
}: Readonly<{ params: Promise<Params> }>): Promise<Metadata> {
  const { locale, lesson, place } = resolve(await params);
  const messages = createMessages(locale, catalogueFor(locale));
  return {
    title: `${messages.t('step.position', { position: place.position, total: place.total })} — ${localise(lesson.title, locale)}`,
  };
}

export default async function StepPage({
  params,
}: Readonly<{ params: Promise<Params> }>): Promise<ReactElement> {
  const { locale, lesson, place } = resolve(await params);
  const messages = createMessages(locale, catalogueFor(locale));
  const produced = content.catalogue.decorations.filter((decoration) =>
    lesson.produces.includes(decoration.id),
  );

  return (
    <main id="main-content">
      <h1>{localise(lesson.title, locale)}</h1>
      {/*
        Position and total only, read from no record, so it is honest in the pre-rendered bytes
        and never changes after mount. It costs this page no JavaScript, which matters because
        FR-008 keeps the navigation off these 304 pages to protect about 36 KB of headroom.
      */}
      <StepProgress position={place.position} total={place.total} />
      {/*
        The view is handed the blocks the engine ordered. This page does not know that a precaution
        comes before an instruction, and could not reorder them if it wanted to (research D2).
      */}
      <StepView
        // The same function the materials page calls, so a learner meets one description of one
        // sheet in both places.
        resolveSheet={(template) => sheetFor(template, locale, messages)}
        resolveImage={(asset) => {
          const entry = resolveAsset(asset);
          return { entry, href: assetHref(entry) };
        }}
        blocks={stepBlocks(place.step)}
        locale={locale}
        messages={messages}
      />
      {place.next === undefined ? (
        /*
          What the learner has made, and whether it may be eaten, on the last step (FR-011). The
          label comes from edibilityKey rather than being assembled from fragments, because a
          safety label built out of pieces is a safety label that can be mistranslated a piece at
          a time (spec 003, R-HAZARD-NO-PRECAUTION's reasoning).
        */
        <section>
          <h2>{messages.t('step.producesHeading')}</h2>
          <ul>
            {produced.map((decoration) => (
              <li key={decoration.id}>
                {localise(decoration.name, locale)} —{' '}
                {messages.t(edibilityKey(decoration.edible))}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {place.next === undefined ? (
        /*
          The checkpoint, on the last step, **beside** the control that finishes the lesson and never
          in place of it (FR-026). A learner who wants to say they are done says it; a learner who
          wants to check first checks. Neither is a precondition of the other.
        */
        <p>
          <Link href={checkpointAddress(locale, lesson.id)}>
            {messages.t('checkpoint.open')}
          </Link>
        </p>
      ) : null}
      <KeepAwakeToggle
        offLabel={messages.t('keepAwake.off')}
        onLabel={messages.t('keepAwake.on')}
        unavailableLabel={messages.t('keepAwake.unavailable')}
      />
      <StepNavigation
        materialsHref={lessonAddress(locale, lesson.id)}
        materialsLabel={messages.t('lesson.materials')}
        messages={messages}
        advance={
          <StepAdvance
            finishLabel={messages.t('progress.finishLesson')}
            finishedLabel={messages.t('progress.lessonFinished')}
            lessonId={lesson.id}
            nextHref={
              place.next === undefined
                ? undefined
                : stepAddress(locale, lesson.id, place.next)
            }
            nextLabel={messages.t('step.next')}
            position={place.position}
          />
        }
        position={place.position}
        previousHref={
          place.previous === undefined
            ? undefined
            : stepAddress(locale, lesson.id, place.previous)
        }
        total={place.total}
      />
      {/*
        Renders nothing; records where the learner is, so that "continue" comes back here. It no
        longer records reaching the end: spec 007's FR-002 says arriving at a step is not doing it,
        so completion is written by the control that leaves the step and finishing by the control
        the learner presses on the last one.
      */}
      <StepVisit lessonId={lesson.id} position={place.position} />
      {/*
        Nothing at all unless a write has failed. A learner whose browser works never learns that
        this message exists (FR-024, FR-025).
      */}
      <StorageNotice message={messages.t('storage.cannotSave')} />
    </main>
  );
}

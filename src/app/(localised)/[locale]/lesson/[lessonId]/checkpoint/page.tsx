import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactElement } from 'react';
import { catalogueFor } from '../../../../../../content/messages/index';
import {
  createMessages,
  isLocaleCode,
  type Lesson,
  LOCALE_CODES,
  type LocaleCode,
  localise,
} from '../../../../../../core/index';
import { findLesson, lessonOutlines } from '../../../../../../engine/index';
import {
  CheckpointView,
  SiteNavigation,
  StorageNotice,
} from '../../../../../../ui/index';
import { lessonAddress } from '../../../../../addresses';
import { checkpointCards } from '../../../../../checkpoints';
import { content } from '../../../../../content';
import { navigationDestinations } from '../../../../../navigation';

/**
 * One lesson's checkpoint, pre-rendered.
 *
 * **Every lesson, with no filtering.** `Lesson.checkpoint` is required, so there is nothing to
 * filter and no rule needed to say so — unlike spec 009's occasion route, which had to enumerate
 * only the occasions some design declares because an occasion nothing references must get no page.
 * That is the second dividend of making the field required rather than optional.
 *
 * The address carries no unit segment and no question position; see `checkpointAddress`.
 */

type Params = Readonly<{ locale: string; lessonId: string }>;

export const dynamicParams = false;

export function generateStaticParams(): Array<{ locale: string; lessonId: string }> {
  return LOCALE_CODES.flatMap((locale) =>
    lessonOutlines(content.course).map((outline) => ({
      locale,
      lessonId: outline.lessonId,
    })),
  );
}

function resolve(params: Params): { locale: LocaleCode; lesson: Lesson } {
  const { locale, lessonId } = params;
  if (!isLocaleCode(locale)) {
    throw new Error(
      `unreachable: dynamicParams is false, so "${locale}" cannot be requested`,
    );
  }
  const lesson = findLesson(content.course, lessonId);
  if (lesson === undefined) {
    throw new Error(`unreachable: "${lessonId}" is not a lesson in this course`);
  }
  return { locale, lesson };
}

export async function generateMetadata({
  params,
}: Readonly<{ params: Promise<Params> }>): Promise<Metadata> {
  const { locale, lesson } = resolve(await params);
  const messages = createMessages(locale, catalogueFor(locale));
  return {
    title: `${messages.t('checkpoint.title')} — ${localise(lesson.title, locale)}`,
  };
}

export default async function CheckpointPage({
  params,
}: Readonly<{ params: Promise<Params> }>): Promise<ReactElement> {
  const { locale, lesson } = resolve(await params);
  const messages = createMessages(locale, catalogueFor(locale));

  return (
    <>
      <main id="main-content">
        <h1>{localise(lesson.title, locale)}</h1>
        {/*
          FR-014. True of the stored record since spec 010 -- it holds the questions answered
          CORRECTLY and nothing else, so a wrong answer has nowhere to go -- and never said to a
          learner until now. Rendered by the page rather than by CheckpointView so that it is in
          the pre-rendered bytes and reaches somebody with no scripts at all.
        */}
        <p>{messages.t('checkpoint.noGrade')}</p>
        <p>{messages.t('checkpoint.intro')}</p>
        {/*
        The way back, as a link and never a redirect. A learner may open this address before reading
        a step and nothing remarks on it: FR-028 forbids gating, and spec 008 settled that this
        course withholds nothing from a learner who has not done the thing.
      */}
        <p>
          <Link href={lessonAddress(locale, lesson.id)}>
            {messages.t('checkpoint.backToLesson')}
          </Link>
        </p>
        <CheckpointView
          alreadyRightLabel={messages.t('checkpoint.alreadyRight')}
          answerIsTemplate={catalogueFor(locale)['checkpoint.answerIs']}
          cannotSaveLabel={messages.t('storage.cannotSave')}
          correctLabel={messages.t('checkpoint.correct')}
          incorrectLabel={messages.t('checkpoint.incorrect')}
          lessonId={lesson.id}
          questions={checkpointCards(lesson, locale, messages)}
          showAnswerLabel={messages.t('checkpoint.showAnswer')}
        />
        <p>{messages.t('checkpoint.remembered')}</p>
        {/*
        Nothing at all unless a write has failed, in the sentence the course already has. FR-021a
        reuses it rather than writing a second wording of the same fact about the same browser.
      */}
        <StorageNotice message={messages.t('storage.cannotSave')} />
      </main>
      {/*
        Rendered here and not in the layout: layouts nest and cannot be removed by a child, so a
        navigation in the localised layout would reach all 304 step pages FR-008 excludes.
      */}
      <SiteNavigation
        currentLabel={messages.t('nav.current')}
        destinations={navigationDestinations(locale, messages, 'course')}
        label={messages.t('nav.label')}
      />
    </>
  );
}

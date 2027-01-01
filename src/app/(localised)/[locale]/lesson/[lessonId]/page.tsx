import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactElement } from 'react';
import { catalogueFor } from '../../../../../content/messages/index';
import {
  createMessages,
  isLocaleCode,
  type Lesson,
  LOCALE_CODES,
  type LocaleCode,
  localise,
} from '../../../../../core/index';
import { findLesson, lessonOutlines } from '../../../../../engine/index';
import {
  ClearProgress,
  type MaterialRow,
  MaterialsView,
  ProgressSummary,
  ResumeLink,
  SiteNavigation,
} from '../../../../../ui/index';
import { checkpointAddress, stepAddress } from '../../../../addresses';
import { content } from '../../../../content';
import { navigationDestinations } from '../../../../navigation';
import { sheetFor } from '../../../../template-sheet';

/**
 * What a lesson needs, before its first step.
 *
 * This page resolves the lesson's references against the catalogue, because resolving a reference
 * is content work and `src/app` is the only layer that may see the content. The view is handed
 * finished rows.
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
  return { title: localise(lesson.title, locale) };
}

export default async function LessonPage({
  params,
}: Readonly<{ params: Promise<Params> }>): Promise<ReactElement> {
  const { locale, lesson } = resolve(await params);
  // Named for what it is, because `catalogue` already means the materials catalogue on this page.
  const texts = catalogueFor(locale);
  const messages = createMessages(locale, texts);
  const { catalogue } = content;

  const nameOf = (id: string, kind: 'materials' | 'tools'): string => {
    const found = catalogue[kind].find((entry) => entry.id === id);
    if (found === undefined) {
      // Unreachable: R-UNKNOWN-REFERENCE fails the build before this page is generated.
      throw new Error(`unreachable: ${kind} has no entry "${id}"`);
    }
    return localise(found.name, locale);
  };

  const materials: readonly MaterialRow[] = lesson.materials.map((entry) => {
    const material = catalogue.materials.find(
      (candidate) => candidate.id === entry.material,
    );
    if (material === undefined) {
      throw new Error(`unreachable: materials has no entry "${entry.material}"`);
    }
    return {
      id: entry.material,
      name: localise(material.name, locale),
      quantity:
        entry.quantity === undefined
          ? undefined
          : messages.t(`unit.${entry.quantity.unit}`, { amount: entry.quantity.amount }),
      edible: material.edible,
      substitutes: entry.substitutes.map((id) => nameOf(id, 'materials')),
    };
  });

  return (
    <>
      <main id="main-content">
        <h1>{localise(lesson.title, locale)}</h1>
        {/* How much of this lesson is done, before the controls that resume or start it (FR-014). */}
        <ProgressSummary
          locale={locale}
          notStartedLabel={messages.t('progress.notStarted')}
          one={texts['progress.stepsDone.one']}
          other={texts['progress.stepsDone.other']}
          scope={{ kind: 'lesson', lessonId: lesson.id, totalSteps: lesson.steps.length }}
        />
        <MaterialsView
          difficulty={lesson.difficulty}
          estimatedMinutes={lesson.estimatedMinutes}
          materials={materials}
          messages={messages}
          objective={localise(lesson.objective, locale)}
          producesInedible={lesson.produces.some(
            (id) =>
              content.catalogue.decorations.find((item) => item.id === id)?.edible ===
              false,
          )}
          templates={lesson.templates.map((id) => sheetFor(id, locale, messages))}
          tools={lesson.tools.map((id) => nameOf(id, 'tools'))}
        />
        {/*
        Which control appears is openingView's decision, taken in the browser because progress lives
        on the learner's device. It offers rather than redirects: see src/ui/ResumeLink.tsx for why
        a redirect would make FR-013 impossible.
      */}
        {/* This lesson only; every other lesson's record is untouched (FR-018, FR-023). */}
        <ClearProgress
          confirmLabel={messages.t('progress.confirmClear')}
          keepLabel={messages.t('progress.keepIt')}
          label={messages.t('progress.clearLesson')}
          scope={{ kind: 'lesson', lessonId: lesson.id }}
          warning={messages.t('progress.cannotBeUndone')}
        />
        {/*
        The checkpoint, offered and never required (FR-025, FR-028). It sits after the controls that
        start or resume the lesson because a learner arriving for the first time wants the lesson;
        it is still one step from the top of the page.
      */}
        <p>
          <Link href={checkpointAddress(locale, lesson.id)}>
            {messages.t('checkpoint.open')}
          </Link>
        </p>
        <ResumeLink
          lessonId={lesson.id}
          startLabel={messages.t('lesson.start')}
          steps={lesson.steps.map((_step, index) => ({
            href: stepAddress(locale, lesson.id, index + 1),
            label: messages.t('lesson.resume', {
              position: index + 1,
              total: lesson.steps.length,
            }),
          }))}
        />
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

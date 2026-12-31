import type { ReactElement } from 'react';
import { catalogueFor } from '../../../content/messages/index';
import { createMessages, isLocaleCode, localise } from '../../../core/index';
import {
  ClearProgress,
  ProgressSummary,
  ResumeCard,
  SiteNavigation,
  UnitProgress,
} from '../../../ui/index';
import { designsAddress, lessonAddress, projectAddress } from '../../addresses';
import { content } from '../../content';
import { navigationDestinations } from '../../navigation';
import { resumeLabels, resumeLessons } from '../../resume';

/**
 * The course, in whichever language its address states.
 *
 * Importing `../../content` is what puts validation into the build graph, so `next build` runs it
 * while generating this page. A validation step nothing imports validates nothing (spec 003, T032).
 *
 * Spec 004 gives this page the one thing the player needed from it: a link to every lesson. A
 * player nothing links to is a player a learner never finds (FR-025).
 */
export default async function LocalisedHomePage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>): Promise<ReactElement> {
  const { locale } = await params;
  if (!isLocaleCode(locale)) {
    throw new Error(
      `unreachable: dynamicParams is false, so "${locale}" cannot be requested`,
    );
  }

  // One catalogue, chosen once, for this page's language. Nothing downstream holds the pair, which
  // is what keeps a fallback unrepresentable rather than merely discouraged (spec 003, research D2).
  const messages = createMessages(locale, catalogueFor(locale));
  const { course } = content;
  const lessonCount = course.units.reduce(
    (total, unit) => total + unit.lessons.length,
    0,
  );
  // What the engine needs to count progress, and nothing more. A summary cannot be computed when
  // this page is built, so the shapes cross into the browser and the arithmetic happens there.
  const everyLesson = course.units.flatMap((unit) =>
    unit.lessons.map((lesson) => ({ id: lesson.id, totalSteps: lesson.steps.length })),
  );
  const catalogue = catalogueFor(locale);

  return (
    <>
      <main id="main-content">
        <h1>{localise(course.title, locale)}</h1>
        <p>{localise(course.description, locale)}</p>
        {/*
          The largest thing on this page, and first, because abandonment begins when returning
          requires a decision. Its three states are one component: the "not started" state needs
          no record, so it is also what renders before the device answers.
        */}
        <ResumeCard
          labels={resumeLabels(messages, catalogue)}
          lessons={resumeLessons(locale)}
          locale={locale}
          projectAddress={projectAddress(locale)}
        />
        {/*
        The way into the library. FR-008b: a catalogue nothing links to cannot be browsed, which is
        the same lesson spec 004 recorded as "a player nothing links to is a player a learner never
        finds". It sits above the lessons because browsing what you could make comes before picking
        where to start.
      */}
        <p>
          <a href={designsAddress(locale)}>{messages.t('designs.title')}</a>
        </p>
        {/* Spec 011. Offered, never required, and not a thing the course awards (FR-014). */}
        <p>
          <a href={projectAddress(locale)}>{messages.t('project.link')}</a>
        </p>
        <h2>{messages.t('course.lessonsHeading')}</h2>
        {/* How big the course is, which is worth knowing before committing to it. One whole
          sentence from one key, pluralised by the locale's own rules (spec 003). */}
        <p>{messages.count('course.lessonCount', lessonCount)}</p>
        {/*
        How much of it this device remembers. The lesson identifiers and step counts come from here
        because this is the only layer that may read src/content; the engine is handed the list and
        counts it, knowing nothing about which lessons exist (FR-013).
      */}
        <ProgressSummary
          locale={locale}
          notStartedLabel={messages.t('progress.notStarted')}
          one={catalogue['progress.lessonsDone.one']}
          other={catalogue['progress.lessonsDone.other']}
          scope={{ kind: 'lessons', lessons: everyLesson }}
        />
        {/*
        Every lesson, by name, linked, grouped under its unit. Spec 003 counted the units and the
        lessons here as two whole sentences; a count is no use to somebody who came to make
        something, so the counts give way to the lessons themselves.

        The unit is shown but is not part of the address: see src/app/addresses.ts.
      */}
        <ul>
          {course.units.map((unit) => (
            <li key={unit.id}>
              {localise(unit.title, locale)}
              <UnitProgress
                finishedLabel={messages.t('unit.finished')}
                lessonIds={unit.lessons.map((lesson) => lesson.id)}
              />
              <ProgressSummary
                locale={locale}
                notStartedLabel={messages.t('progress.notStarted')}
                one={catalogue['progress.lessonsDone.one']}
                other={catalogue['progress.lessonsDone.other']}
                scope={{
                  kind: 'lessons',
                  lessons: unit.lessons.map((lesson) => ({
                    id: lesson.id,
                    totalSteps: lesson.steps.length,
                  })),
                }}
              />
              <ul>
                {unit.lessons.map((lesson) => (
                  <li key={lesson.id}>
                    <a href={lessonAddress(locale, lesson.id)}>
                      {localise(lesson.title, locale)}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        {/*
        A store a learner cannot empty is a store they cannot consent to. The whole-course scope
        lives here because this is where the whole course is (FR-019).
      */}
        {/*
        A NEW key, not a re-wording. `progress.cannotBeUndone` is passed by the lesson-scoped
        control on every lesson page too, and that one takes no photograph with it, so re-wording
        the shared key would have made it claim something false (FR-022, SC-018).
      */}
        <ClearProgress
          confirmLabel={messages.t('progress.confirmClear')}
          keepLabel={messages.t('progress.keepIt')}
          label={messages.t('progress.clearAll')}
          scope={{ kind: 'everything' }}
          warning={messages.t('progress.cannotBeUndoneWithGallery')}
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

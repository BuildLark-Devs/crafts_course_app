import type { ReactElement } from 'react';
import { catalogueFor } from '../../../content/messages/index';
import { createMessages, isLocaleCode, localise } from '../../../core/index';
import {
  ClearProgress,
  GateNotice,
  ProgressMeter,
  ProgressSummary,
  ResumeCard,
  SiteNavigation,
  UnitProgress,
} from '../../../ui/index';
import { designsAddress, projectAddress, unitAddress } from '../../addresses';
import { content } from '../../content';
import { SIGN_IN_OUTCOME, signInSentences } from '../../gate';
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
        {/*
          Spec 017, FR-073: a learner who has just signed in here is told that this closed their
          session somewhere else. It is the FIRST page they land on after signing in, so it is
          the only place the sentence can be read before they go looking for what went wrong.

          After mount, like everything else that depends on the address a learner arrived by:
          reading searchParams in the page would make it dynamic, and constitution v2.0.0 lets
          the server decide whether a learner may have a page and nothing else.
        */}
        <GateNotice parameter={SIGN_IN_OUTCOME} sentences={signInSentences(messages)} />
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
        {/*
          The ring, and beside it the sentence that says what it is a proportion OF (FR-007).
          The percentage inside the ring is for the eye and the SVG is aria-hidden; the words
          come from `progress.lessonsDone`, a key that existed before this specification and
          already read "{done} of {total} lessons finished". Nothing is said twice.

          Both render NOTHING until the device answers. Not an empty ring: an empty shape is a
          shape that jumps when the real figure arrives (FR-008).
        */}
        <div className={'surface-card'}>
          <ProgressMeter scope={{ kind: 'lessons', lessons: everyLesson }} shape="ring" />
          <ProgressSummary
            locale={locale}
            notStartedLabel={messages.t('progress.notStarted')}
            one={catalogue['progress.lessonsDone.one']}
            other={catalogue['progress.lessonsDone.other']}
            scope={{ kind: 'lessons', lessons: everyLesson }}
          />
        </div>
        {/*
          THE NINETEEN LESSONS LEFT THIS PAGE. Each unit is a card that leads to its own page,
          which the clarification session chose against the recommendation that the card hold
          them -- recorded as an amendment in the specification, because twelve new pages take
          the built count from 403 to 415. Every lesson is still reachable, in two steps.

          The key is `course.unitsHeading` and was `course.lessonsHeading` until this
          specification: a name for what the section no longer holds is the quietly-wrong name
          this project has recorded six times as the way defects start.
        */}
        <h2>{messages.t('course.unitsHeading')}</h2>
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
        <ul className="card-list">
          {course.units.map((unit) => {
            const lessons = unit.lessons.map((lesson) => ({
              id: lesson.id,
              totalSteps: lesson.steps.length,
            }));
            return (
              <li className="surface-card" key={unit.id}>
                <a href={unitAddress(locale, unit.id)}>{localise(unit.title, locale)}</a>
                {/* A BAR, never a ring (FR-010b). Six rings under the one above would say six
                    times what it already says, and the approved mockup draws bars here. */}
                <ProgressMeter scope={{ kind: 'lessons', lessons }} shape="bar" />
                <ProgressSummary
                  locale={locale}
                  notStartedLabel={messages.t('progress.notStarted')}
                  one={catalogue['progress.lessonsDone.one']}
                  other={catalogue['progress.lessonsDone.other']}
                  scope={{ kind: 'lessons', lessons }}
                />
                <UnitProgress
                  finishedLabel={messages.t('unit.finished')}
                  lessonIds={unit.lessons.map((lesson) => lesson.id)}
                />
              </li>
            );
          })}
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
        {/*
          Spec 017, FR-049. Leaving on purpose, beside the control that clears progress, because
          this is where the things a learner may do to their own copy live.

          A POST and not a link: a link is followed by prefetchers and crawlers, and a learner
          signed out by somebody else's prefetch would lose their offline course to a thing they
          never did. `<form>` and `action=` are refused in src/ and this file is pinned by file
          and by count in check-no-exfiltration.mjs, exactly one of each.

          It says what it removes BEFORE it is pressed. The offline copy is the part a learner
          cannot see, so it is the part they would not otherwise know they were losing.
        */}
        <form action="/api/sign-out" method="post">
          <input name="locale" type="hidden" value={locale} />
          <p>{messages.t('signOut.explains')}</p>
          <button type="submit">{messages.t('signOut.action')}</button>
        </form>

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

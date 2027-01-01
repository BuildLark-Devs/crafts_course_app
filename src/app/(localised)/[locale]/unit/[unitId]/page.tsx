import type { ReactElement } from 'react';
import { catalogueFor } from '../../../../../content/messages/index';
import { createMessages, isLocaleCode, LOCALE_CODES } from '../../../../../core/index';
import {
  ProgressMeter,
  ProgressSummary,
  SiteNavigation,
  UnitProgress,
} from '../../../../../ui/index';
import { navigationDestinations } from '../../../../navigation';
import { everyUnitId, unitPageContent } from '../../../../unit-page';

/**
 * One unit of the course, and the lessons it holds. Spec 016, FR-014a to FR-014d.
 *
 * **THIS IS THE ONLY NEW ROUTE THIS SPECIFICATION ADDS, AND IT IS AN AMENDMENT RATHER THAN A
 * DETAIL.** Six units in two languages is twelve pages, so the built count goes from 403 to 415,
 * and SC-007 was changed to say so rather than quietly met. The clarification session chose a page
 * per unit against the recommendation that each unit card simply hold its lessons.
 *
 * **It does not reverse spec 004.** Lessons keep `/{locale}/lesson/{id}` exactly; the reasoning is
 * on `unitAddress` in `src/app/addresses.ts`.
 *
 * `generateStaticParams` enumerates EVERY unit with no filtering. Spec 009's occasion route needed
 * `occasionsWithDesigns()` so that an occasion nothing referenced got no page; there is no analogue
 * here, because a unit of the course holds lessons by construction.
 *
 * **The link back to the course is a requirement, not a courtesy** (FR-014b). `display: standalone`
 * removes the browser's back button, and `tests/built/no-dead-ends.test.ts` walks every built page,
 * so a unit page without one fails rather than merely inconveniences somebody.
 */
export function generateStaticParams(): Array<{ locale: string; unitId: string }> {
  return LOCALE_CODES.flatMap((locale) =>
    everyUnitId().map((unitId) => ({ locale, unitId })),
  );
}

export default async function UnitPage({
  params,
}: Readonly<{
  params: Promise<{ locale: string; unitId: string }>;
}>): Promise<ReactElement> {
  const { locale, unitId } = await params;
  if (!isLocaleCode(locale)) {
    throw new Error(
      `unreachable: dynamicParams is false, so "${locale}" cannot be requested`,
    );
  }
  const messages = createMessages(locale, catalogueFor(locale));
  const catalogue = catalogueFor(locale);
  const unit = unitPageContent(locale, unitId);
  if (unit === undefined) {
    throw new Error(
      `unreachable: generateStaticParams enumerates units, not "${unitId}"`,
    );
  }
  const lessons = unit.lessons.map((lesson) => ({
    id: lesson.id,
    totalSteps: lesson.totalSteps,
  }));

  return (
    <>
      <main id="main-content">
        {/*
          The way back, first, because with no browser chrome it is the only way back. FR-014b.
        */}
        <p>
          <a className="chip" href={unit.backAddress}>
            {messages.t('courseUnit.backToCourse')}
          </a>
        </p>
        <h1>{unit.title}</h1>
        {/*
          How far this unit has got, read on the device and absent until it answers. The sentence
          names what it is a proportion of, which is what FR-007 asks of every such figure.
        */}
        <div className="surface-card">
          {/* The second of the interface's two rings, and the same component (FR-010a,
              FR-011). This one is a proportion of THIS unit's lessons; the one on the course
              page is a proportion of the course's. */}
          <ProgressMeter scope={{ kind: 'lessons', lessons }} shape="ring" />
          <ProgressSummary
            locale={locale}
            notStartedLabel={messages.t('progress.notStarted')}
            one={catalogue['progress.lessonsDone.one']}
            other={catalogue['progress.lessonsDone.other']}
            scope={{ kind: 'lessons', lessons }}
          />
        </div>
        <UnitProgress
          finishedLabel={messages.t('unit.finished')}
          lessonIds={unit.lessons.map((lesson) => lesson.id)}
        />
        <h2>{messages.t('courseUnit.lessonsHeading')}</h2>
        {/*
          FR-014d: a unit nobody has begun reads as a place to start, never as an empty result. The
          sentence is unconditional because every unit in this course has lessons, so a learner who
          has begun simply reads an invitation they have already taken.
        */}
        <p>{messages.t('courseUnit.notBegunYet')}</p>
        <ul className="card-list">
          {unit.lessons.map((lesson) => (
            <li className="surface-card" key={lesson.id}>
              <a href={lesson.address}>{lesson.title}</a>
            </li>
          ))}
        </ul>
      </main>
      {/*
        Rendered here and never by a layout: layouts nest and cannot be removed by a child, so a
        navigation in the localised layout would reach the 304 step pages FR-008 excludes.
      */}
      <SiteNavigation
        currentLabel={messages.t('nav.current')}
        destinations={navigationDestinations(locale, messages, 'course')}
        label={messages.t('nav.label')}
      />
    </>
  );
}

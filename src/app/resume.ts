import { course } from '../content/index';
import type { LocaleCode, Messages } from '../core/index';
import { localise } from '../core/index';
import type { ResumeLabels, ResumeLesson } from '../ui/index';
import { lessonAddress, stepAddress } from './addresses';
import { assetHref, resolveAsset } from './assets';

/**
 * The catalogue's half of the resume card. Spec 014.
 *
 * **The engine owns order, position and completion; this layer owns addresses** (spec 004). So the
 * step addresses are built here, by position, and handed over as plain strings: a component asking
 * where step 5 lives would have to know what a URL looks like in this application, and that is the
 * decision spec 004 removed.
 *
 * Which lesson a learner stopped in is NOT here, and cannot be: this runs at build time.
 */
export function resumeLessons(locale: LocaleCode): readonly ResumeLesson[] {
  return course.units.flatMap((unit) =>
    unit.lessons.map((lesson) => {
      const cover = resolveAsset(lesson.cover.asset);
      return {
        id: lesson.id,
        title: localise(lesson.title, locale),
        address: lessonAddress(locale, lesson.id),
        stepAddresses: lesson.steps.map((_step, index) =>
          stepAddress(locale, lesson.id, index + 1),
        ),
        stepCount: lesson.steps.length,
        minutes: lesson.estimatedMinutes,
        coverSrc: assetHref(cover),
        coverAlt: localise(lesson.cover.alt, locale),
        coverWidth: cover.width,
        coverHeight: cover.height,
      };
    }),
  );
}

export function resumeLabels(
  messages: Messages,
  catalogue: Readonly<Record<string, string>>,
): ResumeLabels {
  return {
    continueHeading: messages.t('resume.continueHeading'),
    continueAction: messages.t('resume.continueAction'),
    startHeading: messages.t('resume.startHeading'),
    startAction: messages.t('resume.startAction'),
    finishedHeading: messages.t('resume.finishedHeading'),
    finishedBody: messages.t('resume.finishedBody'),
    projectAction: messages.t('resume.projectAction'),
    // Both halves of each plural, because the figure is known only in the browser.
    stepsLeftOne: catalogue['resume.stepsLeft.one'] ?? '',
    stepsLeftOther: catalogue['resume.stepsLeft.other'] ?? '',
    minutesLeftOne: catalogue['resume.minutesLeft.one'] ?? '',
    minutesLeftOther: catalogue['resume.minutesLeft.other'] ?? '',
  };
}

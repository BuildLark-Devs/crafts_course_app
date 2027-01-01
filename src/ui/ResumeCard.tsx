'use client';

import { type ReactElement, useEffect, useState } from 'react';
import { fill, type LocaleCode, pluralCategory } from '../core/index';
import { readRecord } from './lesson-progress';
import styles from './resume.module.css';

/**
 * One tap back in. Spec 014, FR-010, FR-011, FR-011a, FR-013a and FR-018.
 *
 * **Abandonment begins when returning requires a decision**, so this is the largest thing on the
 * course page and it carries the picture of the exact place the learner stopped.
 *
 * **ONE COMPONENT IN THREE STATES, never three components**, because the first visit is not an
 * afterthought and a separate component for it would be the one nobody styled:
 *
 * | State | When | What it offers |
 * | --- | --- | --- |
 * | In progress | some lesson has a `lastVisited` and is not finished | that lesson, that step, steps and minutes remaining |
 * | Not started | nothing stored, or every stored lesson finished but lessons remain | the next unfinished lesson, with its picture, step count and minutes |
 * | Course finished | every lesson is finished | the final project (FR-013a) |
 *
 * **The "not started" state is also the pre-render state**, because it is the only one that needs
 * no record: it is derived from the course order alone, which is content. So this component is
 * never absent and never empty — unlike the momentum figures, it always has something honest to
 * say, and what it says before the device answers is what a brand-new learner would see anyway.
 *
 * **The target is the LAST VISITED step, not the first uncompleted one** (FR-011a). A step is
 * marked completed by activating the control that leaves it, so the two almost always agree; where
 * they differ the learner went somewhere deliberately, and returning them there respects that.
 */

/** One lesson's catalogue half, resolved in `src/app`. */
export interface ResumeLesson {
  readonly id: string;
  readonly title: string;
  readonly address: string;
  /** Where each step of this lesson lives, by position, so the browser needs no address rules. */
  readonly stepAddresses: readonly string[];
  readonly stepCount: number;
  readonly minutes: number;
  readonly coverSrc: string;
  readonly coverAlt: string;
  readonly coverWidth: number;
  readonly coverHeight: number;
}

export interface ResumeLabels {
  /** Shown over a lesson already begun. */
  readonly continueHeading: string;
  readonly continueAction: string;
  /** Shown over the lesson a learner has not begun. */
  readonly startHeading: string;
  readonly startAction: string;
  /** Shown when every lesson is finished. */
  readonly finishedHeading: string;
  readonly finishedBody: string;
  readonly projectAction: string;
  /**
   * The two counts are plural TEMPLATES, both halves, never a number stuck beside a word.
   *
   * The figure is known only in the browser, so the whole sentence cannot be resolved in src/app;
   * what crosses is the two forms and the locale, and core's own pluralCategory and fill do the
   * rest. ProgressSummary established this and the reason is the same: writing a second plural
   * rule here is the mistake it avoids, and Spanish does not put the number where English does.
   */
  readonly stepsLeftOne: string;
  readonly stepsLeftOther: string;
  readonly minutesLeftOne: string;
  readonly minutesLeftOther: string;
}

export interface ResumeCardProps {
  readonly lessons: readonly ResumeLesson[];
  readonly projectAddress: string;
  readonly locale: LocaleCode;
  readonly labels: ResumeLabels;
}

type Shown =
  | {
      readonly kind: 'continue';
      readonly lesson: ResumeLesson;
      readonly position: number;
      readonly stepsLeft: number;
      readonly minutesLeft: number;
    }
  | { readonly kind: 'start'; readonly lesson: ResumeLesson }
  | { readonly kind: 'finished' };

function whatToShow(lessons: readonly ResumeLesson[]): Shown | undefined {
  const record = readRecord();
  const progress = record?.lessons ?? {};

  // In course order, so two readers cannot disagree about which lesson is "next".
  const unfinished = lessons.filter((lesson) => progress[lesson.id]?.finished !== true);
  if (unfinished.length === 0) {
    return lessons.length > 0 ? { kind: 'finished' } : undefined;
  }

  for (const lesson of unfinished) {
    const stored = progress[lesson.id];
    if (stored !== undefined) {
      const position = stored.lastVisited;
      const stepsLeft = Math.max(lesson.stepCount - new Set(stored.completed).size, 0);
      return {
        kind: 'continue',
        lesson,
        position,
        stepsLeft,
        // Proportional to the steps that remain, from the lesson's own declared figure. It is an
        // estimate and the string says so; no clock is read and none is stored.
        minutesLeft: Math.max(
          Math.round((lesson.minutes * stepsLeft) / Math.max(lesson.stepCount, 1)),
          0,
        ),
      };
    }
  }
  return { kind: 'start', lesson: unfinished[0] as ResumeLesson };
}

/** The state that needs no record, which is what renders before the device answers. */
function beforeTheDeviceAnswers(lessons: readonly ResumeLesson[]): Shown | undefined {
  const first = lessons[0];
  return first === undefined ? undefined : { kind: 'start', lesson: first };
}

function plural(count: number, one: string, other: string, locale: LocaleCode): string {
  const template = pluralCategory(locale, count) === 'one' ? one : other;
  return fill(template, { count }, locale);
}

export function ResumeCard({
  lessons,
  projectAddress,
  locale,
  labels,
}: ResumeCardProps): ReactElement | null {
  const [shown, setShown] = useState<Shown | undefined>(() =>
    beforeTheDeviceAnswers(lessons),
  );

  useEffect(() => {
    setShown(whatToShow(lessons));
  }, [lessons]);

  if (shown === undefined) {
    return null;
  }

  if (shown.kind === 'finished') {
    return (
      <section aria-labelledby="resume-heading" className={styles.card}>
        <h2 className={styles.heading} id="resume-heading">
          {labels.finishedHeading}
        </h2>
        <p>{labels.finishedBody}</p>
        <a className={styles.action} href={projectAddress}>
          {labels.projectAction}
        </a>
      </section>
    );
  }

  const { lesson } = shown;
  const href =
    shown.kind === 'continue'
      ? (lesson.stepAddresses[shown.position - 1] ?? lesson.address)
      : lesson.address;

  return (
    <section aria-labelledby="resume-heading" className={styles.card}>
      <h2 className={styles.heading} id="resume-heading">
        {shown.kind === 'continue' ? labels.continueHeading : labels.startHeading}
      </h2>
      <img
        alt={lesson.coverAlt}
        className={styles.cover}
        height={lesson.coverHeight}
        src={lesson.coverSrc}
        width={lesson.coverWidth}
      />
      <p className={styles.title}>{lesson.title}</p>
      {/*
        Two whole sentences, each from its own plural template. Nothing here joins a
        translated string to another, and nothing puts a number beside a word and hopes the
        other language agrees about where it goes.
      */}
      <ul className={styles.facts}>
        <li>
          {plural(
            shown.kind === 'continue' ? shown.stepsLeft : lesson.stepCount,
            labels.stepsLeftOne,
            labels.stepsLeftOther,
            locale,
          )}
        </li>
        <li>
          {plural(
            shown.kind === 'continue' ? shown.minutesLeft : lesson.minutes,
            labels.minutesLeftOne,
            labels.minutesLeftOther,
            locale,
          )}
        </li>
      </ul>
      <a className={styles.action} href={href}>
        {shown.kind === 'continue' ? labels.continueAction : labels.startAction}
      </a>
    </section>
  );
}

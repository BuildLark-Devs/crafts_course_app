'use client';

import { type ReactElement, useEffect, useState } from 'react';
import { fill, type LocaleCode, pluralCategory } from '../core/index';
import {
  type LessonShape,
  lessonSummary,
  type ProgressRecord,
  summariseLessons,
} from '../engine/index';
import { readProgress, readRecord, subscribeToProgress } from './lesson-progress';
import styles from './progress.module.css';

/**
 * How far a learner has got, in one place or another.
 *
 * **One component used in three places**, because a unit's summary, a course's and a lesson's differ
 * only in their numbers and their noun. Three components would be three places for the same question
 * to be answered slightly differently.
 *
 * It runs in the browser because what it reports lives on the learner's device and the page is built
 * before any learner exists. That is also why it reads the record itself rather than being handed a
 * total: a built page cannot know one.
 *
 * **It pluralises with the i18n layer's own functions, not a copy of them.** `Messages` holds
 * functions and cannot cross into a client component, so what arrives is the two templates and the
 * locale, and `pluralCategory` and `fill` — both already exported by `core` — do the rest. Writing a
 * second plural rule here is the mistake this avoids.
 *
 * **Nothing here is a judgement.** FR-015: with nothing recorded it reads *not started*, never "0 of
 * 8", and nothing suggests the learner is behind, late or failing. A course for somebody making
 * decorations at their kitchen table has no deadline to be late for.
 */
export type ProgressScope =
  | { readonly kind: 'lesson'; readonly lessonId: string; readonly totalSteps: number }
  | { readonly kind: 'lessons'; readonly lessons: readonly LessonShape[] };

export interface ProgressSummaryProps {
  readonly scope: ProgressScope;
  readonly locale: LocaleCode;
  /** The plural sentence, both halves, so this never joins two translated strings (FR-017). */
  readonly one: string;
  readonly other: string;
  /** What to show when nothing is recorded at all. */
  readonly notStartedLabel: string;
}

interface Reading {
  readonly started: boolean;
  readonly done: number;
  readonly total: number;
}

function read(scope: ProgressScope): Reading {
  if (scope.kind === 'lesson') {
    const summary = lessonSummary(readProgress(scope.lessonId), scope.totalSteps);
    return { started: summary.started, done: summary.done, total: summary.total };
  }
  const record: ProgressRecord | undefined = readRecord();
  const summary = summariseLessons(scope.lessons, record);
  return { started: summary.started, done: summary.finished, total: summary.total };
}

export function ProgressSummary({
  scope,
  locale,
  one,
  other,
  notStartedLabel,
}: ProgressSummaryProps): ReactElement {
  // The first paint is the not-started reading, because the built page cannot know what this device
  // remembers and a server and a browser that disagreed would be a hydration mismatch. Rendering
  // nothing instead would make the layout jump once the real figure arrived.
  const [reading, setReading] = useState<Reading | undefined>(undefined);

  useEffect(() => {
    const refresh = (): void => setReading(read(scope));
    refresh();
    return subscribeToProgress(refresh);
  }, [scope]);

  if (reading === undefined || !reading.started) {
    return (
      <p className={styles.summary} data-started="false">
        {notStartedLabel}
      </p>
    );
  }

  // Pluralised on the total, which is the noun the sentence agrees with in both languages.
  const template = pluralCategory(locale, reading.total) === 'one' ? one : other;
  return (
    <p className={styles.summary} data-started="true">
      {fill(
        template,
        { count: reading.total, done: reading.done, total: reading.total },
        locale,
      )}
    </p>
  );
}

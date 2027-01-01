'use client';

import { type ReactElement, useEffect, useState } from 'react';
import { readRecord } from './lesson-progress';
import styles from './unit.module.css';

/**
 * Whether a unit is finished. Spec 014, FR-021, FR-021a and FR-023.
 *
 * **A PERMANENT QUIET STATE, never a celebration.** The approved methodology wanted a moment that
 * fires when a unit is complete and then stops being shown — and stopping requires remembering it
 * was seen, which is new stored state, which FR-016 forbids in the same document. The clarification
 * chose the one option where nothing is transient: there is nothing to remember because there is no
 * moment, so there is no key, no reader, no writer, no line in `clearAllProgress` and no test.
 *
 * It is also the only option where the interface never says anything it could not still mean on the
 * hundredth visit. Whether it reads as earned rather than patronising is a person's judgement and
 * no gate can make it; that is quickstart work.
 *
 * **The mark is a tick AND a word** (FR-023). Never colour alone: a learner who cannot tell sage
 * from ink still reads "Finished", and a learner who cannot read the word still sees the tick.
 */

export interface UnitProgressProps {
  /** The identifiers of every lesson in this unit. The catalogue's half, from `src/app`. */
  readonly lessonIds: readonly string[];
  readonly finishedLabel: string;
}

export function UnitProgress({
  lessonIds,
  finishedLabel,
}: UnitProgressProps): ReactElement | null {
  const [finished, setFinished] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    const progress = readRecord()?.lessons ?? {};
    setFinished(
      lessonIds.length > 0 && lessonIds.every((id) => progress[id]?.finished === true),
    );
  }, [lessonIds]);

  // Absent until the device answers, and absent for a unit that is not finished. A unit that is
  // merely in progress says nothing at all, because "not finished" is not news.
  if (finished !== true) {
    return null;
  }

  return (
    <p className={styles.finished}>
      {/* The tick is drawn inline. An icon package would be a dependency for four lines of path. */}
      <svg
        aria-hidden="true"
        className={styles.tick}
        fill="none"
        height="16"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
        viewBox="0 0 16 16"
        width="16"
      >
        <path d="M3 8.5 L6.5 12 L13 4.5" />
      </svg>
      {finishedLabel}
    </p>
  );
}

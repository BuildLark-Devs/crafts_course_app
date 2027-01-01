'use client';

import { type ReactElement, useEffect, useState } from 'react';
import {
  completeStep,
  finishLesson,
  readProgress,
  subscribeToProgress,
} from './lesson-progress';
import styles from './player.module.css';

/**
 * The control that leaves this step.
 *
 * **One component, because leaving a step is one act.** Research D5a says a step is completed when
 * the learner activates the control that takes them onward, and research D5 says the finish control
 * sits where the next-step control would be. Implementation found that those are the same control
 * wearing two faces: on any step but the last it moves the learner on, and on the last one it is how
 * they say they have finished (FR-003). Splitting them would have produced two components that are
 * never both present, each needing to know about the other's absence.
 *
 * It must run in the browser because what it writes lives on the learner's device, and because the
 * finished state it shows is not knowable when the page is built.
 *
 * **Completion is never recorded on arrival.** FR-002 forbids it, and research D5a gives the edge
 * that settles it: a learner who opens step 5 by its address has not done steps 1 to 4, and an
 * arrival-based rule would credit them with step 4. Moving on is the nearest thing to an intention
 * this site can observe.
 */
export interface StepAdvanceProps {
  readonly lessonId: string;
  readonly position: number;
  /** Where moving on goes, or `undefined` on the last step, where finishing takes its place. */
  readonly nextHref: string | undefined;
  readonly nextLabel: string;
  readonly finishLabel: string;
  readonly finishedLabel: string;
}

export function StepAdvance({
  lessonId,
  position,
  nextHref,
  nextLabel,
  finishLabel,
  finishedLabel,
}: StepAdvanceProps): ReactElement {
  const [finished, setFinished] = useState(false);

  // Read after mount, never during render: the built page cannot know this and a server and a
  // browser that disagreed would be a hydration mismatch. The subscription is what makes a second
  // tab's finish show up here (FR-011).
  useEffect(() => {
    const refresh = (): void => setFinished(readProgress(lessonId)?.finished === true);
    refresh();
    return subscribeToProgress(refresh);
  }, [lessonId]);

  if (nextHref !== undefined) {
    return (
      <a
        className={`${styles.control} ${styles.forward}`}
        href={nextHref}
        onClick={() => completeStep(lessonId, position)}
      >
        {nextLabel}
      </a>
    );
  }

  // The finished state stays on screen rather than the control disappearing. A learner who wonders
  // whether it registered can see that it did; removing it would make "did that work?" look exactly
  // like a failure.
  if (finished) {
    return (
      <span className={styles.control} data-finished="true">
        {finishedLabel}
      </span>
    );
  }

  return (
    <button
      className={`${styles.control} ${styles.forward}`}
      onClick={() => {
        finishLesson(lessonId, position);
        setFinished(true);
      }}
      type="button"
    >
      {finishLabel}
    </button>
  );
}

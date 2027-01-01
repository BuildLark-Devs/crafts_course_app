import type { ReactElement } from 'react';
import styles from './step-progress.module.css';

/**
 * Where you are in this lesson, at a glance. Spec 014.
 *
 * **It reads NOTHING from the learner's device, and that is a deviation from the plan made on
 * purpose.** The plan had this marking the completed steps as well, which would need the record,
 * which means a client component on the step page. Two things argue against it and they point the
 * same way:
 *
 * 1. **The budget is thinnest exactly here.** The worst step page measured 744 KB against 780, so
 *    about 36 KB of headroom, and whatever is added lands on 304 of the 403 pages. FR-008 keeps
 *    the navigation off this page to protect that headroom; spending it on a second rendering of
 *    information the position already carries would undo the saving in the same specification.
 * 2. **A segment that is plain and then becomes filled is the same defect as a zero that becomes
 *    six**, one shape further out. Reading no record means there is no moment at which this is
 *    wrong.
 *
 * Position and total are content facts, known when the page is built, so this is honest in the
 * pre-rendered bytes and never changes afterwards.
 *
 * **`aria-hidden`, because `StepNavigation` already says "Step 4 of 8" in words.** A bar that
 * repeated it would make a screen reader announce the position twice, and the second announcement
 * would carry no information the first did not.
 */
export interface StepProgressProps {
  /** One-based, as the address states it. */
  readonly position: number;
  readonly total: number;
}

export function StepProgress({ position, total }: StepProgressProps): ReactElement {
  return (
    <ol aria-hidden="true" className={styles.track}>
      {Array.from({ length: total }, (_unused, index) => {
        const place = index + 1;
        return (
          <li
            className={
              place < position
                ? styles.behind
                : place === position
                  ? styles.here
                  : styles.ahead
            }
            key={place}
          />
        );
      })}
    </ol>
  );
}

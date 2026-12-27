'use client';

import { type ReactElement, useState } from 'react';
import { clearAllProgress, clearLesson } from './lesson-progress';
import styles from './progress.module.css';

/**
 * How a learner forgets what this device remembers.
 *
 * **One component, two scopes.** On a lesson's materials page it clears that lesson; on the course
 * page it clears everything. They differ in what they remove and what they say, which is not enough
 * to be two components.
 *
 * **The confirmation is a second action in the page, not a dialog.** A dialog is harder to leave than
 * the thing it guards, and a learner who opened this by accident should be able to walk away by
 * ignoring it. What appears is a plain sentence and two controls: one that clears, one that does not.
 *
 * **Nothing here hurries anybody.** FR-021 and the constitution's sixth principle forbid a countdown,
 * a deadline, and any suggestion that waiting costs something. The sentence states a fact about the
 * action; it does not try to make the learner feel anything about it. "Keep it" is offered as an
 * equal, not as the small print under a bright button.
 */
export type ClearScope =
  | { readonly kind: 'lesson'; readonly lessonId: string }
  | { readonly kind: 'everything' };

export interface ClearProgressProps {
  readonly scope: ClearScope;
  /** What the control that opens this says, already resolved for the scope. */
  readonly label: string;
  readonly warning: string;
  readonly confirmLabel: string;
  readonly keepLabel: string;
}

export function ClearProgress({
  scope,
  label,
  warning,
  confirmLabel,
  keepLabel,
}: ClearProgressProps): ReactElement {
  const [asking, setAsking] = useState(false);

  if (!asking) {
    return (
      <button className={styles.clear} onClick={() => setAsking(true)} type="button">
        {label}
      </button>
    );
  }

  return (
    <div className={styles.confirm}>
      {/* One sentence, one key. Never assembled from pieces (FR-017). */}
      <p>{warning}</p>
      <button
        className={styles.clear}
        onClick={() => {
          if (scope.kind === 'lesson') clearLesson(scope.lessonId);
          else clearAllProgress();
          setAsking(false);
        }}
        type="button"
      >
        {confirmLabel}
      </button>
      <button className={styles.clear} onClick={() => setAsking(false)} type="button">
        {keepLabel}
      </button>
    </div>
  );
}

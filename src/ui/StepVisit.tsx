'use client';

import { useEffect } from 'react';
import { recordVisit } from './lesson-progress';

/**
 * Records that the learner reached this step.
 *
 * Renders nothing. It exists because the step page is a built file and progress lives on the
 * learner's device, so something must run in the browser to write it, and that something should be
 * as small as possible.
 *
 * Reaching the last step is what records completion (FR-026). FR-015 depends on it: without a
 * completion flag a finished lesson is indistinguishable from one stopped on its last step, and the
 * two must reopen differently.
 */
export interface StepVisitProps {
  readonly lessonId: string;
  readonly position: number;
  readonly isLast: boolean;
}

export function StepVisit({ lessonId, position, isLast }: StepVisitProps): null {
  useEffect(() => {
    recordVisit(lessonId, position, isLast);
  }, [lessonId, position, isLast]);

  return null;
}

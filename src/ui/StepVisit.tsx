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
 * **It records being here, and nothing more.** Spec 004 made reaching the last step record
 * completion; spec 007's FR-002 forbids that, because displaying a step says nothing about whether
 * the learner did it. Completion is written by the control that *leaves* a step (research D5a) and
 * finishing is written by the control the learner presses on the last one (FR-003). What stays here
 * is where to come back to (FR-004), which arriving genuinely does establish.
 */
export interface StepVisitProps {
  readonly lessonId: string;
  readonly position: number;
}

export function StepVisit({ lessonId, position }: StepVisitProps): null {
  useEffect(() => {
    recordVisit(lessonId, position);
  }, [lessonId, position]);

  return null;
}

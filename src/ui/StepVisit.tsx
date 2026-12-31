'use client';

import { type ReactElement, useEffect, useState } from 'react';
import { progressWriteFailed, recordVisit } from './lesson-progress';
import styles from './progress.module.css';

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

/**
 * Tells the learner, once, that this browser cannot save their place.
 *
 * **"Once" means once per load of the application**, which is what `progressWriteFailed` can
 * honestly promise. The conditions that stop `localStorage` working generally stop every part of it
 * working, so remembering "I already said this" in the thing that is broken is not a plan (research
 * D7). Moving between steps is a client-side transition and keeps the flag; a hard reload clears it
 * and the learner is told again. quickstart.md §6 states that boundary, because a reader who
 * expected "once, ever" would be wrong and would have no way to find out.
 *
 * It renders nothing at all until a write has actually failed, so a learner whose browser works
 * never learns that this message exists.
 *
 * It takes no lesson and no step, because the flag is about the browser and not about either. It
 * sits after `StepVisit` in the tree, so that component's effect — the one that attempts the write —
 * has already run by the time this one reads the flag.
 */
export interface StorageNoticeProps {
  readonly message: string;
}

export function StorageNotice({ message }: StorageNoticeProps): ReactElement | null {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(progressWriteFailed());
  }, []);

  if (!failed) return null;

  return (
    <p className={styles.cannotSave} role="status" aria-live="polite">
      {message}
    </p>
  );
}

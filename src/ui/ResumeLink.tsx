'use client';

import { type ReactElement, useEffect, useState } from 'react';
import { openingView } from '../engine/index';
import { readProgress } from './lesson-progress';
import styles from './player.module.css';

/**
 * Where a learner carries on from.
 *
 * **It offers a control; it does not redirect.** That choice was made during implementation and is
 * worth stating, because redirecting looks like the obvious reading of FR-014. FR-013 requires a
 * learner to reach the materials from any step *and back again without losing their place*. A
 * materials page that bounced them to the remembered step would make that impossible: the one
 * action FR-013 exists to protect would be the one action that could not be performed. FR-014 asks
 * for the step to be remembered, which a control satisfies, and FR-015's "reopen at its beginning"
 * is the materials page itself.
 *
 * Which control appears is `openingView`'s decision, not this component's: a lesson never opened
 * and a lesson finished both offer the first step, and one stopped part-way offers both.
 *
 * Client-side because progress lives on the device and the page is a built file. The first render
 * matches the server's, so a learner never sees a resume control flicker into something else.
 *
 * **Every prop is a plain value.** A client component's props cross a serialisation boundary, so a
 * function or a Messages object cannot be passed: the build says so, and it said so here. The
 * addresses and the labels are therefore resolved by src/app, one per position, which also keeps
 * address-building where research D1 put it. src/ui/LanguageSwitcher.tsx took plain strings for the
 * same reason in spec 003, and this component should have followed it from the start.
 */
/** One step a learner could be sent to: where it is, and how to name it. */
export interface StepLink {
  readonly href: string;
  readonly label: string;
}

export interface ResumeLinkProps {
  readonly lessonId: string;
  /** Indexed by position minus one, so steps[0] is step 1. */
  readonly steps: readonly StepLink[];
  readonly startLabel: string;
}

export function ResumeLink({
  lessonId,
  steps,
  startLabel,
}: ResumeLinkProps): ReactElement {
  const [resumeAt, setResumeAt] = useState<number | undefined>(undefined);

  useEffect(() => {
    const view = openingView(readProgress(lessonId), steps.length);
    setResumeAt(view.kind === 'step' ? view.position : undefined);
  }, [lessonId, steps.length]);

  const resume = resumeAt === undefined ? undefined : steps[resumeAt - 1];
  const first = steps[0];

  return (
    <nav className={styles.controls}>
      {resume === undefined ? null : (
        <a className={styles.control} href={resume.href}>
          {resume.label}
        </a>
      )}
      {first === undefined ? null : (
        <a className={styles.control} href={first.href}>
          {startLabel}
        </a>
      )}
    </nav>
  );
}

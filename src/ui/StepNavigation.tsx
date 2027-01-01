import type { ReactElement, ReactNode } from 'react';
import type { Messages } from '../core/index';
import styles from './player.module.css';

/**
 * Where a learner can go from here.
 *
 * A control is **not rendered** where there is nowhere to go, rather than rendered and disabled:
 * `stepPosition` returns `previous` and `next` as absent at the ends for exactly this reason
 * (FR-003). A disabled control still takes up a touch target a learner might aim at.
 *
 * Every control carries the shared class that sets the minimum touch size. The gates assert the
 * class is there and that it sets the minimum; nothing measures the rendered size, because jsdom
 * does no layout (research D7).
 *
 * Spec 007 took the onward control out of here and into `advance`, because leaving a step now writes
 * something to the learner's device and this component is built, not run. What arrives is a finished
 * element: this one still decides where it sits.
 */
export interface StepNavigationProps {
  readonly position: number;
  readonly total: number;
  readonly previousHref: string | undefined;
  /** The control that leaves this step: onward, or on the last step, finishing. */
  readonly advance: ReactNode;
  readonly materialsHref: string;
  readonly materialsLabel: string;
  readonly messages: Messages;
}

export function StepNavigation({
  position,
  total,
  previousHref,
  advance,
  materialsHref,
  materialsLabel,
  messages,
}: StepNavigationProps): ReactElement {
  return (
    <nav className={styles.controls}>
      {previousHref !== undefined ? (
        <a className={styles.control} href={previousHref}>
          {messages.t('step.previous')}
        </a>
      ) : null}
      {/*
        The way back to the lesson, shaped as the approved mockup's back chip. IT STAYS HERE,
        in the control row, and is NOT repeated above the heading where the mockup draws it: a
        second link to the same page would be two ways to one place on the thinnest-budget page
        in the course, and the one that already shipped is the one a learner has learned. The
        surface changes; the link does not move. Recorded in plan.md's deviations table.
      */}
      <a className={`${styles.control} chip`} href={materialsHref}>
        {materialsLabel}
      </a>
      {advance}
      <span className={styles.position}>
        {messages.t('step.position', { position, total })}
      </span>
    </nav>
  );
}

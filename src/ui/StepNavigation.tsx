import type { ReactElement } from 'react';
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
 */
export interface StepNavigationProps {
  readonly position: number;
  readonly total: number;
  readonly previousHref: string | undefined;
  readonly nextHref: string | undefined;
  readonly materialsHref: string;
  readonly materialsLabel: string;
  readonly messages: Messages;
}

export function StepNavigation({
  position,
  total,
  previousHref,
  nextHref,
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
      <a className={styles.control} href={materialsHref}>
        {materialsLabel}
      </a>
      {nextHref !== undefined ? (
        <a className={styles.control} href={nextHref}>
          {messages.t('step.next')}
        </a>
      ) : null}
      <span className={styles.position}>
        {messages.t('step.position', { position, total })}
      </span>
    </nav>
  );
}

'use client';

import { type ReactElement, useEffect, useState } from 'react';
import { subscribeToProgress } from './lesson-progress';
import styles from './meter.module.css';
import { type ProgressReading, type ProgressScope, readScope } from './progress-reading';

/**
 * A proportion, drawn as a ring or as a bar. Spec 016, FR-006 to FR-011.
 *
 * **ONE COMPONENT AND NOT TWO, and the plan said two.** It predicted `ProgressRing` and
 * `CourseUnits`; reading the code showed that `ProgressSummary` and `UnitProgress` already render
 * a unit's sentence and its finished mark, so the only thing a unit card was missing was the bar
 * -- which is the same proportion as the ring, drawn flat. A second component would have been a
 * second reading of the same record and a third name in `player-surface`'s list.
 *
 * It is called a METER rather than a ring because it draws both. A component named for one of its
 * two shapes is the quietly-wrong name this project has recorded six times as the way defects
 * start.
 *
 * **FR-011 still holds**: there is exactly one ring in this interface's vocabulary, and this is
 * it, reused on the course page and on each unit page.
 *
 * **NOTHING RENDERS BEFORE THE DEVICE ANSWERS** (FR-008) -- not an empty ring, not a placeholder,
 * not a zero. An empty shape is a shape that visibly jumps when the real figure arrives, and spec
 * 014 recorded that absent and empty fail on different assertions. This project has put a
 * derivation needing the learner's record into `src/app` once, in spec 009, where it ran at build
 * time before any learner existed and shipped a flag false for everyone forever; 010, 011 and 014
 * each recorded the same lesson. This is the fifth writing of it.
 *
 * **The SVG is `aria-hidden` and says nothing.** The percentage inside the ring is for the eye.
 * FR-007 requires a figure to say what it is a proportion OF, and `{n} of {m} lessons finished`
 * -- rendered beside this by `ProgressSummary`, from a key that existed before this specification
 * -- is the sentence that does. Announcing both would say everything twice.
 *
 * Nothing here moves: the arc is drawn at its length, never grown into place (FR-005).
 */

/** Radius and stroke come from the approved mockup, which drew the ring this project approved. */
const RADIUS = 26;
const STROKE = 7;
const SIZE = 2 * (RADIUS + STROKE / 2) + 1;
/** 2 x pi x 26 = 163.36. Computed, never written down by hand. */
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export interface ProgressMeterProps {
  readonly scope: ProgressScope;
  readonly shape: 'ring' | 'bar';
}

/** The filled fraction, clamped, and 0 for a total of 0 rather than a division by zero. */
export function meterFraction(reading: ProgressReading): number {
  if (reading.total <= 0) return 0;
  return Math.min(1, Math.max(0, reading.done / reading.total));
}

export function ProgressMeter({ scope, shape }: ProgressMeterProps): ReactElement | null {
  const [reading, setReading] = useState<ProgressReading | undefined>(undefined);

  useEffect(() => {
    const refresh = (): void => setReading(readScope(scope));
    refresh();
    return subscribeToProgress(refresh);
  }, [scope]);

  if (reading === undefined) return null;

  const fraction = meterFraction(reading);

  if (shape === 'bar') {
    return (
      <div className={`surface-bar ${styles.bar}`}>
        <span style={{ width: `${Math.round(fraction * 100)}%` }} />
      </div>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className={styles.ring}
      height={SIZE}
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      width={SIZE}
    >
      <circle
        cx={SIZE / 2}
        cy={SIZE / 2}
        fill="none"
        r={RADIUS}
        stroke="var(--rule)"
        strokeWidth={STROKE}
      />
      <circle
        cx={SIZE / 2}
        cy={SIZE / 2}
        fill="none"
        r={RADIUS}
        stroke="var(--sage)"
        strokeDasharray={CIRCUMFERENCE}
        strokeDashoffset={CIRCUMFERENCE * (1 - fraction)}
        strokeLinecap="round"
        strokeWidth={STROKE}
        transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
      />
      <text
        className={styles.figure}
        dominantBaseline="middle"
        textAnchor="middle"
        x={SIZE / 2}
        y={SIZE / 2}
      >
        {`${Math.round(fraction * 100)}%`}
      </text>
    </svg>
  );
}

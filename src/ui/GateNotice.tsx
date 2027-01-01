'use client';

import { type ReactElement, useEffect, useState } from 'react';
import styles from './a11y.module.css';

/**
 * Says WHY a learner was refused, on the page the gate sent them to.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * AFTER MOUNT, AND THAT IS NOT A HABIT — IT IS WHAT KEEPS THE PAGE PRE-RENDERED.
 *
 * Reading `searchParams` in a page makes that page dynamic, and constitution v2.0.0 permits the
 * server to decide whether a learner may have a page and NOTHING else: "it MUST NOT alter,
 * assemble, reorder or personalise what is then served". A landing page composed per request would
 * be the server doing a second thing, and this specification would have spent an amendment on
 * nothing. So the page is the same pre-rendered bytes for everybody, and WHICH of its own
 * sentences is shown is decided on the device.
 *
 * It is the fifth time this project has had to put something after mount for a reason like this.
 * Spec 009 put a derivation in `src/app`, which runs before any learner exists, and shipped a flag
 * that was false for everyone forever; 010, 011 and 014 each recorded the same lesson.
 *
 * WITH NO SCRIPTS, NOTHING APPEARS, and that is acceptable here in a way it would not be on a
 * lesson: the landing page's own text already addresses somebody who has not bought the course,
 * which is the commonest reason to arrive. FR-018 requires the page to work without scripts, and it
 * does — this adds a sentence for the rarer cases rather than carrying the page.
 *
 * NOTHING ABOUT THE LEARNER TRAVELS IN THE ADDRESS. The parameter names a reason, not a person: no
 * address, no identifier, no history. That is why it is allowed to exist at all.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */
export function GateNotice({
  parameter,
  sentences,
}: Readonly<{
  /** The query parameter the gate sets. */
  parameter: string;
  /**
   * Reason to sentence, already resolved for this locale. A client component takes plain values:
   * `Messages` holds functions and cannot cross the boundary (spec 004).
   */
  sentences: Readonly<Record<string, string>>;
}>): ReactElement | null {
  const [reason, setReason] = useState<string | null>(null);

  useEffect(() => {
    const given = new URLSearchParams(globalThis.location.search).get(parameter);
    setReason(given);
  }, [parameter]);

  if (reason === null) return null;
  const sentence = sentences[reason];
  if (sentence === undefined) return null;

  return (
    <p className={styles.gateNotice} role="status">
      {sentence}
    </p>
  );
}

'use client';

import { type ReactElement, useCallback, useEffect, useRef, useState } from 'react';
import styles from './player.module.css';

/**
 * Keeping the screen awake while a learner's hands are busy.
 *
 * The platform's Screen Wake Lock API, so no dependency (research D6). Three things about it are
 * requirements rather than details:
 *
 * - **Off unless asked.** Holding a device awake drains a battery, and a learner who did not ask
 *   for that should not get it (FR-018).
 * - **Released on leaving.** The lock goes when this component does, so a lesson left open in a
 *   background tab is not quietly holding the screen on.
 * - **Honest when refused.** A device that will not honour it is told to the learner rather than
 *   shown a control that claims to be on (FR-017). This is the half that gets skipped, and the
 *   half a learner notices when their screen goes dark mid-step.
 *
 * Browsers drop the lock when a tab is hidden, so it is re-acquired on becoming visible again. That
 * is the platform's behaviour and not a bug to work around.
 */

/** What the API gives back. Typed here because the lib target does not describe it. */
interface WakeLock {
  release: () => Promise<void>;
}

interface WakeLockCapableNavigator {
  wakeLock?: { request: (type: 'screen') => Promise<WakeLock> };
}

function wakeLockApi(): WakeLockCapableNavigator['wakeLock'] {
  return (globalThis.navigator as WakeLockCapableNavigator | undefined)?.wakeLock;
}

/** Plain strings, because props cross a serialisation boundary into the browser. */
export interface KeepAwakeToggleProps {
  readonly onLabel: string;
  readonly offLabel: string;
  readonly unavailableLabel: string;
}

export function KeepAwakeToggle({
  onLabel,
  offLabel,
  unavailableLabel,
}: KeepAwakeToggleProps): ReactElement | null {
  const [wanted, setWanted] = useState(false);
  const [refused, setRefused] = useState(false);
  const [supported, setSupported] = useState(false);
  const held = useRef<WakeLock | undefined>(undefined);

  // Feature detection happens after mount, because the server rendering this page has no navigator
  // and a control that appears and then vanishes is worse than one that appears a moment late.
  useEffect(() => {
    setSupported(wakeLockApi() !== undefined);
  }, []);

  const release = useCallback(() => {
    const lock = held.current;
    held.current = undefined;
    void lock?.release().catch(() => {
      // Already gone, which is the state we wanted.
    });
  }, []);

  useEffect(() => {
    if (!wanted) {
      release();
      return;
    }

    let abandoned = false;

    const acquire = async (): Promise<void> => {
      const api = wakeLockApi();
      if (api === undefined) return;
      try {
        const lock = await api.request('screen');
        if (abandoned) {
          void lock.release().catch(() => undefined);
          return;
        }
        held.current = lock;
        setRefused(false);
      } catch {
        // A device may refuse for reasons the learner can do nothing about: low battery, a policy,
        // or no permission. Saying so is the requirement; guessing which is not.
        setRefused(true);
      }
    };

    void acquire();

    // Browsers drop the lock on a hidden tab, so it is taken again when the learner comes back.
    const onVisible = (): void => {
      if (document.visibilityState === 'visible' && held.current === undefined)
        void acquire();
    };
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      abandoned = true;
      document.removeEventListener('visibilitychange', onVisible);
      release();
    };
  }, [wanted, release]);

  if (!supported) {
    return <p className={styles.position}>{unavailableLabel}</p>;
  }

  return (
    <div>
      <button
        className={styles.control}
        onClick={() => setWanted((previous) => !previous)}
        type="button"
      >
        {wanted ? offLabel : onLabel}
      </button>
      {refused ? <p className={styles.position}>{unavailableLabel}</p> : null}
    </div>
  );
}

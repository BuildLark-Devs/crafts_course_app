'use client';

import { type ReactElement, useEffect, useState } from 'react';
import styles from './a11y.module.css';

/**
 * Tells a learner that what they are reading is the copy stored on their device.
 *
 * Only when there is no connection. With one, the worker serves the published lesson and there is
 * nothing to say — which is FR-024, and the reason it is network-first: a learner who is online
 * cannot be reading a superseded precaution, so this notice cannot appear beside one.
 *
 * After mount, because `navigator.onLine` has no meaning at build time. Takes the resolved sentence
 * as a plain value: `Messages` holds functions and cannot cross the client boundary (spec 004).
 *
 * There is deliberately NO sentence for a lesson that was never visited. With no connection and no
 * stored copy there is no page on which to render one, and the browser's own failure is what a
 * learner sees. Quickstart §4 judges whether that is acceptable rather than assuming it.
 */
export function OfflineNotice({
  storedCopy,
}: Readonly<{ storedCopy: string }>): ReactElement | null {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const update = (): void => {
      setOffline(!navigator.onLine);
    };
    update();
    globalThis.addEventListener('online', update);
    globalThis.addEventListener('offline', update);
    return () => {
      globalThis.removeEventListener('online', update);
      globalThis.removeEventListener('offline', update);
    };
  }, []);

  if (!offline) return null;

  return (
    <p className={styles.offlineNotice} role="status" aria-live="polite">
      {storedCopy}
    </p>
  );
}

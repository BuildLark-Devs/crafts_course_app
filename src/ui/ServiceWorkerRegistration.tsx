'use client';

import { useEffect } from 'react';

/**
 * Registers the service worker, after mount and never before.
 *
 * After mount for two reasons. A learner without scripts must be unaffected: they get the
 * pre-rendered page, which is the whole page, and nothing here changes that. And `src/app` runs at
 * build time, where no learner exists — which specs 009, 010 and 011 each proved by building it and
 * finding a derivation that was false for everyone forever.
 *
 * It renders nothing. There is no markup for a built test to find, which is exactly what
 * `tests/built/offline.test.ts` asserts.
 */
export function ServiceWorkerRegistration(): null {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    void navigator.serviceWorker.register('/sw.js').catch(() => {
      // A browser that refuses the worker is a browser without offline, not an error a learner
      // should be shown. Everything else on the page works exactly as before.
    });
  }, []);

  return null;
}

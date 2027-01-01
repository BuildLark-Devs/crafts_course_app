/**
 * Where the gate gets the three things it cannot invent, and WHAT IT DOES WHEN IT HAS NONE.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * IT FAILS CLOSED, AND THAT IS NOT A PLACEHOLDER.
 *
 * A gate with no store cannot verify anybody, so it must not admit anybody. The alternative — let
 * requests through while the store is unconfigured — is a door that stands open for exactly as long
 * as somebody forgets to finish a deployment, and nothing anywhere would report it.
 *
 * So these return `null` until an adapter is wired in, every caller treats `null` as "refuse", and
 * the six public pages keep answering. A course nobody can read is a visible fault; a course
 * everybody can read is an invisible one.
 *
 * ONE COMPOSITION POINT RATHER THAN THREE. Spec 012 spent three specifications undoing three copies
 * of `storage()`; three factories would be three places to forget.
 *
 * THERE IS NO STORE ADAPTER YET, AND THAT IS RECORDED RATHER THAN HIDDEN.
 * `firebase-admin@14.7.0` declares `engines.node >= 22` and still fails to install: its transitive
 * `@firebase/util@1.15.4` requires Node >= 24.12.0, where 1.15.3 required >= 20. This project's
 * floor is 22.22.2, set by jsdom 31 and enforced by `engine-strict`. Pinning a transitive
 * dependency of a security-relevant SDK, raising the whole project's Node floor, or writing
 * Google's authentication by hand — which the constitution puts last — is the maintainer's
 * decision, as tasks.md T143.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

import { type Clock, systemClock } from './clock';
import type { Emailer } from './email';
import type { AccessStore } from './store';

interface AccessRuntime {
  readonly store: AccessStore | null;
  readonly emailer: Emailer | null;
  readonly clock: Clock;
}

let runtime: AccessRuntime = { store: null, emailer: null, clock: systemClock };

/**
 * Hand the gate what it needs.
 *
 * Called once by the composition root when the adapters exist, and by tests with fakes. It is the
 * only way in, so there is no second path a future adapter could arrive by.
 */
export function configureAccess(next: Partial<AccessRuntime>): void {
  runtime = { ...runtime, ...next };
}

/** The store, or `null`, which every caller must treat as "refuse". */
export function accessStore(): AccessStore | null {
  return runtime.store;
}

/** The emailer, or `null`, which means a code cannot be sent and must not be claimed to be. */
export function accessEmailer(): Emailer | null {
  return runtime.emailer;
}

export function accessClock(): Clock {
  return runtime.clock;
}

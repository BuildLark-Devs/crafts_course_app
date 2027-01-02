/**
 * One session at a time, as a comparison rather than a registry.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * THERE IS NO SESSION COLLECTION, AND THAT IS THE WHOLE DESIGN.
 *
 * A session is one field on the entitlement and one value in the browser, and a request is admitted
 * when they match. Nothing to prune, nothing to expire in a sweep, no list that can grow, and
 * FR-072 becomes an equality rather than a policy somebody has to apply.
 *
 * TWO NEAR-SIMULTANEOUS SIGN-INS SETTLE rather than oscillate, because a single-document write has
 * one winner and nothing here retries. The loser's device finds out on its next request.
 *
 * IT CANNOT BE ENFORCED OFFLINE, BY CONSTRUCTION. A device with no network makes no request, so
 * there is nothing to compare; it keeps serving what the worker cached, which FR-046 requires, and
 * finds out when the network returns. FR-076 states that as a property. No design closes it
 * without breaking the offline clause v2.0.0 added, and the honest table says so rather than this
 * file pretending otherwise.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

import { randomBytes } from 'node:crypto';

import type { AccessStore, EntitlementRecord } from './store';

/**
 * An opaque, unguessable session identifier.
 *
 * 256 bits from the system's own source. It is a bearer value looked up server-side, so it needs no
 * signature and there is deliberately NO FIFTH CREDENTIAL here: signing a cookie that carries the
 * address would have bought a way to tell a displaced device from a stranger, and
 * `previousSessionId` buys the same thing without a secret to keep.
 */
export function newSessionId(): string {
  return randomBytes(32).toString('base64url');
}

/**
 * Why a request was refused.
 *
 * `displaced` and `stranger` are separate because FR-074 requires the displaced device to be
 * told WHY, and being signed out with no explanation is indistinguishable from a fault.
 *
 * ──────────────────────────────────────────────────────────────────────────────────────────
 * THERE IS NO `signed-out`, AND data-model.md §3 HAS FIVE ROWS.
 *
 * Its fourth row is "signed out here: `currentSessionId` is `xyz`, the cookie is absent,
 * refused to sign-in". But a browser with no cookie is a browser with no cookie. The server
 * cannot tell one that deleted its session from one that never had a session, because the
 * thing that would have told them apart is the thing that was deleted.
 *
 * So there are FOUR server-distinguishable states, not five. A device that signed out reads
 * as `stranger` here. Sending it to the sign-in page rather than the landing page is possible
 * and worth doing, but that is the DEVICE remembering, not the server knowing — and a fifth
 * variant here would have been a branch nothing could ever produce, which is what spec 002
 * deleted `W-UNREACHABLE` for.
 * ──────────────────────────────────────────────────────────────────────────────────────────
 */
export type Refusal = 'stranger' | 'displaced';

export type Admission =
  | { readonly admitted: true; readonly email: string }
  | { readonly admitted: false; readonly refusal: Refusal };

/**
 * The five states of data-model.md §3, as one comparison.
 *
 * | entitlement's `currentSessionId` | the browser's cookie | outcome        |
 * | ------------------------------- | -------------------- | -------------- |
 * | absent                           | absent               | stranger       |
 * | `abc`                            | `abc`                | **admitted**   |
 * | `xyz`, with `abc` behind it      | `abc`                | displaced      |
 * | `xyz`                            | absent               | signed-out     |
 * | no entitlement at all            | anything             | stranger       |
 */
export async function admit(
  store: AccessStore,
  sessionId: string | null,
): Promise<Admission> {
  if (sessionId === null || sessionId === '') {
    return { admitted: false, refusal: 'stranger' };
  }

  const record = await store.findBySession(sessionId);
  if (record === null) return { admitted: false, refusal: 'stranger' };

  if (record.currentSessionId === sessionId) {
    return { admitted: true, email: record.email };
  }
  if (record.previousSessionId === sessionId) {
    return { admitted: false, refusal: 'displaced' };
  }
  return { admitted: false, refusal: 'stranger' };
}

export interface SignIn {
  readonly sessionId: string;
  /** Whether this sign-in closed a session somewhere else. FR-073 makes the page say so. */
  readonly closedAnother: boolean;
}

/**
 * Open a session for an address that has an entitlement, closing whatever was open before.
 *
 * The previous session is KEPT, in `previousSessionId`, so the device it belonged to can be told
 * what happened rather than merely refused.
 */
export async function openSession(
  store: AccessStore,
  email: string,
): Promise<SignIn | null> {
  const record = await store.readEntitlement(email);
  if (record === null) return null;

  const sessionId = newSessionId();
  const next: EntitlementRecord = {
    ...record,
    currentSessionId: sessionId,
    previousSessionId: record.currentSessionId,
  };
  await store.writeEntitlement(next);
  return { sessionId, closedAnother: record.currentSessionId !== null };
}

/**
 * Leave deliberately.
 *
 * The session is forgotten on BOTH fields, so the device that signed out reads as `signed-out`
 * rather than `displaced`: it was not pushed out by anybody and must not be told it was.
 */
export async function closeSession(store: AccessStore, sessionId: string): Promise<void> {
  const record = await store.findBySession(sessionId);
  if (record === null) return;
  if (record.currentSessionId !== sessionId) return;

  await store.writeEntitlement({
    ...record,
    currentSessionId: null,
    previousSessionId: null,
  });
}

/**
 * What a purchase grants, and what survives asking to be forgotten.
 */

import type { Clock } from './clock';
import type { AccessStore } from './store';

export interface Purchase {
  readonly email: string;
  readonly reference: string;
  readonly amountInCents: number;
}

/**
 * Record that this address has bought the course.
 *
 * IDEMPOTENT BY THE ADDRESS, not by the event: a second approved purchase from the same buyer
 * leaves the first entitlement exactly as it was, including its session. That is not only tidiness
 * — overwriting would sign the buyer out of the device they are reading on, for paying again.
 *
 * It grants whether or not anybody has ever signed in with the address, because FR-038 says the
 * ordinary case is that the buyer pays first and exists second. The address Wompi reports is the
 * only identifier there is at that moment.
 */
export async function grantEntitlement(
  store: AccessStore,
  clock: Clock,
  purchase: Purchase,
): Promise<{ readonly granted: boolean }> {
  const existing = await store.readEntitlement(purchase.email);
  if (existing !== null) return { granted: false };

  await store.writeEntitlement({
    email: purchase.email,
    grantedAt: clock.now(),
    reference: purchase.reference,
    amountInCents: purchase.amountInCents,
    currentSessionId: null,
    previousSessionId: null,
  });
  return { granted: true };
}

/**
 * Remove the person and keep the proof of the purchase.
 *
 * FR-045c to FR-045e. THE DOCUMENT IS DELETED rather than blanked, because it is named by the
 * address and a blanked document named for a person still names them — see PurchaseProof in
 * store.ts, where that finding is recorded. Access ends with it, which is what a buyer
 * asking to be forgotten is really asking for, whether or not they know it. `grantedAt`,
 * `reference` and `amountInCents` move to a record named by the payment, attached to nobody.
 *
 * THE LANDING PAGE HAS TO SAY THIS BEFORE ANYBODY PAYS, because keeping something after a person
 * asked to be forgotten is exactly the kind of thing that must be said plainly rather than buried.
 * That is FR-045e and it is not a detail of this function; it is the reason this function is
 * allowed to keep anything at all.
 */
export async function forgetBuyer(
  store: AccessStore,
  clock: Clock,
  email: string,
): Promise<{ readonly forgotten: boolean }> {
  const existing = await store.readEntitlement(email);
  if (existing === null) return { forgotten: false };

  // The proof first, then the removal. In the other order a failure between them would leave
  // nothing at all, and what was paid for was paid for.
  await store.writePurchaseProof({
    reference: existing.reference,
    grantedAt: existing.grantedAt,
    amountInCents: existing.amountInCents,
    forgottenAt: clock.now(),
  });
  await store.deleteCode(email);
  await store.deleteEntitlement(email);
  return { forgotten: true };
}

import type { Clock } from './clock';
import { requestCode } from './code';
import { grantEntitlement } from './entitlement';
import type { AccessStore } from './store';
import { APPROVED, PRODUCTION_ENVIRONMENT, TRANSACTION_EVENT } from './wompi';

/**
 * What a verified event does, once it has been established that it is genuine.
 *
 * Authenticity is `signature.ts`'s job and is settled before anything here is called. This module
 * is about what follows, and every branch in it is a refusal somebody would otherwise have to
 * remember.
 */

/** What a handled event produced, so the route knows whether to send an email. */
export interface Handled {
  /** Whether this call is the one that claimed the event. A repeat does nothing and says so. */
  readonly claimed: boolean;
  /** Whether an entitlement was created by this call. */
  readonly granted: boolean;
  /**
   * Whom to welcome, and the code to put in the message.
   *
   * `code` MAY BE NULL, and the reason is worth knowing. `requestCode` throttles to three codes
   * an hour per address, which exists to make a short code unguessable — and a buyer who has
   * just paid is not the thing it guards against. Rather than give the purchase its own
   * issuance path around the throttle, which would be a second place for the expiry rule to
   * live, the welcome goes out either way and says what to do when it carries no code. That is
   * two whole sentences, not one assembled from halves.
   */
  readonly welcome: { readonly email: string; readonly code: string | null } | null;
  /** Why nothing happened, for a server log. Never shown to anybody. */
  readonly reason:
    | 'handled'
    | 'already-handled'
    | 'not-a-transaction'
    | 'not-approved'
    | 'test-environment'
    | 'incomplete';
}

const nothing = (reason: Handled['reason']): Handled => ({
  claimed: false,
  granted: false,
  welcome: null,
  reason,
});

/** The shape the receiver reads out of an event. Everything is optional because it is input. */
export interface TransactionEvent {
  readonly event?: unknown;
  readonly environment?: unknown;
  readonly data?: { readonly transaction?: Record<string, unknown> };
}

function text(value: unknown): string | null {
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : null;
}

/**
 * Act on a genuine event.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * THE CLAIM COMES FIRST, AND IT IS WHAT MAKES FR-030 STRUCTURAL.
 *
 * `claimEvent` writes a document named for the event's own identifier; a create that collides
 * returns `false`. So the same event arriving four times grants once and sends one email, and
 * there is no counter, no timestamp comparison and nothing for a second reader to get wrong. Wompi
 * retries three times within 24 hours unless it receives a 200, so a duplicate is ORDINARY.
 *
 * It is claimed BEFORE the grant rather than after, because the failure that matters is two
 * concurrent retries both granting. Claiming first means at most one of them proceeds; claiming
 * last would mean both do and the second finds the entitlement already there — which happens to be
 * safe today, only because `grantEntitlement` is itself idempotent by address. Relying on two
 * things being idempotent when one ordering makes it one thing is how a defect waits.
 *
 * A TEST EVENT NEVER GRANTS. FR-032. The environment is read from what the provider says about
 * itself, not inferred from a key's prefix — inferring it would mean reading part of a
 * credential's value, and `credentials.ts` reveals none.
 *
 * THE BUYER NEED NOT EXIST. FR-038: the ordinary case is that somebody pays first and exists
 * second, so the address on the transaction is all there is, and the entitlement is created
 * against it whether or not anybody has ever signed in with it. A code is issued here so the
 * welcome email can carry one — which is the only thing that turns a payment into access.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */
export async function handleTransactionEvent(
  store: AccessStore,
  clock: Clock,
  event: TransactionEvent,
  eventId: string,
): Promise<Handled> {
  if (text(event.event) !== TRANSACTION_EVENT) return nothing('not-a-transaction');
  if (text(event.environment) !== PRODUCTION_ENVIRONMENT)
    return nothing('test-environment');

  const transaction = event.data?.transaction;
  if (transaction === undefined) return nothing('incomplete');
  if (text(transaction['status']) !== APPROVED) return nothing('not-approved');

  const email = text(transaction['customer_email'])?.toLowerCase() ?? null;
  const reference = text(transaction['reference']);
  const amount = transaction['amount_in_cents'];
  if (email === null || reference === null || typeof amount !== 'number') {
    return nothing('incomplete');
  }

  const claimed = await store.claimEvent(eventId, clock.now());
  if (!claimed) return nothing('already-handled');

  const { granted } = await grantEntitlement(store, clock, {
    email,
    reference,
    amountInCents: amount,
  });

  // A code goes out with the welcome whether or not the entitlement is new: a buyer whose second
  // purchase was refunded and re-made still needs a way in, and issuing one costs nothing. It is
  // the same issuance the sign-in page uses, so there is one code path and one expiry rule.
  const issued = await requestCode(store, clock, email);
  const code = issued.outcome === 'sent' ? issued.code : null;

  return {
    claimed: true,
    granted,
    welcome: { email, code },
    reason: 'handled',
  };
}

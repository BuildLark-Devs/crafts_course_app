/**
 * The records, behind a seam, and nothing else.
 *
 * This layer is DUMB ON PURPOSE: it reads and writes documents and holds no rule. Whether a
 * purchase proof survives removal, whether a code may be issued again, and whether a session is
 * the current one are decisions that live in entitlement.ts, code.ts and session.ts — one rule, one
 * place. A store that knew any of them would be a second place for each.
 *
 * Nothing here imports a database. The adapter does, and it is the only file that will.
 *
 * SEE data-model.md for what each record holds and, more importantly, for how little that is.
 */

/**
 * One purchase, by the address that paid for it. The address is also the document's name, so a
 * second approved purchase from the same buyer cannot create a second entitlement.
 */
export interface EntitlementRecord {
  readonly email: string;
  readonly grantedAt: number;
  readonly reference: string;
  readonly amountInCents: number;
  /** Which session is the live one. Absent until the first sign-in; absent is not a session. */
  readonly currentSessionId: string | null;
  /**
   * The session the one before it displaced, and THE ONLY REASON IT EXISTS is FR-074.
   *
   * research D6 said one field would do. It does not. A displaced session stops matching because
   * the field it matched was overwritten, so with one field there is nothing left to recognise and
   * a device that WAS signed in is indistinguishable from one that never was — which is precisely
   * the difference FR-074 requires, because being signed out with no explanation is
   * indistinguishable from a fault.
   *
   * ITS LIMIT, STATED RATHER THAN DISCOVERED: only the MOST RECENT displacement is recognisable.
   * A device displaced two sign-ins ago is told it is a stranger, which is true of what the record
   * knows and is not the whole truth about that device. Keeping every past session would be a list
   * that grows for ever, which is the registry this design exists to avoid.
   */
  readonly previousSessionId: string | null;
}

/**
 * What is left after a buyer asks to be forgotten: that a purchase happened, with nobody attached.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * IT IS A SEPARATE RECORD, AND data-model.md SAID IT WAS THE SAME ONE WITH FIELDS REMOVED.
 *
 * That cannot work, and the reason is the thing that made the entitlement tidy in the first place:
 * ITS DOCUMENT IS NAMED BY THE ADDRESS. A document named `someone@example.com` still holds
 * `someone@example.com` after every field inside it has been blanked — so "keep the document,
 * clear the address" keeps the address, in the one place nobody thinks to look at, and FR-045c
 * would have been satisfied in form and broken in fact.
 *
 * So forgetting MOVES the proof here and DELETES the entitlement. This record is named by the
 * provider's own transaction reference, which identifies a payment and not a person.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */
export interface PurchaseProof {
  readonly reference: string;
  readonly grantedAt: number;
  readonly amountInCents: number;
  readonly forgottenAt: number;
}

/**
 * A code in flight.
 *
 * `codeHash` and never the code: a store that held codes would be a store that hands out access.
 * `attempts` is what makes FR-041b true, and it counts on the CODE rather than on the device
 * asking, because an attacker changes device for nothing.
 */
export interface SignInCodeRecord {
  readonly email: string;
  readonly codeHash: string;
  readonly expiresAt: number;
  readonly attempts: number;
  /** How many codes this address has been sent inside the current window. FR-041c. */
  readonly issuedInWindow: number;
  readonly windowStartedAt: number;
}

export interface AccessStore {
  readEntitlement(email: string): Promise<EntitlementRecord | null>;
  writeEntitlement(record: EntitlementRecord): Promise<void>;
  deleteEntitlement(email: string): Promise<void>;
  /** The entitlement whose current or previous session is this one, if any. */
  findBySession(sessionId: string): Promise<EntitlementRecord | null>;

  writePurchaseProof(proof: PurchaseProof): Promise<void>;

  readCode(email: string): Promise<SignInCodeRecord | null>;
  writeCode(record: SignInCodeRecord): Promise<void>;
  deleteCode(email: string): Promise<void>;

  /**
   * Record that an event has been handled, and say whether this call is the one that did it.
   *
   * `false` means a previous call already claimed it — which is what makes FR-030 a property of a
   * document name rather than something the receiver has to remember. Wompi retries three times
   * within 24 hours unless it gets a 200, so a repeat is ordinary rather than exceptional.
   */
  claimEvent(eventId: string, at: number): Promise<boolean>;
}

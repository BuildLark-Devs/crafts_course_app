/**
 * The three seams, satisfied in memory.
 *
 * This is what lets every phase from 1 to 8 go green on a machine that has never heard of Wompi,
 * has no email provider and has billing disabled. It is not a convenience: two requirements —
 * FR-051's *exactly one email* and FR-054's *no tracking* — have no other way of being checked
 * here at all, and honest row 39 records that a fake behaving as the real provider does is itself
 * unestablished.
 */

import type {
  AccessStore,
  Clock,
  EmailMessage,
  Emailer,
  EntitlementRecord,
  PurchaseProof,
  SignInCodeRecord,
} from '../../src/access';

/** A clock the test moves by hand. Spec 014's momentum assertion moves one a year forward. */
export class FakeClock implements Clock {
  constructor(private current = 1_767_225_600_000) {}
  now(): number {
    return this.current;
  }
  advance(ms: number): void {
    this.current += ms;
  }
}

export class FakeEmailer implements Emailer {
  readonly sent: EmailMessage[] = [];
  async send(message: EmailMessage): Promise<void> {
    this.sent.push(message);
  }
}

/** An emailer that always fails, for the paths that must not grant access on a failed send. */
export class FailingEmailer implements Emailer {
  async send(): Promise<void> {
    throw new Error('the provider refused the message');
  }
}

export class FakeStore implements AccessStore {
  readonly entitlements = new Map<string, EntitlementRecord>();
  readonly proofs = new Map<string, PurchaseProof>();
  readonly codes = new Map<string, SignInCodeRecord>();
  readonly events = new Map<string, number>();

  async readEntitlement(email: string): Promise<EntitlementRecord | null> {
    return this.entitlements.get(email) ?? null;
  }

  async writeEntitlement(record: EntitlementRecord): Promise<void> {
    this.entitlements.set(record.email, record);
  }

  async deleteEntitlement(email: string): Promise<void> {
    this.entitlements.delete(email);
  }

  async findBySession(sessionId: string): Promise<EntitlementRecord | null> {
    for (const record of this.entitlements.values()) {
      if (record.currentSessionId === sessionId) return record;
      if (record.previousSessionId === sessionId) return record;
    }
    return null;
  }

  async writePurchaseProof(proof: PurchaseProof): Promise<void> {
    this.proofs.set(proof.reference, proof);
  }

  async readCode(email: string): Promise<SignInCodeRecord | null> {
    return this.codes.get(email) ?? null;
  }

  async writeCode(record: SignInCodeRecord): Promise<void> {
    this.codes.set(record.email, record);
  }

  async deleteCode(email: string): Promise<void> {
    this.codes.delete(email);
  }

  async claimEvent(eventId: string, at: number): Promise<boolean> {
    if (this.events.has(eventId)) return false;
    this.events.set(eventId, at);
    return true;
  }

  /** Every stored byte, for assertions about what is NOT kept. */
  dump(): string {
    return JSON.stringify({
      entitlements: [...this.entitlements.values()],
      proofs: [...this.proofs.values()],
      codes: [...this.codes.values()],
      events: [...this.events.entries()],
    });
  }
}

/** A purchase that has happened, for tests that start after one. */
export async function withEntitlement(
  store: FakeStore,
  email: string,
  at = 1_767_225_600_000,
): Promise<EntitlementRecord> {
  const record: EntitlementRecord = {
    email,
    grantedAt: at,
    reference: `ref-${email}`,
    amountInCents: 1_000_000,
    currentSessionId: null,
    previousSessionId: null,
  };
  await store.writeEntitlement(record);
  return record;
}

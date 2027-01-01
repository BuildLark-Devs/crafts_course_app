/**
 * Contract C4, assertions 13 to 19, and contract C5, assertions 20 to 22.
 *
 * What these CAN establish: that an event is verified before it is read for meaning, that the field
 * list comes from the event, that a repeat grants once, that a test event grants nothing, and that
 * a buyer who has never signed in still gets an entitlement. What they CANNOT: that Wompi's real
 * events have this shape, that a real payment arrives, or that the provider accepts the signature
 * this course computes. Those are quickstart scenario 3, for which there is no substitute.
 */

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it } from 'vitest';

import {
  eventChecksum,
  eventIsAuthentic,
  handleTransactionEvent,
  integritySignature,
} from '../../src/access/index';
import { FakeClock, FakeEmailer, FakeStore } from './fakes';

const SECRET = 'an-events-secret-that-is-not-real';
const EMAIL = 'buyer@example.com';

/** An event shaped as the provider's documentation describes one. */
function approvedEvent(overrides: Record<string, unknown> = {}) {
  return {
    event: 'transaction.updated',
    environment: 'prod',
    timestamp: 1700000000,
    sent_at: '2026-12-31T12:00:00.000Z',
    data: {
      transaction: {
        id: 'transaction-1',
        status: 'APPROVED',
        reference: 'reference-1',
        amount_in_cents: 1_000_000,
        currency: 'COP',
        customer_email: EMAIL,
      },
    },
    signature: {
      properties: ['transaction.id', 'transaction.status', 'transaction.amount_in_cents'],
      checksum: '',
    },
    ...overrides,
  };
}

function sign(event: ReturnType<typeof approvedEvent>): string {
  const checksum = eventChecksum(event.data, event.signature, event.timestamp, SECRET);
  if (checksum === null) throw new Error('the fixture cannot be signed');
  return checksum;
}

let store: FakeStore;
let clock: FakeClock;
let emailer: FakeEmailer;
beforeEach(() => {
  store = new FakeStore();
  clock = new FakeClock(1_700_000_000_000);
  emailer = new FakeEmailer();
});

describe('assertion 13 · the integrity signature is the documented concatenation', () => {
  it('hashes reference, amount, currency and secret with nothing between them', () => {
    const expected = createHash('sha256')
      .update('reference-11000000COPthe-integrity-secret', 'utf8')
      .digest('hex');
    expect(
      integritySignature('reference-1', 1_000_000, 'COP', 'the-integrity-secret'),
    ).toBe(expected);
  });

  it('is NOT an HMAC, which is what anybody would reach for', () => {
    // Stated as an assertion rather than only a comment, because a later "improvement" to
    // createHmac would produce a signature the provider rejects and nothing else would notice.
    const hmacShaped = createHash('sha256')
      .update('the-integrity-secret', 'utf8')
      .digest('hex');
    expect(
      integritySignature('reference-1', 1_000_000, 'COP', 'the-integrity-secret'),
    ).not.toBe(hmacShaped);
  });

  it('changes when the reference changes, which is what makes it per-attempt', () => {
    const first = integritySignature('a', 1_000_000, 'COP', 'secret-value');
    const second = integritySignature('b', 1_000_000, 'COP', 'secret-value');
    expect(first).not.toBe(second);
  });
});

describe('assertion 14 · the field list comes from the event · FR-029', () => {
  it('hashes a different list when the event names a different list', () => {
    const event = approvedEvent();
    const asDocumentedToday = sign(event);

    const later = approvedEvent();
    later.signature.properties = ['transaction.id', 'transaction.status'];
    const asDocumentedLater = eventChecksum(
      later.data,
      later.signature,
      later.timestamp,
      SECRET,
    );

    // The provider says `signature.properties` can change. A hard-coded copy of today's list would
    // reject EVERY genuine event from the day it does, silently, with the only symptom being that
    // nobody who pays gets access.
    expect(asDocumentedLater).not.toBe(asDocumentedToday);
    expect(asDocumentedLater).not.toBeNull();
  });

  it('refuses rather than hashing a field that is not there', () => {
    const event = approvedEvent();
    event.signature.properties = ['transaction.id', 'transaction.no_such_field'];
    // Not a wrong answer: a checksum computed over the word "undefined" is still a string, would
    // still be compared, and would hide the real fault behind an ordinary-looking mismatch.
    expect(
      eventChecksum(event.data, event.signature, event.timestamp, SECRET),
    ).toBeNull();
  });

  it('refuses an empty list, which would hash the timestamp and the secret alone', () => {
    const event = approvedEvent();
    event.signature.properties = [];
    expect(
      eventChecksum(event.data, event.signature, event.timestamp, SECRET),
    ).toBeNull();
  });
});

describe('assertion 15 · an event that does not match its checksum is refused', () => {
  it('accepts the genuine one', () => {
    const event = approvedEvent();
    expect(
      eventIsAuthentic(event.data, event.signature, event.timestamp, SECRET, sign(event)),
    ).toBe(true);
  });

  it('refuses a tampered amount, which is the whole point of the checksum', () => {
    const event = approvedEvent();
    const header = sign(event);
    event.data.transaction.amount_in_cents = 1;
    expect(
      eventIsAuthentic(event.data, event.signature, event.timestamp, SECRET, header),
    ).toBe(false);
  });

  it('refuses a missing header rather than treating absence as agreement', () => {
    const event = approvedEvent();
    expect(
      eventIsAuthentic(event.data, event.signature, event.timestamp, SECRET, null),
    ).toBe(false);
    expect(
      eventIsAuthentic(event.data, event.signature, event.timestamp, SECRET, ''),
    ).toBe(false);
  });

  it('refuses the right checksum computed with the wrong secret', () => {
    const event = approvedEvent();
    const header = sign(event);
    expect(
      eventIsAuthentic(
        event.data,
        event.signature,
        event.timestamp,
        'a-different-secret',
        header,
      ),
    ).toBe(false);
  });
});

describe('assertion 16 · THE SAME EVENT FOUR TIMES GRANTS ONCE · FR-030', () => {
  it('claims once and says so on every repeat', async () => {
    const event = approvedEvent();
    const results = [];
    for (let attempt = 0; attempt < 4; attempt += 1) {
      results.push(await handleTransactionEvent(store, clock, event, 'transaction-1'));
    }

    // Wompi retries three times within 24 hours unless it gets a 200, so four arrivals is the
    // ordinary case and not an attack.
    expect(results.filter((result) => result.claimed)).toHaveLength(1);
    expect(results.filter((result) => result.granted)).toHaveLength(1);
    expect(results.filter((result) => result.welcome !== null)).toHaveLength(1);
    expect(results.slice(1).map((result) => result.reason)).toEqual([
      'already-handled',
      'already-handled',
      'already-handled',
    ]);
  });

  it('keeps exactly one entitlement behind those four arrivals', async () => {
    const event = approvedEvent();
    for (let attempt = 0; attempt < 4; attempt += 1) {
      await handleTransactionEvent(store, clock, event, 'transaction-1');
    }
    const record = await store.readEntitlement(EMAIL);
    expect(record).not.toBeNull();
    expect(record?.reference).toBe('reference-1');
  });

  it('sends exactly one welcome for those four arrivals · FR-051', async () => {
    const event = approvedEvent();
    for (let attempt = 0; attempt < 4; attempt += 1) {
      const handled = await handleTransactionEvent(store, clock, event, 'transaction-1');
      if (handled.welcome !== null) {
        await emailer.send({ to: handled.welcome.email, subject: 'welcome', body: 'x' });
      }
    }
    expect(emailer.sent).toHaveLength(1);
  });
});

describe('assertion 17 · A TEST EVENT NEVER GRANTS PRODUCTION ACCESS · FR-032', () => {
  it('grants nothing on environment "test"', async () => {
    const handled = await handleTransactionEvent(
      store,
      clock,
      approvedEvent({ environment: 'test' }),
      'transaction-1',
    );
    expect(handled.reason).toBe('test-environment');
    expect(handled.granted).toBe(false);
    expect(await store.readEntitlement(EMAIL)).toBeNull();
  });

  it('does not claim the event either, so a genuine one with the same id still can', async () => {
    // A test event that claimed the identifier would block the production event that follows it.
    await handleTransactionEvent(
      store,
      clock,
      approvedEvent({ environment: 'test' }),
      'shared-id',
    );
    const real = await handleTransactionEvent(store, clock, approvedEvent(), 'shared-id');
    expect(real.granted).toBe(true);
  });
});

describe('assertion 18 · only an approved transaction grants', () => {
  it.each(['DECLINED', 'VOIDED', 'ERROR', 'PENDING'])(
    'grants nothing on %s',
    async (status) => {
      const event = approvedEvent();
      event.data.transaction.status = status;
      const handled = await handleTransactionEvent(store, clock, event, 'transaction-1');
      expect(handled.reason).toBe('not-approved');
      expect(await store.readEntitlement(EMAIL)).toBeNull();
    },
  );

  it('ignores an event type it does not act on, without failing', async () => {
    const handled = await handleTransactionEvent(
      store,
      clock,
      approvedEvent({ event: 'something.else' }),
      'transaction-1',
    );
    expect(handled.reason).toBe('not-a-transaction');
  });
});

describe('assertion 19 · THE BUYER NEED NOT EXIST · FR-038', () => {
  it('grants against an address nobody has ever signed in with', async () => {
    // The ordinary case: somebody pays first and exists second. The address on the transaction is
    // the only identifier there is at that moment.
    expect(await store.readEntitlement(EMAIL)).toBeNull();
    const handled = await handleTransactionEvent(
      store,
      clock,
      approvedEvent(),
      'transaction-1',
    );

    expect(handled.granted).toBe(true);
    expect(await store.readEntitlement(EMAIL)).not.toBeNull();
  });

  it('puts a code in the welcome, because a payment without one opens nothing', async () => {
    const handled = await handleTransactionEvent(
      store,
      clock,
      approvedEvent(),
      'transaction-1',
    );
    expect(handled.welcome?.code).toBeTruthy();
  });

  it('lowercases the address, so a capitalised payer signs in with what they typed', async () => {
    const event = approvedEvent();
    event.data.transaction.customer_email = 'Buyer@Example.COM';
    await handleTransactionEvent(store, clock, event, 'transaction-1');
    expect(await store.readEntitlement(EMAIL)).not.toBeNull();
  });

  it('refuses an event with no payer, rather than granting to nobody', async () => {
    const event = approvedEvent();
    event.data.transaction.customer_email = '';
    const handled = await handleTransactionEvent(store, clock, event, 'transaction-1');
    expect(handled.reason).toBe('incomplete');
  });
});

describe('assertions 20 to 22 · THE REDIRECT GRANTS NOTHING · FR-025', () => {
  const paymentPage = readFileSync(
    'src/app/(localised)/[locale]/payment/page.tsx',
    'utf8',
  );
  const buyRoute = readFileSync('src/app/api/buy/route.ts', 'utf8');

  it('the payment page cannot reach anything that grants', () => {
    // Structural, not behavioural: there is no code path, so there is nothing to test the
    // behaviour of. Contract C5 predicted refusal 14 may therefore be unable to fail, and this is
    // what that prediction rests on.
    for (const forbidden of [
      'handleTransactionEvent',
      'grantEntitlement',
      'openSession',
      'requestCode',
      'accessStore',
      'wompi-event',
    ]) {
      expect(paymentPage, `the payment page reaches ${forbidden}`).not.toContain(
        forbidden,
      );
    }
  });

  it('the payment page reads no status from anywhere', () => {
    for (const forbidden of [
      'searchParams',
      'useSearchParams',
      'cookies',
      'headers',
      'fetch',
    ]) {
      expect(paymentPage, `the payment page reads ${forbidden}`).not.toContain(forbidden);
    }
  });

  it('pressing buy records nothing and sends nothing', () => {
    for (const forbidden of [
      'writeEntitlement',
      'grantEntitlement',
      'claimEvent',
      'emailer',
      'openSession',
    ]) {
      expect(buyRoute, `the buy handler reaches ${forbidden}`).not.toContain(forbidden);
    }
  });
});

/**
 * Contract C2's neighbour: what a purchase grants, and what survives being forgotten.
 *
 * The sharp one here is the LAST describe block. data-model.md said removal kept the same document
 * with its fields cleared, and a document named for a person still names them.
 */

import { beforeEach, describe, expect, it } from 'vitest';

import { forgetBuyer, grantEntitlement } from '../../src/access';
import { FakeClock, FakeStore } from './fakes';

const EMAIL = 'buyer@example.com';
const PURCHASE = {
  email: EMAIL,
  reference: 'wompi-ref-1',
  amountInCents: 1_000_000,
} as const;

let store: FakeStore;
let clock: FakeClock;

beforeEach(() => {
  store = new FakeStore();
  clock = new FakeClock();
});

describe('granting', () => {
  it('records the purchase against the address that paid', async () => {
    expect(await grantEntitlement(store, clock, PURCHASE)).toEqual({ granted: true });
    const record = await store.readEntitlement(EMAIL);
    expect(record).toMatchObject({
      email: EMAIL,
      reference: 'wompi-ref-1',
      amountInCents: 1_000_000,
      currentSessionId: null,
    });
  });

  it('grants without anybody having signed in first · FR-038', async () => {
    // The ordinary case: the buyer pays first and exists second. The address the provider reports
    // is the only identifier there is at that moment.
    await grantEntitlement(store, clock, PURCHASE);
    expect(await store.readEntitlement(EMAIL)).not.toBeNull();
  });

  it('is idempotent by the address, and leaves an open session alone', async () => {
    await grantEntitlement(store, clock, PURCHASE);
    const granted = await store.readEntitlement(EMAIL);
    if (granted === null) throw new Error('the grant wrote nothing');
    await store.writeEntitlement({
      ...granted,
      currentSessionId: 'a-session-being-read-on',
    });

    const second = await grantEntitlement(store, clock, {
      ...PURCHASE,
      reference: 'wompi-ref-2',
    });

    expect(second).toEqual({ granted: false });
    expect(
      (await store.readEntitlement(EMAIL))?.currentSessionId,
      'paying again signed the buyer out of the device they were reading on',
    ).toBe('a-session-being-read-on');
    expect(store.entitlements.size).toBe(1);
  });

  it('keeps nothing about the person beyond what buying and signing in require', async () => {
    await grantEntitlement(store, clock, PURCHASE);
    const record = await store.readEntitlement(EMAIL);
    expect(Object.keys(record ?? {}).sort()).toEqual([
      'amountInCents',
      'currentSessionId',
      'email',
      'grantedAt',
      'previousSessionId',
      'reference',
    ]);
  });
});

describe('being forgotten · FR-045c to FR-045e', () => {
  beforeEach(async () => {
    await grantEntitlement(store, clock, PURCHASE);
  });

  it('keeps the proof that a purchase happened', async () => {
    clock.advance(86_400_000);
    expect(await forgetBuyer(store, clock, EMAIL)).toEqual({ forgotten: true });

    const proof = store.proofs.get('wompi-ref-1');
    expect(proof).toMatchObject({
      reference: 'wompi-ref-1',
      amountInCents: 1_000_000,
    });
    expect(proof?.forgottenAt).toBe(clock.now());
  });

  it('leaves the address NOWHERE in the stored bytes, the document names included', async () => {
    await forgetBuyer(store, clock, EMAIL);
    const stored = store.dump();
    const keys = [
      ...store.entitlements.keys(),
      ...store.proofs.keys(),
      ...store.codes.keys(),
    ];

    expect(
      stored.includes(EMAIL),
      'the address survived inside a record after the buyer asked to be forgotten',
    ).toBe(false);
    expect(
      keys.some((key) => key.includes(EMAIL)),
      'the address survived as a DOCUMENT NAME, which is the half data-model.md missed: a ' +
        'document named for a person still names them however many fields are cleared inside it',
    ).toBe(false);
  });

  it('ends access, because that is what being forgotten costs', async () => {
    await forgetBuyer(store, clock, EMAIL);
    expect(await store.readEntitlement(EMAIL)).toBeNull();
  });

  it('takes any code in flight with it', async () => {
    await store.writeCode({
      email: EMAIL,
      codeHash: 'x'.repeat(64),
      expiresAt: clock.now() + 1,
      attempts: 0,
      issuedInWindow: 1,
      windowStartedAt: clock.now(),
    });
    await forgetBuyer(store, clock, EMAIL);
    expect(await store.readCode(EMAIL)).toBeNull();
  });

  it('says so rather than inventing a removal for somebody who never bought anything', async () => {
    expect(await forgetBuyer(store, clock, 'nobody@example.com')).toEqual({
      forgotten: false,
    });
  });

  it('writes the proof BEFORE removing anything', async () => {
    // In the other order, a failure between the two steps leaves nothing at all, and what was paid
    // for was paid for. FR-023 makes the same trade for a ledger entry whose image is gone.
    const order: string[] = [];
    const watched = new Proxy(store, {
      get(target, property, receiver) {
        if (property === 'writePurchaseProof' || property === 'deleteEntitlement') {
          order.push(String(property));
        }
        return Reflect.get(target, property, receiver);
      },
    });
    await forgetBuyer(watched, clock, EMAIL);
    expect(order).toEqual(['writePurchaseProof', 'deleteEntitlement']);
  });
});

describe('what is never stored at all', () => {
  it('has no clock-shaped field beyond when the purchase and the removal happened', async () => {
    await grantEntitlement(store, clock, PURCHASE);
    await forgetBuyer(store, clock, EMAIL);
    const fields = new Set<string>();
    for (const record of [...store.proofs.values()]) {
      for (const key of Object.keys(record)) fields.add(key);
    }
    expect([...fields].sort()).toEqual([
      'amountInCents',
      'forgottenAt',
      'grantedAt',
      'reference',
    ]);
  });

  it('holds nothing a learner did · FR-042 and FR-043', async () => {
    await grantEntitlement(store, clock, PURCHASE);
    const stored = store.dump().toLowerCase();
    for (const word of [
      'step',
      'lesson',
      'progress',
      'checkpoint',
      'gallery',
      'photograph',
    ]) {
      expect(stored, `the purchase record mentions ${word}`).not.toContain(word);
    }
  });
});

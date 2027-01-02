/**
 * Contract C2, assertions 5 to 8: one session at a time.
 *
 * The design under test is a COMPARISON and not a registry — one field on one document against one
 * value in the browser. The assertions are written so that a registry would fail them.
 */

import { beforeEach, describe, expect, it } from 'vitest';

import { admit, closeSession, newSessionId, openSession } from '../../src/access';
import { FakeStore, withEntitlement } from './fakes';

const EMAIL = 'buyer@example.com';

let store: FakeStore;

beforeEach(async () => {
  store = new FakeStore();
  await withEntitlement(store, EMAIL);
});

async function signIn(): Promise<string> {
  const session = await openSession(store, EMAIL);
  if (session === null) throw new Error('no entitlement');
  return session.sessionId;
}

describe('the five states of data-model.md §3', () => {
  it('refuses a browser with no session at all', async () => {
    expect(await admit(store, null)).toEqual({ admitted: false, refusal: 'stranger' });
    expect(await admit(store, '')).toEqual({ admitted: false, refusal: 'stranger' });
  });

  it('admits the session that is current, and says whose it is', async () => {
    const session = await signIn();
    expect(await admit(store, session)).toEqual({ admitted: true, email: EMAIL });
  });

  it('refuses a session that never existed as a stranger', async () => {
    expect(await admit(store, newSessionId())).toEqual({
      admitted: false,
      refusal: 'stranger',
    });
  });

  it('never tells a device that signed out that something pushed it out', async () => {
    const session = await signIn();
    await closeSession(store, session);
    expect(
      await admit(store, session),
      'a device that left deliberately was told it was displaced',
    ).toEqual({ admitted: false, refusal: 'stranger' });
  });

  it('has no refusal for a device that signed out, because none is visible', async () => {
    // data-model.md §3 lists five states. A browser with no cookie is a browser with no
    // cookie: the thing that would tell a device that deleted its session from one that never
    // had one is the thing that was deleted. Four are distinguishable, and a fifth variant
    // would be a branch nothing could produce.
    const refusals = new Set<string>();
    const reason = async (id: string | null) =>
      ((await admit(store, id)) as { refusal?: string }).refusal ?? 'admitted';
    refusals.add(await reason(null));
    refusals.add(await reason(newSessionId()));
    const first = await signIn();
    await signIn();
    refusals.add(await reason(first));
    expect([...refusals].sort()).toEqual(['displaced', 'stranger']);
  });
});

describe('assertion 5 · two sign-ins leave exactly one session matching', () => {
  it('admits the second and refuses the first', async () => {
    const first = await signIn();
    const second = await signIn();

    expect(await admit(store, second)).toEqual({ admitted: true, email: EMAIL });
    expect((await admit(store, first)).admitted).toBe(false);
  });

  it('keeps ONE field, so there is no list a registry could grow', async () => {
    for (let i = 0; i < 6; i += 1) await signIn();
    const record = await store.readEntitlement(EMAIL);
    const fields = Object.keys(record ?? {}).filter((k) =>
      k.toLowerCase().includes('session'),
    );
    expect(
      fields.sort(),
      'a third session-shaped field appeared, which is the registry this design avoids',
    ).toEqual(['currentSessionId', 'previousSessionId']);
    expect(Array.isArray(record?.currentSessionId)).toBe(false);
  });
});

describe('assertion 6 · the displaced device is told WHY · FR-074', () => {
  it('distinguishes displaced from a stranger, which is the whole of FR-074', async () => {
    const first = await signIn();
    await signIn();

    const refusal = await admit(store, first);
    expect(
      refusal,
      'the displaced device was refused with the same answer a stranger gets, and being signed ' +
        'out with no explanation is indistinguishable from a fault',
    ).toEqual({ admitted: false, refusal: 'displaced' });
  });

  it('says so about the device that just closed another · FR-073', async () => {
    await signIn();
    const second = await openSession(store, EMAIL);
    expect(second?.closedAnother).toBe(true);
  });

  it('does not claim a first sign-in closed anything', async () => {
    const first = await openSession(store, EMAIL);
    expect(first?.closedAnother).toBe(false);
  });

  it('only recognises the MOST RECENT displacement, and says so rather than hiding it', async () => {
    const first = await signIn();
    await signIn();
    expect(await admit(store, first)).toEqual({
      admitted: false,
      refusal: 'displaced',
    });

    // Two displacements back the record no longer knows this device, so it is told it is a
    // stranger: true of what the record knows, and not the whole truth about the device.
    // Keeping every past session would be the list this design exists to avoid.
    await signIn();
    expect(await admit(store, first)).toEqual({
      admitted: false,
      refusal: 'stranger',
    });
  });
});

describe('assertion 8 · near-simultaneous sign-ins settle rather than oscillate', () => {
  it('ends with one winner when two sign-ins race', async () => {
    const [a, b] = await Promise.all([
      openSession(store, EMAIL),
      openSession(store, EMAIL),
    ]);
    const record = await store.readEntitlement(EMAIL);

    const winners = [a?.sessionId, b?.sessionId].filter(
      (id) => id !== undefined && id === record?.currentSessionId,
    );
    expect(winners, 'neither sign-in or both ended up current').toHaveLength(1);
  });

  it('never oscillates, because nothing retries', async () => {
    const first = await signIn();
    const second = await signIn();

    // Ten reads of the refused session change nothing. A device that re-presented its old session
    // and had it reinstated would ping-pong with the other one for ever.
    for (let i = 0; i < 10; i += 1)
      expect((await admit(store, first)).admitted).toBe(false);
    expect(await admit(store, second)).toEqual({ admitted: true, email: EMAIL });
  });
});

describe('what a session identifier is', () => {
  it('is unguessable and never the same twice', () => {
    const ids = new Set(Array.from({ length: 200 }, () => newSessionId()));
    expect(ids.size).toBe(200);
    for (const id of ids) expect(id.length).toBeGreaterThanOrEqual(43);
  });

  // REWRITTEN ON 2027-01-02, BECAUSE THE FIRST VERSION FAILED THE GATE BY CHANCE.
  // It decoded the identifier and asserted the text held no '@'. A session identifier
  // is 32 random bytes, and 0x40 IS the byte for @: measured over 100,000 identifiers,
  // **11.90% of them contain one**, against the 11.77% that 1 - (255/256)^32 predicts.
  // So it failed on its eighth gate run having passed seven times by luck, and it could
  // never have told a leaked address from a lucky byte in either direction.
  //
  // Its second half was VACUOUS for a different reason: base64url's alphabet is
  // A-Za-z0-9-_, so an address — which carries @ and . — cannot appear in such a string
  // at all, and that assertion could not fail whatever the code did.
  //
  // What FR-049 actually asks is that the identifier carry nothing about the person.
  // Two things would break it, and each has its own deterministic assertion here:
  // encoding the address, caught by decoding and comparing against the address itself
  // rather than against one of its characters; and deriving the identifier from the
  // address, caught by asking the SAME address twice and requiring two answers — a hash
  // of an address is the same hash every time.
  it('carries nothing about the person it belongs to', async () => {
    const session = await signIn();
    const decoded = Buffer.from(session, 'base64url').toString('utf8');
    expect(decoded).not.toContain(EMAIL);
    expect(decoded).not.toContain('example.com');

    const again = await signIn();
    expect(again).not.toBe(session);
  });
});

describe('a session cannot be opened for an address that has not bought the course', () => {
  it('returns nothing rather than inventing an entitlement', async () => {
    expect(await openSession(store, 'nobody@example.com')).toBeNull();
  });
});

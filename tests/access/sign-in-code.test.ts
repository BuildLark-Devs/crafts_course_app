/**
 * Contract C3, assertions 9 to 12.
 *
 * Three of these guard requirements that DID NOT EXIST until the plan was being briefed. FR-041
 * asked for expiry and single use; FR-041a to FR-041c asked for the code to resist guessing, and
 * spec.md records that planning found the gap rather than clarifying.
 */

import { beforeEach, describe, expect, it } from 'vitest';

import {
  CODE_ALPHABET,
  CODE_LENGTH,
  CODE_LIFETIME_MS,
  generateCode,
  ISSUANCE_WINDOW_MS,
  MAX_ATTEMPTS,
  MAX_CODES_PER_WINDOW,
  redeemCode,
  requestCode,
} from '../../src/access';
import { FakeClock, FakeStore } from './fakes';

const EMAIL = 'buyer@example.com';

let store: FakeStore;
let clock: FakeClock;

beforeEach(() => {
  store = new FakeStore();
  clock = new FakeClock();
});

async function issue(): Promise<string> {
  const request = await requestCode(store, clock, EMAIL);
  if (request.outcome !== 'sent')
    throw new Error(`expected a code, got ${request.outcome}`);
  return request.code;
}

describe('the code a person reads off an email and types on another device', () => {
  it('is eight characters from an alphabet with no look-alike pair in it', () => {
    for (const forbidden of ['0', '1', 'I', 'O', 'L']) {
      expect(
        CODE_ALPHABET.includes(forbidden),
        `${forbidden} is in the alphabet, and it is read on a phone and typed on a tablet`,
      ).toBe(false);
    }
    for (let i = 0; i < 50; i += 1) {
      const code = generateCode();
      expect(code).toHaveLength(CODE_LENGTH);
      expect([...code].every((c) => CODE_ALPHABET.includes(c))).toBe(true);
    }
  });

  it('uses the whole alphabet rather than a corner of it', () => {
    const seen = new Set<string>();
    for (let i = 0; i < 400; i += 1) for (const c of generateCode()) seen.add(c);
    expect(
      seen.size,
      `only ${seen.size} of ${CODE_ALPHABET.length} characters ever appeared`,
    ).toBe(CODE_ALPHABET.length);
  });
});

describe('assertion 9 · a code works once', () => {
  it('accepts the code and then has nothing left to accept', async () => {
    const code = await issue();
    expect((await redeemCode(store, clock, EMAIL, code)).outcome).toBe('accepted');
    expect((await redeemCode(store, clock, EMAIL, code)).outcome).toBe('no-code');
  });

  it('accepts it however the person types it, because they are copying it by hand', async () => {
    const code = await issue();
    const typed = ` ${code.toLowerCase()} `;
    expect((await redeemCode(store, clock, EMAIL, typed)).outcome).toBe('accepted');
  });

  it('refuses it once it has expired, and does not leave it lying there', async () => {
    const code = await issue();
    clock.advance(CODE_LIFETIME_MS);
    expect((await redeemCode(store, clock, EMAIL, code)).outcome).toBe('expired');
    expect(await store.readCode(EMAIL)).toBeNull();
  });
});

describe('assertion 10 · a code dies after five wrong attempts · FR-041b', () => {
  it('counts the attempts down and then kills the code', async () => {
    const code = await issue();
    const left: number[] = [];
    for (let i = 0; i < MAX_ATTEMPTS - 1; i += 1) {
      const result = await redeemCode(store, clock, EMAIL, 'WRONGWRO');
      if (result.outcome !== 'wrong')
        throw new Error(`attempt ${i} gave ${result.outcome}`);
      left.push(result.attemptsLeft);
    }
    expect(left).toEqual([4, 3, 2, 1]);

    expect((await redeemCode(store, clock, EMAIL, 'WRONGWRO')).outcome).toBe(
      'too-many-attempts',
    );
    expect(
      await store.readCode(EMAIL),
      'the code survived the last wrong attempt, so a sixth guess has something to guess at',
    ).toBeNull();
    expect(
      (await redeemCode(store, clock, EMAIL, code)).outcome,
      'the real code still worked after the limit was reached',
    ).toBe('no-code');
  });

  it('limits the CODE and not the device asking, because an attacker changes device', async () => {
    // Nothing in redeemCode takes a device, an address to blame, or a request. The limit is a
    // field on the record, so there is nowhere for a per-device counter to hide and nothing an
    // attacker can reset by arriving from somewhere else.
    await issue();
    for (let i = 0; i < MAX_ATTEMPTS; i += 1)
      await redeemCode(store, clock, EMAIL, 'NOPENOPE');
    expect(await store.readCode(EMAIL)).toBeNull();
  });
});

describe('assertion 11 · asking again is throttled · FR-041c', () => {
  it('issues three inside the window and refuses the fourth', async () => {
    for (let i = 0; i < MAX_CODES_PER_WINDOW; i += 1) {
      expect((await requestCode(store, clock, EMAIL)).outcome).toBe('sent');
    }
    expect(
      (await requestCode(store, clock, EMAIL)).outcome,
      'a fourth code was issued, so asking again widens the target',
    ).toBe('throttled');
  });

  it('opens again once the window has passed', async () => {
    for (let i = 0; i < MAX_CODES_PER_WINDOW; i += 1)
      await requestCode(store, clock, EMAIL);
    clock.advance(ISSUANCE_WINDOW_MS);
    expect((await requestCode(store, clock, EMAIL)).outcome).toBe('sent');
  });

  it('leaves only the newest code usable, so three asks are not three open doors', async () => {
    const first = await issue();
    const second = await issue();
    expect((await redeemCode(store, clock, EMAIL, first)).outcome).toBe('wrong');
    expect((await redeemCode(store, clock, EMAIL, second)).outcome).toBe('accepted');
  });
});

describe('assertion 12 · the store holds a hash and never the code', () => {
  it('has the code nowhere in its stored bytes, in any casing', async () => {
    const code = await issue();
    const stored = store.dump();
    expect(stored).not.toContain(code);
    expect(stored.toUpperCase()).not.toContain(code.toUpperCase());
  });

  it('answers the same whether or not the address has ever bought anything · FR-040', async () => {
    const stranger = await requestCode(store, clock, 'nobody@example.com');
    expect(
      stranger.outcome,
      'the sign-in page can be used to ask who has bought the course',
    ).toBe('sent');
  });
});

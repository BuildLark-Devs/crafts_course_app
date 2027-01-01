/**
 * The sign-in code: its shape, its expiry, and the two limits that make guessing pointless.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * FR-041a, FR-041b AND FR-041c WERE FOUND WHILE PLANNING, NOT WHILE CLARIFYING.
 *
 * FR-041 required the code to expire and to work once, and said nothing about an attacker — who
 * does not need a PARTICULAR buyer's code, because any valid one opens the course. A short code
 * with unlimited attempts is a door that never locks. The gap was found while briefing the plan and
 * is recorded in spec.md in those words rather than patched quietly, as spec 013 recorded its
 * vacuous coverage check and spec 015 its miscounting icon check.
 *
 * The two limits answer two different attacks and neither covers the other:
 *   ATTEMPTS  caps guesses against one code, and counts on the CODE rather than on the device
 *             asking, because an attacker changes device for nothing.
 *   ISSUANCE  caps how many codes one address can have open at once, so that asking again cannot
 *             widen the target by holding a handful of valid codes alive together.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

import { createHash, randomInt, timingSafeEqual } from 'node:crypto';

import type { Clock } from './clock';
import type { AccessStore } from './store';

/**
 * Thirty-one characters: the digits and capitals, less `0`, `1`, `I`, `O` and `L`.
 *
 * A person reads this off an email on a phone and types it on a tablet, so every pair that looks
 * alike in a sans-serif face is gone. The alphabet is where the strength is: 31^8 is about 850
 * billion, against a million for six digits, and the limits below mean an attacker gets five tries
 * at it.
 */
export const CODE_ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
export const CODE_LENGTH = 8;
export const CODE_LIFETIME_MS = 15 * 60 * 1000;
export const MAX_ATTEMPTS = 5;
export const MAX_CODES_PER_WINDOW = 3;
export const ISSUANCE_WINDOW_MS = 60 * 60 * 1000;

/** A fresh code. `randomInt` rather than `Math.random`, and no modulo, so no character is likelier. */
export function generateCode(): string {
  let code = '';
  for (let i = 0; i < CODE_LENGTH; i += 1) {
    code += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)];
  }
  return code;
}

/** What the store holds. Never the code itself. */
export function hashCode(code: string): string {
  return createHash('sha256').update(code.trim().toUpperCase()).digest('hex');
}

function sameHash(a: string, b: string): boolean {
  const left = Buffer.from(a, 'hex');
  const right = Buffer.from(b, 'hex');
  return left.length === right.length && timingSafeEqual(left, right);
}

export type CodeRequest =
  { readonly outcome: 'sent'; readonly code: string } | { readonly outcome: 'throttled' };

/**
 * Issue a code for this address.
 *
 * The caller is the only thing that ever sees the code: it goes into one email and nowhere else.
 * Whether the address has an entitlement is NOT checked here — FR-040 requires the reply to read
 * the same either way, so that the sign-in page cannot be used to ask who has bought the course.
 */
export async function requestCode(
  store: AccessStore,
  clock: Clock,
  email: string,
): Promise<CodeRequest> {
  const now = clock.now();
  const existing = await store.readCode(email);
  const windowOpen =
    existing !== null && now - existing.windowStartedAt < ISSUANCE_WINDOW_MS;

  if (windowOpen && existing.issuedInWindow >= MAX_CODES_PER_WINDOW) {
    return { outcome: 'throttled' };
  }

  const code = generateCode();
  await store.writeCode({
    email,
    codeHash: hashCode(code),
    expiresAt: now + CODE_LIFETIME_MS,
    attempts: 0,
    issuedInWindow: windowOpen ? existing.issuedInWindow + 1 : 1,
    windowStartedAt: windowOpen ? existing.windowStartedAt : now,
  });
  return { outcome: 'sent', code };
}

export type CodeRedemption =
  | { readonly outcome: 'accepted' }
  | { readonly outcome: 'no-code' }
  | { readonly outcome: 'expired' }
  | { readonly outcome: 'wrong'; readonly attemptsLeft: number }
  | { readonly outcome: 'too-many-attempts' };

/**
 * Spend a code.
 *
 * A correct code is DELETED on the way out, which is what makes FR-041's "works once" true without
 * a flag anybody could forget to set. A wrong one costs an attempt; the fifth wrong one kills the
 * code outright, so a sixth guess has nothing to guess at.
 */
export async function redeemCode(
  store: AccessStore,
  clock: Clock,
  email: string,
  code: string,
): Promise<CodeRedemption> {
  const record = await store.readCode(email);
  if (record === null) return { outcome: 'no-code' };

  if (clock.now() >= record.expiresAt) {
    await store.deleteCode(email);
    return { outcome: 'expired' };
  }

  if (record.attempts >= MAX_ATTEMPTS) {
    await store.deleteCode(email);
    return { outcome: 'too-many-attempts' };
  }

  if (!sameHash(record.codeHash, hashCode(code))) {
    const attempts = record.attempts + 1;
    if (attempts >= MAX_ATTEMPTS) {
      await store.deleteCode(email);
      return { outcome: 'too-many-attempts' };
    }
    await store.writeCode({ ...record, attempts });
    return { outcome: 'wrong', attemptsLeft: MAX_ATTEMPTS - attempts };
  }

  await store.deleteCode(email);
  return { outcome: 'accepted' };
}

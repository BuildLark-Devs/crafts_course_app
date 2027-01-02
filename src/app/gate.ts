/**
 * The gate's sentences, resolved for one locale into plain values.
 *
 * `Messages` holds functions and cannot cross a client boundary (spec 004), so the resolving
 * happens here, in the composition root, and the component is handed strings.
 *
 * The keys are the reasons `src/proxy.ts` sets. They are listed in one place so that a reason the
 * gate can produce and the page cannot explain is a compile error rather than a blank space.
 */

import type { Messages } from '../core/index';

export function gateSentences(messages: Messages): Readonly<Record<string, string>> {
  return {
    stranger: messages.t('gate.strangerBody'),
    displaced: messages.t('gate.displacedBody'),
    unavailable: messages.t('gate.unavailableBody'),
    'signed-out': messages.t('gate.signedOutBody'),
    'cannot-sell': messages.t('buy.notAvailable'),
  };
}

/** The query parameter the sign-in handler sets to say what happened. */
export const SIGN_IN_OUTCOME = 'outcome';

/**
 * What the sign-in page says about the last attempt.
 *
 * `sent` is deliberately hedged — "if that address bought the course" — because FR-040 forbids the
 * page from confirming that it did. The same sentence is shown to a buyer and to a stranger, which
 * is the whole of what keeps this page from being a way to ask who owns the course.
 */
export function signInSentences(messages: Messages): Readonly<Record<string, string>> {
  return {
    sent: messages.t('signIn.sent'),
    wrong: messages.t('signIn.wrongCode'),
    expired: messages.t('signIn.expiredCode'),
    'too-many-attempts': messages.t('signIn.tooManyAttempts'),
    throttled: messages.t('signIn.throttled'),
    unavailable: messages.t('gate.unavailableBody'),
    displaced: messages.t('gate.closedAnother'),
  };
}

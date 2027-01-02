/**
 * Sending one message, behind a seam.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * WHY THIS IS AN INTERFACE AND NOT A CALL TO A PROVIDER
 *
 * Two requirements of this specification are testable ONLY because this seam exists:
 *
 *   FR-051  exactly one welcome email per approved purchase, however many times the provider
 *           retries its event — and Wompi retries three times within 24 hours unless it gets a 200
 *   FR-054  no tracking pixel and no open-tracking link
 *
 * Neither can be established against a real provider in CI. A fake satisfying this interface makes
 * both ordinary assertions, which is what lets phases 3 to 8 go green with no account anywhere.
 *
 * WHAT THE PROVIDER SEES: an address and a message. Nothing about what the learner does, which
 * FR-043 already keeps on the device.
 *
 * WHICH PROVIDER: the maintainer's, because they create the account and supply the credential.
 * That is why the choice is one file behind this interface rather than a shape spread through the
 * application.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

export interface EmailMessage {
  readonly to: string;
  readonly subject: string;
  /** Plain text. A message a person can read in any client, including one that blocks pictures. */
  readonly body: string;
}

export interface Emailer {
  /** Resolves when the provider has accepted the message, rejects when it has not. */
  send(message: EmailMessage): Promise<void>;
}

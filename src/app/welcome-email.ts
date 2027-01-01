import type { EmailMessage } from '../access/index';
import { catalogueFor } from '../content/messages/index';
import { createMessages, DEFAULT_LOCALE } from '../core/index';

/**
 * The one message a buyer gets, and everything it may not contain.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * NO TRACKING PIXEL AND NO OPEN-TRACKING LINK. FR-054.
 *
 * Not a preference: `check-no-exfiltration.mjs` exists because this course does not report on its
 * learners, and an email that phones home when it is opened is the same act wearing a different
 * hat. The body is plain text, which has nowhere to put an image and nowhere to put a redirect.
 *
 * IT IS PLAIN TEXT FOR A SECOND REASON TOO: the code must be readable and retypable on a phone
 * held in one hand, and an HTML message that renders badly puts the one thing that matters behind
 * a layout.
 *
 * THE LANGUAGE IS A KNOWN LIMIT AND IS STATED RATHER THAN SOLVED. A purchase carries no locale —
 * Wompi reports an address, an amount and a reference, and nothing about what language the buyer
 * was reading. So the welcome goes out in the default locale, and says in both languages where the
 * other one is. FR-053 asks for the buyer's language; this is as close as the available data
 * reaches, and the honest table says so rather than implying the requirement is met.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */
export function welcomeMessage(email: string, code: string | null): EmailMessage {
  const messages = createMessages(DEFAULT_LOCALE, catalogueFor(DEFAULT_LOCALE));
  const lines = [
    messages.t('email.welcomeGreeting'),
    '',
    messages.t('email.welcomeBody'),
    '',
    code === null ? messages.t('email.codeLater') : messages.t('email.codeIs', { code }),
    '',
    messages.t('email.codeLifetime'),
    '',
    messages.t('email.oneDevice'),
  ];

  return {
    to: email,
    subject: messages.t('email.welcomeSubject'),
    body: lines.join('\n'),
  };
}

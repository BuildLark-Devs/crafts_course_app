import {
  accessClock,
  accessEmailer,
  accessStore,
  CHECKSUM_HEADER,
  eventIsAuthentic,
  eventsSecret,
  handleTransactionEvent,
} from '../../../access/index';
import { welcomeMessage } from '../../welcome-email';

/**
 * Where Wompi tells this course that money arrived. The only thing that can grant access.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * IT ANSWERS 200 ONLY AFTER RECORDING DURABLY, AND NEVER BEFORE. FR-031.
 *
 * Wompi retries up to three times within 24 hours unless the receiver answers 200 — at roughly
 * thirty minutes, three hours and twenty-four hours. So a 200 is a PROMISE that the event has been
 * dealt with, and answering it early to keep the provider happy would throw away the only safety
 * net a payment has. Every failure here answers something other than 200 on purpose, including the
 * ones that look like our fault, because the retry is what fixes them.
 *
 * THE CHECKSUM IS VERIFIED BEFORE ANYTHING IS READ FOR MEANING. An unverified event is bytes from
 * a stranger, and a stranger who could grant themselves access by posting a JSON object is the
 * whole attack this endpoint invites.
 *
 * AN EVENT WITH THE WRONG CHECKSUM GETS 401 AND IS NOT RETRIED INTO EXISTENCE. A genuine event
 * whose checksum does not match means the secret is wrong at one end; retrying it will not help,
 * and answering 200 would mean a real payment is silently dropped. 401 is the answer that leaves a
 * trace at the provider.
 *
 * NOTHING HERE READS THE REDIRECT, AND THERE IS NO SHARED CODE PATH WITH IT. `payment/page.tsx`
 * has no import of this module, no import of `handleTransactionEvent`, and no way to reach either.
 * That is FR-025 made structural, and it is why contract C5's refusal 14 may be unable to fail.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

export const dynamic = 'force-dynamic';

/** A plain answer. The body is for a person reading provider logs, never for a learner. */
const answer = (status: number, body: string): Response =>
  new Response(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request): Promise<Response> {
  const store = accessStore();
  if (store === null) {
    // Not 200: there is no store, so nothing was recorded, so the provider must try again.
    return answer(503, 'no store');
  }

  let secret: string;
  try {
    secret = eventsSecret();
  } catch {
    // The message deliberately says nothing about the credential beyond that it is not usable.
    return answer(503, 'not configured');
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return answer(400, 'not json');
  }
  if (typeof payload !== 'object' || payload === null)
    return answer(400, 'not an object');

  const body = payload as Record<string, unknown>;
  const signature = body['signature'];
  if (typeof signature !== 'object' || signature === null)
    return answer(400, 'no signature');

  const properties = (signature as Record<string, unknown>)['properties'];
  const checksum = (signature as Record<string, unknown>)['checksum'];
  if (!Array.isArray(properties) || typeof checksum !== 'string') {
    return answer(400, 'malformed signature');
  }

  const timestamp = body['timestamp'];
  if (typeof timestamp !== 'number' && typeof timestamp !== 'string') {
    return answer(400, 'no timestamp');
  }

  const authentic = eventIsAuthentic(
    body['data'],
    // The field list comes from the event itself, never from a copy in this repository. FR-029.
    { properties: properties.map(String), checksum },
    timestamp,
    secret,
    request.headers.get(CHECKSUM_HEADER),
  );
  if (!authentic) return answer(401, 'checksum does not match');

  const clock = accessClock();
  const identity = eventIdentity(body);
  if (identity === null) return answer(400, 'no event identity');

  const handled = await handleTransactionEvent(store, clock, body, identity);
  if (!handled.claimed) {
    // A repeat, a test event, a decline, or an event this course does not act on. All of them are
    // DEALT WITH, so all of them get 200: asking the provider to retry would change nothing.
    return answer(200, handled.reason);
  }

  if (handled.welcome !== null) {
    const emailer = accessEmailer();
    if (emailer === null) return answer(503, 'no emailer');
    try {
      await emailer.send(welcomeMessage(handled.welcome.email, handled.welcome.code));
    } catch {
      // The entitlement is recorded and the event is claimed, so access exists; only the message
      // failed. A retry would find the event already claimed and send nothing, so 200 is honest
      // about the state and the buyer can still sign in. Recorded as a known limit.
      return answer(200, 'granted, welcome not sent');
    }
  }

  return answer(200, 'granted');
}

/**
 * What names this event, for the purpose of handling it exactly once.
 *
 * The transaction's own identifier, because that is what a retry repeats. `sent_at` changes between
 * retries and `timestamp` may; naming the document after either would make every retry a new event
 * and grant four times, which is the defect FR-030 exists to prevent.
 */
function eventIdentity(body: Record<string, unknown>): string | null {
  const data = body['data'];
  if (typeof data !== 'object' || data === null) return null;
  const transaction = (data as Record<string, unknown>)['transaction'];
  if (typeof transaction !== 'object' || transaction === null) return null;
  const id = (transaction as Record<string, unknown>)['id'];
  return typeof id === 'string' && id.trim() !== '' ? id.trim() : null;
}

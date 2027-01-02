import { createHash } from 'node:crypto';

/**
 * The two SHA-256 signatures Wompi uses, which are not the same shape and are easy to confuse.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * NEITHER IS AN HMAC, AND THE DOCUMENTATION IS EXPLICIT ABOUT IT.
 *
 * Both are a PLAIN CONCATENATION hashed with SHA-256. Writing `createHmac` here would produce a
 * signature the provider rejects and an event this course refuses — and `createHmac` is what
 * anybody who has integrated a payment provider before will reach for. It is named in this comment
 * so that the next person does not have to find out from a rejected payment.
 *
 * Read off `docs.wompi.co/docs/colombia/widget-checkout-web/` and `.../eventos/`. The English
 * paths return 403; the Spanish ones are the source.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

const sha256 = (input: string): string =>
  createHash('sha256').update(input, 'utf8').digest('hex');

/**
 * The integrity signature the buy form carries.
 *
 * `<Referencia><Monto en centavos><Moneda><SecretoIntegridad>`, concatenated with NO SEPARATORS.
 *
 * **Computed on the server.** Wompi's documentation *recommends* this strongly — "Te recomendamos
 * fuertemente crear este hash criptografico en tu servidor y nunca en tu frontend" — and does not
 * forbid the alternative. It recommends rather than requires, which is worth stating accurately:
 * overstating a source is its own defect. Under constitution v2.0.0 there is a server, so the
 * recommendation costs nothing to follow and the secret never leaves it.
 */
export function integritySignature(
  reference: string,
  amountInCentavos: number,
  currency: string,
  secret: string,
): string {
  return sha256(`${reference}${amountInCentavos}${currency}${secret}`);
}

/**
 * What an event must carry for its authenticity to be checkable at all.
 *
 * `properties` is read FROM THE EVENT and never hard-coded — see `eventChecksum`.
 */
export interface EventSignature {
  readonly properties: readonly string[];
  readonly checksum: string;
}

/**
 * Pull one dotted path out of an event's `data`, as `signature.properties` names them.
 *
 * The paths are of the form `transaction.id`, `transaction.amount_in_cents`, and are resolved
 * against the event's `data` object. A path that resolves to nothing returns `undefined`, and
 * `eventChecksum` refuses rather than hashing the word "undefined" into a signature that would
 * then be compared and, once in a very long while, match.
 */
function valueAt(data: unknown, path: string): string | undefined {
  let here: unknown = data;
  for (const segment of path.split('.')) {
    if (typeof here !== 'object' || here === null) return undefined;
    here = (here as Record<string, unknown>)[segment];
  }
  if (here === undefined || here === null) return undefined;
  if (typeof here === 'object') return undefined;
  return String(here);
}

/**
 * The checksum an event's `X-Event-Checksum` header must equal, or `null` if it cannot be computed.
 *
 * SHA-256 over the values of the fields `signature.properties` names, **in that order**, then the
 * event's `timestamp`, then the events secret.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * THE FIELD LIST COMES FROM THE EVENT AND IS NEVER HARD-CODED. FR-029.
 *
 * Wompi's documentation says `signature.properties` can change over time. A hard-coded copy of
 * today's list would reject **every genuine event** from the day it does, silently, with the only
 * symptom being that nobody who pays gets access — and the retries would stop after 24 hours.
 * Hard-coding it is the obvious implementation, which is why this says so here rather than
 * trusting that nobody will.
 *
 * It returns `null` rather than a wrong answer when a named field is missing, because a checksum
 * computed over the word "undefined" is still a string, would still be compared, and would hide
 * the real fault behind an ordinary-looking mismatch.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */
export function eventChecksum(
  data: unknown,
  signature: EventSignature,
  timestamp: number | string,
  secret: string,
): string | null {
  if (signature.properties.length === 0) return null;

  const parts: string[] = [];
  for (const path of signature.properties) {
    const value = valueAt(data, path);
    if (value === undefined) return null;
    parts.push(value);
  }
  return sha256(`${parts.join('')}${timestamp}${secret}`);
}

/**
 * Whether an event is authentic.
 *
 * The comparison is length-then-content over the hex digests. It is deliberately NOT
 * `timingSafeEqual`: both sides here are SHA-256 hex of data the sender already knows, there is no
 * per-request secret being guessed a byte at a time, and a constant-time compare on a value an
 * attacker cannot vary usefully would be a reassurance rather than a protection. The events secret
 * itself is never compared — it is hashed.
 */
export function eventIsAuthentic(
  data: unknown,
  signature: EventSignature,
  timestamp: number | string,
  secret: string,
  header: string | null,
): boolean {
  if (header === null || header === '') return false;
  const expected = eventChecksum(data, signature, timestamp, secret);
  if (expected === null) return false;
  return expected.toLowerCase() === header.trim().toLowerCase();
}

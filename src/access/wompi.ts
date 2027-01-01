/**
 * The provider's own addresses and vocabulary, named once.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * THIS IS THE ONLY FILE IN `src/` THAT NAMES A HOST, AND IT IS PINNED BY FILE AND BY COUNT.
 *
 * `check-no-exfiltration.mjs` refuses an absolute http(s) URL anywhere in `src/`, because that is
 * what taking a learner's bytes somewhere looks like. Wompi's Web Checkout is a form whose action
 * is an address on the provider's site, so exactly one such address must exist — and it exists
 * HERE, with its citation, rather than inside the component, so that the pin guards a file whose
 * whole purpose is to be guarded.
 *
 * Read off `docs.wompi.co/docs/colombia/widget-checkout-web/`. The English paths return 403; the
 * Spanish ones are the source.
 *
 * **There is no API base address here and there must not be.** The constitution says the outcome
 * is learned only from the verified server-to-server event, and Wompi's documentation says
 * frontend transaction queries are no longer supported. Nothing in this course calls the
 * provider's API, so nothing here needs to know where it is.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

/** Where the buy form sends the browser. */
export const CHECKOUT_URL = 'https://checkout.wompi.co/p/';

/**
 * The event that says a transaction reached its final state.
 *
 * Wompi sends `transaction.updated`. Any other event name is ignored rather than refused: a
 * provider adding an event type should not make this course start failing.
 */
export const TRANSACTION_EVENT = 'transaction.updated';

/** The status that means the money arrived. Anything else grants nothing. */
export const APPROVED = 'APPROVED';

/**
 * The environment an event declares about itself.
 *
 * `"test"` or `"prod"`, in the provider's own words. FR-032: a test event must never grant
 * production access, and the only honest way to know which it is, is to read what the provider
 * says rather than to infer it from a key's prefix — which would mean reading part of a
 * credential's value, and `credentials.ts` reveals none.
 */
export const PRODUCTION_ENVIRONMENT = 'prod';

/** The header carrying the checksum an event must match. */
export const CHECKSUM_HEADER = 'X-Event-Checksum';

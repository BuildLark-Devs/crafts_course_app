import type { ReactElement } from 'react';

/**
 * The one way to buy. It carries no credential, no amount and no reference.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * IT POSTS TO THIS COURSE AND NOT TO THE PROVIDER, AND THE TASK SAID THE OPPOSITE.
 *
 * T064 called for `<form action="https://checkout.wompi.co/p/" method="GET">` with the public key,
 * the amount, a reference and the signature as hidden inputs — which is Wompi's Web Checkout
 * exactly as documented. **It cannot work on this page.**
 *
 * FR-004 keeps the landing page PRE-RENDERED: it is built once and served to everybody. A
 * reference baked into those bytes is the same reference for every buyer who ever presses the
 * button, and the integrity signature baked beside it is the signature of that one reference. A
 * reference is what makes a payment a payment rather than a repeat.
 *
 * So the button posts here, and `src/app/api/buy/route.ts` mints a reference, signs it and
 * redirects to the provider with the parameters in the query string — which is the SAME REQUEST
 * the documented form produces, since `method="GET"` puts its inputs in the query string too.
 *
 * Three things fall out of that, all of them better:
 *   - the public key never reaches a browser at all, where the documented form would have put it
 *     into the markup of two pages;
 *   - the signature is computed per attempt rather than per build;
 *   - there is no client component, no state and no JavaScript. The button works with scripts off.
 *
 * CARD DETAILS NEVER ENTER THIS APPLICATION. There is no card field here and there never may be.
 *
 * `<form` and `action=` are refused in `src/` by `check-no-exfiltration.mjs`. This file is pinned
 * there BY FILE AND BY COUNT, one of each — the count being the half that matters, since a second
 * occurrence inside a pinned file passes the file check alone.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */
export function BuyAccess({
  label,
  locale,
}: Readonly<{
  /** The label, already resolved: a boundary takes plain values. */
  label: string;
  /** So the provider's redirect comes back to the language the buyer was reading. */
  locale: string;
}>): ReactElement {
  return (
    <form action="/api/buy" method="post">
      <input name="locale" type="hidden" value={locale} />
      <button type="submit">{label}</button>
    </form>
  );
}

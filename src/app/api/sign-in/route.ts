import { NextResponse } from 'next/server';

import {
  accessClock,
  accessEmailer,
  accessStore,
  openSession,
  redeemCode,
  requestCode,
} from '../../../access/index';
import { isLocaleCode, LOCALE_CODES } from '../../../core/index';
import { REFUSAL_PARAMETER, SESSION_COOKIE } from '../../../proxy';
import { SIGN_IN_OUTCOME } from '../../gate';

/**
 * Sending a code, and spending one. The only request-time work this course does besides the gate.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * IT ANSWERS THE SAME WHETHER OR NOT AN ADDRESS HAS BOUGHT THE COURSE. FR-040.
 *
 * `requestCode` does not consult the entitlement, and this handler does not either: it issues a
 * code, tries to send it, and says `sent` in every case. A handler that said "no such buyer" would
 * be a way for anybody to ask who owns the course, one address at a time.
 *
 * NOTHING HERE ASSEMBLES A PAGE. It records, it sets a cookie, and it redirects to a page the build
 * produced — which is what keeps constitution v2.0.0's sentence true: the server admits or refuses
 * and "MUST NOT alter, assemble, reorder or personalise what is then served".
 *
 * WHAT A FAILED SEND MUST NOT DO: claim a code is on its way. With no emailer there is no code on
 * its way, and saying otherwise would leave a buyer waiting for a message nobody sent. It says the
 * course cannot be opened right now and that their purchase is safe.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

export const dynamic = 'force-dynamic';

function localeFrom(value: FormDataEntryValue | null): string {
  const given = typeof value === 'string' ? value : '';
  return isLocaleCode(given) ? given : (LOCALE_CODES[0] ?? 'en');
}

function back(request: Request, locale: string, outcome: string): NextResponse {
  const target = new URL(`/${locale}/sign-in`, request.url);
  target.searchParams.set(SIGN_IN_OUTCOME, outcome);
  const response = NextResponse.redirect(target, { status: 303 });
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

export async function POST(request: Request): Promise<NextResponse> {
  const form = await request.formData();
  const locale = localeFrom(form.get('locale'));
  const address = (
    typeof form.get('address') === 'string' ? form.get('address') : ''
  ) as string;
  const typed = typeof form.get('code') === 'string' ? (form.get('code') as string) : '';
  const email = address.trim().toLowerCase();

  const store = accessStore();
  const emailer = accessEmailer();
  const clock = accessClock();
  if (store === null) return back(request, locale, 'unavailable');
  if (email === '') return back(request, locale, 'wrong');

  // ── Asking for a code ──────────────────────────────────────────────────────────────────────
  if (typed === '') {
    if (emailer === null) return back(request, locale, 'unavailable');
    const issued = await requestCode(store, clock, email);
    if (issued.outcome === 'throttled') return back(request, locale, 'throttled');

    try {
      await emailer.send({
        to: email,
        subject: 'Your sign-in code',
        body: `Your code is ${issued.code}. It works for fifteen minutes, on any device.`,
      });
    } catch {
      // The provider refused the message. Saying a code is on its way would leave a buyer waiting
      // for something nobody sent.
      return back(request, locale, 'unavailable');
    }
    return back(request, locale, 'sent');
  }

  // ── Spending one ───────────────────────────────────────────────────────────────────────────
  const redemption = await redeemCode(store, clock, email, typed);
  if (redemption.outcome !== 'accepted') {
    return back(
      request,
      locale,
      redemption.outcome === 'no-code' ? 'expired' : redemption.outcome,
    );
  }

  const session = await openSession(store, email);
  if (session === null) {
    // The code was right and there is no entitlement behind it. That is somebody who asked for a
    // code at an address that never bought the course, and FR-040 says they are told nothing they
    // could not already have guessed.
    const target = new URL(`/${locale}/welcome`, request.url);
    target.searchParams.set(REFUSAL_PARAMETER, 'stranger');
    return NextResponse.redirect(target, { status: 303 });
  }

  const target = new URL(`/${locale}`, request.url);
  if (session.closedAnother) target.searchParams.set(SIGN_IN_OUTCOME, 'displaced');
  const response = NextResponse.redirect(target, { status: 303 });
  response.cookies.set(SESSION_COOKIE, session.sessionId, {
    httpOnly: true,
    sameSite: 'lax',
    secure: true,
    path: '/',
    // Long, and renewed by use: the maintainer chose that, and an expiry that interrupts a learner
    // who cooks once a fortnight is the thing it was chosen against.
    maxAge: 60 * 60 * 24 * 365,
  });
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

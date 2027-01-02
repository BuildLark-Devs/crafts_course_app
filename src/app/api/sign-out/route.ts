import { NextResponse } from 'next/server';

import { accessStore, closeSession } from '../../../access/index';
import { isLocaleCode, LOCALE_CODES } from '../../../core/index';
import { REFUSAL_PARAMETER, SESSION_COOKIE } from '../../../proxy';

/**
 * Leaving, deliberately. FR-049.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * THE CACHE IS NOT CLEARED HERE, AND IT CANNOT BE.
 *
 * A server has no reach into a device's Cache Storage. What clears the stored course is
 * `public/sw.js`, which watches for a successful response from this address and deletes its own
 * store — and that is COMPLETE rather than a gap, because **if there is no worker there is no
 * cache to clear**. The two facts are only ever both true in the same place.
 *
 * A POST and not a link. A link is followed by prefetchers, crawlers and accelerators, and a
 * learner signed out by somebody else's prefetch would lose their offline course to a thing they
 * never did.
 *
 * WHAT THIS DOES NOT TOUCH: the learner's progress, their checkpoints, their photographs and their
 * milestones. Those are four keys on their own device, none of which this layer has ever heard of,
 * and signing out of a paid course is not the same act as destroying what you made in it. Spec 007
 * owns the only control that does that, and it says in so many words that it cannot be undone.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

export const dynamic = 'force-dynamic';

export async function POST(request: Request): Promise<NextResponse> {
  const form = await request.formData();
  const given = form.get('locale');
  const asked = typeof given === 'string' ? given : '';
  const locale = isLocaleCode(asked) ? asked : (LOCALE_CODES[0] ?? 'en');

  const session = request.headers
    .get('cookie')
    ?.split(';')
    .map((pair) => pair.trim())
    .find((pair) => pair.startsWith(`${SESSION_COOKIE}=`))
    ?.slice(SESSION_COOKIE.length + 1);

  const store = accessStore();
  if (store !== null && session !== undefined && session !== '') {
    // Best effort: a session the store cannot find is already closed, which is the state we want.
    await closeSession(store, session);
  }

  const target = new URL(`/${locale}/welcome`, request.url);
  target.searchParams.set(REFUSAL_PARAMETER, 'signed-out');
  const response = NextResponse.redirect(target, { status: 303 });
  response.cookies.delete(SESSION_COOKIE);
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

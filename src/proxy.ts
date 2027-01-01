/**
 * The gate. It admits or it refuses, and it contributes nothing else.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * IT IS CALLED `proxy.ts` AND NOT `middleware.ts`, AND THAT IS NOT A PREFERENCE.
 *
 * Next.js 16 DEPRECATED AND RENAMED Middleware to Proxy. Its version history says, in so many
 * words: "v16.0.0 | Middleware is deprecated and renamed to Proxy. Proxy defaults to the Node.js
 * runtime." This project is on 16.5.3. Anybody writing `middleware.ts` here from memory is writing
 * for a version this project has already passed.
 *
 * WHY THIS SHAPE SATISFIES A CONSTITUTION THAT FORBADE A SERVER UNTIL YESTERDAY.
 *
 * Constitution v2.0.0, amended in its own pull request before a line of this was written:
 *
 *   "Serving a page MAY require the server to decide whether this learner is entitled to it. That
 *    decision MUST be the only thing the server contributes: it admits or it refuses, and it MUST
 *    NOT alter, assemble, reorder or personalise what is then served."
 *
 * Proxy is an almost exact match for that sentence. Its own documentation says it runs "before
 * routes are rendered" and lets you "modify the response by rewriting, redirecting, modifying the
 * request or response headers, or responding directly". A Proxy that reads a cookie and either
 * passes the request through UNTOUCHED or redirects it contributes nothing else, and the page that
 * is then served is the one the build produced. That is why the amendment could be written as
 * narrowly as it was.
 *
 * WHAT THIS FILE MUST NEVER GROW INTO. Not a greeting. Not a learner's name. Not a reordered list,
 * a personalised recommendation, or a page assembled per request. Every one of those is the line
 * between a gate and a rendering server, and crossing it spends the amendment on nothing.
 *
 * WHAT THE STATIC EXPORT COULD NOT DO. Next.js's static-export page lists, by name, what
 * `output: 'export'` does not support: Cookies, Redirects, Headers, Rewrites and Proxy — "features
 * that require a Node.js server, or dynamic logic that cannot be computed during the build
 * process". A gate reads a cookie and redirects. There was no version of this that kept the export.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

import { type NextRequest, NextResponse } from 'next/server';

import { admit } from './access/index';
import { isPublicPath, refusalTarget } from './access/paths';
import { accessStore } from './access/runtime';

/** The cookie a browser presents. Opaque, looked up server-side, and it grants nothing on its own. */
export const SESSION_COOKIE = 'crafts_course_session';

/**
 * Why a refused learner was refused, carried to the landing page so it can say something true.
 *
 * It is a QUERY PARAMETER AND NOT A PERSONALISATION: the page it lands on is the same pre-rendered
 * page for everybody, and the parameter selects which of its own sentences is shown. Nothing about
 * the learner travels in it — no address, no identifier, no history — which is why it is allowed to
 * exist at all under the rule quoted above.
 */
export const REFUSAL_PARAMETER = 'refused';

/**
 * Run on everything except what the framework serves to render a public page at all.
 *
 * Next.js warns that "without a matcher, Proxy runs on every request, including static files
 * (_next/static)". The narrowing is here; WHICH ADDRESSES ARE PUBLIC is declared in
 * `src/access/paths.ts`, where a person can read the answer to "is a photograph gated?" — FR-007 —
 * instead of deducing it from a regular expression.
 */
export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon\\.ico).*)'],
};

export default async function proxy(request: NextRequest): Promise<NextResponse> {
  const { pathname } = request.nextUrl;

  if (isPublicPath(pathname)) return NextResponse.next();

  const store = accessStore();
  if (store === null) {
    // FAIL CLOSED. A gate with no store cannot verify anybody, so it admits nobody. See
    // src/access/store-factory.ts: a course nobody can read is a visible fault, and a course
    // everybody can read is an invisible one.
    return refuse(request, pathname, 'unavailable');
  }

  const outcome = await admit(store, request.cookies.get(SESSION_COOKIE)?.value ?? null);
  if (outcome.admitted) {
    // Through, untouched. Not rewritten, not annotated, not a header added: the bytes the build
    // produced, which is the whole of what the amendment permits.
    return NextResponse.next();
  }

  return refuse(request, pathname, outcome.refusal);
}

function refuse(request: NextRequest, pathname: string, reason: string): NextResponse {
  const target = new URL(refusalTarget(pathname), request.nextUrl);
  target.searchParams.set(REFUSAL_PARAMETER, reason);
  const response = NextResponse.redirect(target);
  // So that nothing between here and the learner keeps a refusal and serves it to somebody who has
  // paid. FR-050 puts the same obligation on the service worker, which phase 5 carries out.
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

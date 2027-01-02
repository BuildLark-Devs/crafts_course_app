/**
 * Which addresses the gate lets through without asking, and which it guards.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * THIS IS ONE DECLARATION, AND IT IS THE WHOLE OF THE GATE'S SCOPE.
 *
 * A matcher in `proxy.ts` could have carried it, and Next.js's documentation warns that "without a
 * matcher, Proxy runs on every request, including static files" — so a matcher is a real decision
 * rather than boilerplate. But a regular expression over paths is not a thing anybody can read an
 * answer out of, and FR-007 turns on a question somebody will ask later: *is a photograph gated?*
 * So the list is here, it is a function, and a test reads it rather than a build.
 *
 * WHAT IS PUBLIC, AND IT IS SIX PAGES PLUS THE MACHINERY:
 *   /                              the language chooser. It declares no locale and asks which
 *   /{locale}/welcome              the landing page. The only page a stranger is sold anything on
 *   /{locale}/sign-in              where a code is typed. It must work before anybody is admitted
 *   /{locale}/payment              the result of a payment, which a stranger arrives at
 *   /{locale}/manifest.webmanifest an installed application has to read it to start at all
 *   /api/wompi-event               verified by checksum, not by session. It has no learner
 *
 * WHAT IS GUARDED: everything else, INCLUDING `/assets/`, which holds 259 photographs and the
 * printable drawings. FR-007 says so, and it is the half somebody building a gate forgets: a
 * course whose pages refuse and whose pictures do not has published its pictures.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

import { isLocaleCode, LOCALE_CODES } from '../core/index';

/** Paths the framework and the installed application need before anybody is admitted. */
const MACHINERY = [
  '/_next/',
  '/sw.js',
  '/icons/',
  '/favicon.ico',
  '/api/',
  '/404',
  '/_not-found',
];

/** The page part of a public address, after the locale segment. */
const PUBLIC_PAGES = ['welcome', 'sign-in', 'payment', 'manifest.webmanifest'];

/**
 * The entry address, which is public because it declares no locale and exists to ask which
 * language. Spec 015 recorded the same reasoning for leaving it without a manifest.
 */
function isEntry(pathname: string): boolean {
  return pathname === '/' || pathname === '';
}

export function isPublicPath(pathname: string): boolean {
  if (isEntry(pathname)) return true;
  if (MACHINERY.some((prefix) => pathname.startsWith(prefix))) return true;

  const segments = pathname.split('/').filter((segment) => segment !== '');
  if (segments.length !== 2) return false;
  const page = segments[1];
  return page !== undefined && PUBLIC_PAGES.includes(page);
}

/**
 * Where a refused request is sent.
 *
 * It does NOT disclose whether the address asked for exists, which is FR-005: a gate that answered
 * "no such lesson" to a stranger and "please sign in" to a real one would be a catalogue of what
 * the course contains, readable by anybody.
 */
export function refusalTarget(pathname: string): string {
  const segments = pathname.split('/').filter((segment) => segment !== '');
  const locale = segments[0];
  // The locale is checked against the ones that EXIST rather than against a two-letter shape.
  // `/zz/lesson/x` is not a Spanish page and must not be answered in Spanish; the first
  // declared locale is the honest fallback, and the first version of this accepted any pair of
  // lower-case letters.
  const known = locale !== undefined && isLocaleCode(locale) ? locale : LOCALE_CODES[0];
  return `/${known}/welcome`;
}

import type { NextConfig } from 'next';

/**
 * Pages are still rendered from content built and validated at AUTHORING time. What changed in
 * spec 017 is who hands them over.
 *
 * This comment used to cite constitution v1.2.0 and said the published application "requires no
 * server-side execution to serve a lesson". Constitution v2.0.0 redefined that rule, so the old
 * wording is now wrong rather than merely dated. What v2.0.0 requires is narrower than "we have
 * a server":
 *
 *   "Serving a page MAY require the server to decide whether this learner is entitled to it.
 *    That decision MUST be the only thing the server contributes: it admits or it refuses, and
 *    it MUST NOT alter, assemble, reorder or personalise what is then served."
 *
 * output: 'export' CANNOT satisfy that, and the reason is not taste. Next.js's own static-export
 * documentation lists, by name, what a static export does not support: Cookies, Redirects,
 * Headers, Rewrites and Proxy — "features that require a Node.js server, or dynamic logic that
 * cannot be computed during the build process". A gate reads a cookie from the incoming request
 * and redirects. Every one of those is on that list, and the same page states plainly that "a
 * static export has no Next.js server at request time".
 *
 * So there is no version of paid access that keeps the static export. See research D1.
 */
const nextConfig: NextConfig = {
  output: 'standalone',

  /**
   * Not debt. This is the only correct setting, and spec 012 closed the question.
   *
   * There is a server now, and this setting is UNCHANGED on purpose. Optimisation still happens at
   * AUTHORING time and already does: tools/imagery/optimise.ts encodes WebP at quality
   * 82, and the 77 photographs that ship run 24 KB to 118 KB with a median of 52 KB. The roadmap's
   * "image pipeline tuning" for spec 012 was therefore already true when spec 012 arrived.
   *
   * A custom loader was rejected: it adds a request-time indirection in front of a gate that must
   * contribute nothing but a yes or a no, to re-encode images a build-time tool already encoded.
   * Re-encoding lower was rejected as a content change dressed as performance. Spec 001's
   */
  images: { unoptimized: true },

  typedRoutes: true,
};

export default nextConfig;
